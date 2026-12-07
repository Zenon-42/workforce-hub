# Workforce Hub

A small SAP Cloud Application Programming Model (CAP) backend for learning CDS, OData, Node.js handlers, SQLite, and authorization. It is designed to be explored one concept at a time.

## What you need

- Node.js 20 or newer
- npm (installed with Node.js)

## Run it

Open a terminal in this folder and run:

```powershell
npm install
npm run watch
```

`npm run watch` first deploys the CDS model and sample CSV files to local SQLite, then starts the CAP development server and watches for file changes. Keep this terminal open while you use the API.

Open `http://localhost:4004` to see the service links. The main OData service is at `http://localhost:4004/workforce/`; the read-only service is at `http://localhost:4004/reports/`.

Run the focused tests in another terminal:

```powershell
npm test
```

## Try the API

List employees:

```powershell
curl.exe "http://localhost:4004/workforce/Employees"
```

Get one employee with their department:

```powershell
curl.exe "http://localhost:4004/workforce/Employees?$expand=department"
```

Read-only project list:

```powershell
curl.exe "http://localhost:4004/reports/Projects"
```

Create an employee (replace the department ID if you change the sample data):

```powershell
curl.exe -X POST "http://localhost:4004/workforce/Employees" `
  -H "Content-Type: application/json" `
  --data-raw '{"firstName":"Dorothy","lastName":"Vaughan","email":"dorothy@example.test","hireDate":"2025-04-01","department_ID":"11111111-1111-4111-8111-111111111111"}'
```

Approve the sample pending leave request. The `Approver` role is required; these credentials are only configured for local development:

```powershell
curl.exe -u approver:approver -X POST "http://localhost:4004/workforce/approveLeave" `
  -H "Content-Type: application/json" `
  --data-raw '{"ID":"77777777-7777-4777-8777-777777777777"}'
```

The approval action changes the request status from `pending` to `approved`. Trying to approve it a second time returns an error. For local testing, the configured mock users are `approver` / `approver` and `learner` / `learner`; do not reuse these credentials outside this development project.

## Tour the project

| File/folder | What it teaches |
| --- | --- |
| `package.json` | npm scripts, project dependencies, SQLite setup, and development-only mock users |
| `db/schema.cds` | CDS entities, keys, field types, reusable aspects, associations, compositions, and enum values |
| `db/data/*.csv` | Initial database records; filenames connect each CSV to a CDS entity |
| `srv/workforce-service.cds` | Editable service projections, a draft-enabled entity, and a role-protected action |
| `srv/reports-service.cds` | A second service exposing read-only projections |
| `srv/workforce-service.js` | JavaScript event handlers for validation and the leave approval action |
| `srv/lib/leave-validation.js` | A small JavaScript function separated so it can be tested directly |
| `test/leave-validation.test.js` | Built-in Node.js tests for valid, same-day, reversed, and missing dates |

## Learn it in stages

1. **Start with the model.** In `db/schema.cds`, each `entity` describes a kind of business data. `cuid` supplies a UUID key; `managed` adds created/modified timestamps and users.
2. **Follow the relationships.** An `Association` links records without owning their lifecycle. A `Composition` models child data that belongs to a parent. For example, a leave request belongs to an employee.
3. **See how services expose data.** The service CDS files project the database model into OData APIs. CAP generates the routine API behavior from these definitions.
4. **Try the generated API.** Read and create records before studying custom JavaScript. OData supports query options such as `$filter`, `$select`, and `$expand`.
5. **Read the handler.** `init` registers event handlers. `before` checks a request before saving; `on` implements the custom approval action. `async` and `await` let JavaScript wait for database operations without blocking the server.
6. **Run the tests.** `node:test` is Node.js's built-in test runner. The date function has tests for normal, same-day, reversed, and partial-update inputs.
7. **Explore authorization and drafts.** The approval action requires the `Approver` role. Departments are draft-enabled, which lets OData clients edit a draft before activating it.

## Local authorization and production

Mock authentication and its example users are under the `[development]` profile in `package.json`. The sample passwords are deliberately simple and only for local practice. A real deployment must use a production identity provider and its CAP integration (for example, SAP Authorization and Trust Management service / XSUAA), plus real role assignments. Do not deploy the local mock-user configuration as your production security setup.

## SQLite now, SAP HANA later

This project uses `@cap-js/sqlite` so it can run locally without a SAP HANA service. CAP's CDS model and service definitions are designed to be database-independent. For a HANA deployment, configure the HANA service binding and the corresponding CAP HANA database package/deployment artifacts, then validate the generated database model and deploy it using the target environment's CAP deployment workflow. The SQLite file itself is local development data; it is not the production database.

## Glossary

- **CAP:** SAP's programming model for building enterprise services and applications.
- **CDS:** The declarative language used here to describe the domain model and services.
- **Entity:** A modeled type of business data, similar to a database table.
- **Aspect:** Reusable model behavior or fields; `cuid` and `managed` are common examples.
- **Association:** A reference between entities.
- **Composition:** A parent-child relationship where child records belong to the parent.
- **Service projection:** A service-facing view of a modeled entity.
- **OData:** A web API protocol CAP can generate from service definitions.
- **Handler:** JavaScript code that runs for a CAP service event or custom action.
- **Draft:** A temporary editable version of data that can be reviewed before activation.
- **SQLite:** A lightweight database used here for local development.
