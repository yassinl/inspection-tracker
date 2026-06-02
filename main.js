const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    autoHideMenuBar: true,
    title: "Virginia Inspection Record Manager"
  });

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// SILENT SAVING LOGIC
ipcMain.on('save-record', (event, job) => {
  const userDataPath = app.getPath('userData');
  const recordsDir = path.join(userDataPath, 'records');

  if (!fs.existsSync(recordsDir)) {
    fs.mkdirSync(recordsDir);
  }

  const fileName = `records_${job.date}.csv`;
  const filePath = path.join(recordsDir, fileName);
  
  // Load existing jobs for this date if file exists
  let allJobs = [];
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n').filter(l => l.trim());
    const headers = lines[0].split(',');
    for (let i = 1; i < lines.length; i++) {
      const row = parseCsvLine(lines[i]);
      const existingJob = {};
      headers.forEach((h, idx) => existingJob[h] = row[idx]);
      allJobs.push(existingJob);
    }
  }

  // Add or update the job
  const idx = allJobs.findIndex(j => j.id === job.id);
  if (idx > -1) {
    allJobs[idx] = job;
  } else {
    allJobs.push(job);
  }

  // Write back to file
  const headers = ["id", "date", "customerName", "year", "make", "model", "vin", "tag", "odometer", "jobDescription", "cost"];
  let csvContent = headers.join(",") + "\n";
  allJobs.forEach(dj => {
    const row = headers.map(header => {
      let val = dj[header] === undefined ? '' : dj[header].toString();
      val = val.replace(/"/g, '""');
      if (val.search(/("|,|\n)/g) >= 0) val = `"${val}"`;
      return val;
    });
    csvContent += row.join(",") + "\n";
  });

  fs.writeFileSync(filePath, csvContent);
  event.reply('save-finished', { path: filePath });
});

// HELPERS
function parseCsvLine(line) {
  let p = 0, start = 0, inQuote = false;
  const row = [];
  while (p < line.length) {
    if (line[p] === '"') inQuote = !inQuote;
    else if (line[p] === ',' && !inQuote) {
      row.push(line.substring(start, p));
      start = p + 1;
    }
    p++;
  }
  row.push(line.substring(start));
  return row;
}

// Initial load of all records
ipcMain.handle('get-all-records', async () => {
  const userDataPath = app.getPath('userData');
  const recordsDir = path.join(userDataPath, 'records');
  if (!fs.existsSync(recordsDir)) return [];

  const files = fs.readdirSync(recordsDir).filter(f => f.endsWith('.csv'));
  const allLoadedJobs = [];

  files.forEach(file => {
    const content = fs.readFileSync(path.join(recordsDir, file), 'utf8');
    const lines = content.split('\n').filter(l => l.trim());
    if (lines.length < 2) return;
    const headers = lines[0].split(',');
    for (let i = 1; i < lines.length; i++) {
      const row = parseCsvLine(lines[i]);
      const job = {};
      headers.forEach((h, idx) => {
        let val = row[idx] || '';
        if (val.startsWith('"') && val.endsWith('"')) {
          val = val.substring(1, val.length - 1).replace(/""/g, '"');
        }
        if (h === 'cost') val = parseFloat(val) || 0;
        job[h] = val;
      });
      allLoadedJobs.push(job);
    }
  });
  return allLoadedJobs;
});
