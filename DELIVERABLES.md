# Virginia Inspection Record Manager - MVP Specification

## Overview

Build a desktop Electron application for Virginia safety inspection stations.

The application replaces Excel spreadsheets and paper inspection logs with a searchable, sortable local data store.

All data must be stored locally on the user's machine.

The application should feel similar to Excel while providing stronger validation, search, filtering, and reporting.

---

## Core Data Model

Each inspection record contains:

* Date
* Odometer
* Year
* Make
* Model
* VIN
* Tag
* Inspection Result (Pass / Fail)
* Corrective Actions / Repairs Performed
* Notes (optional)

### Field Definitions

#### Date

Date inspection was performed.

#### Odometer

Vehicle mileage at inspection.

#### Year

Vehicle model year.

#### Make

Vehicle manufacturer.

Examples:

* Ford
* Toyota
* Honda

#### Model

Vehicle model.

Examples:

* F-150
* Camry
* Civic

#### VIN

17-character vehicle identification number.

#### Tag

License plate number.

#### Inspection Result

Allowed values:

* Pass
* Fail

This field should be visually obvious in the table.

Examples:

PASS
FAIL

#### Corrective Actions / Repairs Performed

Free-text field describing repairs, adjustments, or corrections made as part of the inspection process.

Examples:

* Replaced left brake light bulb
* Adjusted headlight alignment
* Replaced windshield wipers
* Repaired exhaust leak

This field may be empty if no repairs were performed.

#### Notes (Optional)

General comments not covered by corrective actions.

Examples:

* Customer declined repairs
* Vehicle returned for reinspection

---

## Core Features

### Inspection Records Table

Spreadsheet-style table displaying all records.

Columns:

* Date
* Odometer
* Year
* Make
* Model
* VIN
* Tag
* Result
* Corrective Actions

Requirements:

* Sort by any column
* Default sort by Date descending
* Click column headers to sort ascending/descending
* Searchable
* Keyboard friendly
* Fast scrolling

---

### Add Inspection Record

Provide a form for creating records.

Required Fields:

* Date
* Odometer
* Year
* Make
* Model
* VIN
* Tag
* Result

Optional Fields:

* Corrective Actions
* Notes

Validation:

* VIN must be 17 characters
* Odometer must be numeric
* Year must be numeric
* Result must be Pass or Fail

---

### Edit Inspection Record

Users can modify any field.

Changes should save immediately.

---

### Delete Inspection Record

Allow deletion with confirmation dialog.

---

### Search

Global search bar.

Search across:

* VIN
* Tag
* Make
* Model
* Corrective Actions
* Notes

Search updates in real time.

---

### Date Filtering

Allow:

* Today
* This Week
* This Month
* Custom Range

---

### Status Filtering

Filter by:

* All
* Pass
* Fail

---

### CSV Export

Export current filtered results.

Output should open cleanly in Excel.

---

## User Interface

### Top Toolbar

* Add Record
* Search
* Date Filter
* Status Filter
* Export CSV

### Main Content

Spreadsheet-style table.

Pass records should be visually distinguishable from Fail records.

No flashy animations.

Prioritize speed and readability.

---

## Technical Requirements

Framework:

* Electron

Requirements:

* Local-only storage
* No cloud services
* No authentication
* No accounts
* No external dependencies for core functionality

---

## MVP Deliverables

### Phase 1

* Data storage setup
* CRUD operations
* Spreadsheet-style table
* Search
* Column sorting
* Date filtering
* Pass/Fail filtering
* CSV export

### Phase 2

* Data backup system
* Data import/export
* Automatic updates
* Printable reports

---

## Definition of Done

A Virginia inspection station can:

* Record inspections
* Mark Pass or Fail
* Record repairs/corrective actions
* Search records
* Sort records
* Filter by date
* Filter by inspection result
* Export records to Excel-compatible CSV

without needing Excel spreadsheets or paper logs.
