Pathao SafeTrack is a school project. It is a working model of an information system. The goal is to handle rider safety and to keep track of incident and crime reports.

Riders can send in reports about what happened. Managers can then look at those reports. They can search them, narrow them down, change them or remove them.

I built this project for my studies. It is not a Pathao system.

## 2. Project Objectives

- To let riders file reports about incidents.

- To keep those reports in a database.

- To help managers keep track of incident reports.

- To search for reports by rider name and by the type of incident.

- To reports down by their status.

- To change and remove reports.

## 3. Technologies Used

- HTML – gives the page its structure

- CSS – handles how the site looks

- JavaScript – makes the frontend work

- Node.js – runs the backend

- Express.js – powers the REST API

- JSON – holds the data

- Node.js Test Runner – runs the automated checks

## 4. Main Features

1. File an incident report

2. See every report

3. Change a report that already exists

4. Remove a report

5. Search for reports

6. Narrow reports down by status

7. Keep reports in a JSON database

## 5. Report Status

There are three statuses a report can have:

- Pending

- Investigating

- Resolved

## 6. Project Folder Structure

```text

Pathao-safetrake/

├── backend/

│ ├── database.js

│ └── server.js

├── frontend/

│ ├── index.html

│ ├── style.css

│ └── script.js

├── tests/

│ ├── database.test.js

│ └── integration.test.js

├── data/

│ └── reports.json

├── package.json

└── package-lock.json

```

## 7. Installation

First, you need to install Node.js.

Then open the project folder in your terminal. Run:

```bash

npm install

```

## 8. How to Run the Project

### Start Backend

```bash

npm start

```

Backend URL:

http://localhost:3000

### Start Frontend

Open a terminal and run:

```bash

npx http-server frontend -p 5500

```

Then open the app:

http://127.0.0.1:5500

Both servers need to stay running.

## 9. Testing

You can run the automated checks with:

```bash

npm test

```

The project covers:

- A test that reads the database

- A test that saves to the database

- An API integration test

- Testing for Create, Read, Update and Delete

Latest test result:

- tests: 3

- Passed: 3

- Failed: 0

**Note:** Start the backend before you run the integration tests. The database test swaps out what is in `data/reports.json` for sample data.

## 10. Academic Purpose

Pathao SafeTrack is a school project. It is a working model of an information system. It shows how incident reports get filed, how data gets managed and how the frontend talks to the backend.

The project runs on sample data only. It is not meant for emergency reporting or for use in production.
