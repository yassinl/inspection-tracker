# Virginia Inspection Record Manager - Project Instructions

## Architecture & Tech Stack
- **Framework:** None
- **Stack:** Vanilla HTML/CSS/JS (Single file `index.html`)
- **Storage:** `localStorage` (autosave on every entry + manual save)
- **Backend:** None (local-first)

## Key Workflows
- **Data Entry:** Fast form for adding a new inspection/job record. Includes both autosave and a manual "Save Record" button.
- **Daily View:** Shows all records for a selected date with a daily total.
- **Weekly View:** Grouped by day, with a grand total for the week.
- **Data Export:** Single "Export CSV" button for sharing with clients or backing up.
- **Data Import:** Ability to load exported CSV files back into the browser.

## Conventions
- **Local Storage Key:** `autoshop_jobs`
- **UI:** Clean, functional, framework-free. Desktop browser optimized. Large readable text.
- **Branding:** Virginia Inspection Record Manager.

## Data Schema
- **Fields:** `id`, `date`, `customerName`, `year`, `make`, `model`, `vin` (last 4), `tag`, `odometer`, `jobDescription` (Results), `cost`.
