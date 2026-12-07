# InsureFlow

**InsureFlow** is a multi-tenant insurance claims and approval management platform. It enables insurance organizations to manage insurance products, dynamically build claim forms, configure approval workflows, process claims, manage documents, and track operational performance.

The platform is built as an **Nx monorepo** with a Next.js frontend, Express backend, MongoDB database, and reusable shared packages.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Why Nx Monorepo](#why-nx-monorepo)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Packages Used](#packages-used)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Environment Variables](#environment-variables)
- [Quick Start](#quick-start)
- [Recommended Local Startup](#recommended-local-startup)
- [Docker Setup](#docker-setup)
- [Demo Credentials](#demo-credentials)
- [Application URLs](#application-urls)
- [User Roles](#user-roles)
- [Core Modules](#core-modules)
- [Dynamic Forms and Workflows](#dynamic-forms-and-workflows)
- [Claim Lifecycle](#claim-lifecycle)
- [Version Management](#version-management)
- [Document Management](#document-management)
- [Audit Logs and Notifications](#audit-logs-and-notifications)
- [Reporting](#reporting)
- [Database Seeding](#database-seeding)
- [API Overview](#api-overview)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)
- [Git Commit](#git-commit)

---

## Project Overview

Insurance companies manage multiple policy types, each with different claim requirements, documents, validation rules, and approval processes. InsureFlow removes the need to hard-code forms or approval flows for every insurance product.

Administrators can configure:

- Insurance products
- Claim forms
- Eligibility rules
- Required documents
- Approval workflows
- Business rules
- SLA and escalation settings

Customers can submit claims, upload evidence, and track claim progress. Claims officers and reviewers process claims through configurable approval stages.

---

## Why Nx Monorepo

We chose an **Nx monorepo** to support faster and more organized full-stack development.

### Benefits

- **Single repository:** Frontend, backend, shared packages, and configuration live in one repository.
- **Faster development:** Developers can run, build, test, and lint applications using consistent Nx commands.
- **Reusable shared packages:** Common services, database models, and validation schemas are reused across the platform.
- **Consistent tooling:** Nx provides a unified build and development workflow for all applications and packages.
- **Scalability:** New applications, services, or shared packages can be added without restructuring the repository.
- **Efficient builds:** Nx caching and dependency-aware task execution reduce repeated build and test work.
- **Clear ownership:** Applications and shared packages are separated, making the codebase easier to maintain.

### Nx Commands Used

```cmd
nx serve backend
nx build frontend
nx start frontend --port=3000
nx test backend
```

---

## Key Features

### Authentication and Authorization

- JWT-based authentication
- Five platform roles:
  - Super Admin
  - Organization Admin
  - Claims Officer
  - Reviewer
  - Customer
- Role-based API authorization
- Complete organization-level data isolation

### Dashboard

The dashboard provides operational insight through:

- Total claims
- Pending claims
- Approved claims
- Rejected claims
- Requested claim amount
- Approved claim amount
- Average processing time
- Claims approaching processing deadlines

The dashboard supports filtering by:

- Date range
- Insurance type
- Claim status

### Insurance Product Management

Administrators can create and manage products such as:

- Vehicle insurance
- Property insurance
- Travel insurance

Each product can define:

- Eligibility rules
- Coverage limits
- Required documents
- Associated claim form
- Approval workflow

### Dynamic Form Builder

The form builder allows administrators to create claim forms without writing code.

Supported field types:

- Text
- Number
- Date
- Dropdown
- Checkbox
- Radio button
- File upload
- Repeatable field groups

Forms support:

- Drag-and-drop field arrangement
- Conditional visibility
- Required-field validation
- Custom validation rules
- Calculated fields
- Branching based on previous answers
- Prevention of invalid or circular dependencies

### Form Rendering Engine

Claim forms are stored as JSON schemas and rendered dynamically.

This ensures that:

- Forms are not hard-coded per insurance product
- Backend validates submitted data using the same schema
- Existing claims retain the form version used during submission
- New claims use the latest published form version

### Workflow Builder

Administrators can configure multi-stage approval workflows.

Workflow capabilities include:

- Multiple approval stages
- Role-based approver assignment
- Approval conditions
- Rejection rules
- Escalation requirements
- Conditional routing based on:
  - Claim amount
  - Insurance type
  - Submitted claim information

### Claim Management

Customers can:

- Create claim drafts
- Upload supporting documents
- Submit claims
- Track claim status
- Receive notifications

Claims officers can:

- Review submitted claims
- Request additional information
- Forward claims to approval stages
- Approve or reject claims according to workflow permissions

### Rule Engine

The platform supports configurable business rules without unrestricted code execution.

Examples:

- Require senior approval when a claim exceeds a configured amount
- Request additional documents when specific conditions are met
- Route claims to alternate approval stages
- Apply validation or approval rules based on submitted form data

### Document Management

The platform supports claim evidence and supporting documents.

Features include:

- File upload
- File validation
- Authorized document access
- Reviewer comments
- Document verification status

### Audit Logs and Notifications

Important actions are recorded in audit logs, including:

- Claim creation
- Field changes
- Document uploads
- Approval decisions
- Workflow transitions
- Additional-information requests

Users receive notifications when claims are:

- Assigned
- Approved
- Rejected
- Marked as requiring additional information

### Search and Reporting

The platform provides server-side:

- Pagination
- Sorting
- Searching
- Filtering

Reports include:

- Claim volume
- Approval rate
- Processing time
- Claim amount by insurance product

---

## Technology Stack

| Layer            | Technology                          |
| ---------------- | ----------------------------------- |
| Monorepo         | Nx                                  |
| Frontend         | Next.js, TypeScript                 |
| Backend          | Node.js, Express, TypeScript        |
| Database         | MongoDB                             |
| ODM              | Mongoose                            |
| Authentication   | JWT                                 |
| Forms            | JSON schema-based dynamic rendering |
| Containerization | Docker, Docker Compose              |
| Testing          | Automated backend tests             |

---

## Packages Used

### Root and Nx

| Package      | Purpose                                                      |
| ------------ | ------------------------------------------------------------ |
| `nx`         | Monorepo build, development, caching, and task orchestration |
| `typescript` | Type-safe JavaScript development                             |
| `tsx`        | TypeScript execution for backend scripts and seeding         |
| `prettier`   | Code formatting                                              |
| `eslint`     | Code quality and linting                                     |

### Backend

| Package        | Purpose                                       |
| -------------- | --------------------------------------------- |
| `express`      | Backend REST API framework                    |
| `mongoose`     | MongoDB object modeling and schema validation |
| `jsonwebtoken` | JWT authentication and authorization          |
| `bcryptjs`     | Password hashing                              |
| `cors`         | Cross-origin resource sharing                 |
| `dotenv`       | Environment variable loading                  |
| `multer`       | File upload handling                          |
| `zod`          | Request and data validation                   |
| `tsx`          | TypeScript execution for seed scripts         |

### Frontend

| Package           | Purpose                               |
| ----------------- | ------------------------------------- |
| `next`            | React-based frontend framework        |
| `react`           | User interface development            |
| `react-dom`       | React DOM rendering                   |
| `typescript`      | Type-safe frontend development        |
| `tailwindcss`     | Utility-first CSS styling             |
| `axios`           | HTTP API requests                     |
| `zustand`         | Lightweight frontend state management |
| `react-hook-form` | Form state and validation             |
| `zod`             | Frontend validation schemas           |

> Exact versions are defined in the repository’s `package.json` files.

---

## Project Structure

```text
ensureflow/
├── apps/
│   ├── backend/
│   │   ├── src/
│   │   │   ├── config/
│   │   │   ├── middleware/
│   │   │   ├── modules/
│   │   │   │   ├── auth/
│   │   │   │   ├── claims/
│   │   │   │   ├── documents/
│   │   │   │   ├── forms/
│   │   │   │   ├── notifications/
│   │   │   │   ├── organizations/
│   │   │   │   ├── products/
│   │   │   │   ├── reports/
│   │   │   │   └── workflows/
│   │   │   ├── routes/
│   │   │   ├── utils/
│   │   │   └── server.ts
│   │   └── package.json
│   └── frontend/
│       ├── src/
│       │   ├── app/
│       │   ├── components/
│       │   ├── lib/
│       │   ├── store/
│       │   └── types/
│       └── package.json
├── packages/
│   ├── services/
│   ├── database/
│   └── validations/
├── docker-compose.yml
├── start.ps1
├── package.json
└── README.md
```

### Package Structure

```text
Root Nx workspace
├── apps/
│   ├── backend/       Express REST API
│   └── frontend/      Next.js web application
├── packages/
│   ├── services/      Reusable business services and domain logic
│   ├── database/      MongoDB connection, models, schemas, and seeders
│   └── validations/   Shared validation schemas and rules
├── docker-compose.yml MongoDB service configuration
├── start.ps1          One-command local startup script
└── package.json       Nx workspace configuration
```

### Shared Packages

| Package                | Purpose                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| `packages/services`    | Reusable business logic and service-layer functions shared across backend modules           |
| `packages/database`    | MongoDB connection configuration, Mongoose models, schemas, indexes, and database seeders   |
| `packages/validations` | Shared Zod validation schemas, form validation rules, and reusable request validation logic |

---

## Prerequisites

Ensure the following are installed:

- Node.js 20 or later
- npm
- Docker Desktop
- Git

Verify installations:

```cmd
node -v
npm -v
docker --version
git --version
```

---

## Environment Variables

Create a `.env` file in the project root.

```env
PORT=3333
MONGO_URI=mongodb://localhost:27017/insureflow
MONGODB_URI=mongodb://localhost:27017/insureflow
DATABASE_URL=mongodb://localhost:27017/insureflow
JWT_SECRET=insureflow_super_secret
```

> **Important:**  
> Use `localhost` when running the backend locally.  
> Use `mongo` only when the backend itself runs inside Docker.

---

## Quick Start

### 1. Install dependencies

```cmd
npm install
```

### 2. Start MongoDB

```cmd
docker compose up -d mongo
```

### 3. Seed the database

```cmd
npm run seed -w apps/backend
```

### 4. Start backend

Open a terminal and run:

```cmd
nx serve backend
```

### 5. Build and start frontend

Open another terminal and run:

```cmd
nx build frontend
nx start frontend --port=3000
```

### 6. Open the application

```text
http://localhost:3000
```

---

## Recommended Local Startup

This is the most reliable startup method for the project.

### One-command startup

Create `start.ps1` in the project root:

```powershell
# start.ps1
# Starts MongoDB in Docker, seeds the database,
# and starts backend and frontend.

$ErrorActionPreference = "Stop"

Write-Host "Starting MongoDB..." -ForegroundColor Cyan
docker compose up -d mongo

Write-Host "Waiting for MongoDB to become healthy..." -ForegroundColor Cyan

$maxAttempts = 30
$attempt = 0
$healthy = $false

while ($attempt -lt $maxAttempts) {
    $status = docker inspect --format "{{.State.Health.Status}}" insureflow-mongo 2>$null

    if ($status -eq "healthy") {
        $healthy = $true
        break
    }

    $attempt++
    Start-Sleep -Seconds 1
}

if (-not $healthy) {
    Write-Host "MongoDB did not become healthy." -ForegroundColor Red
    exit 1
}

Write-Host "MongoDB is ready." -ForegroundColor Green

Write-Host "Seeding database..." -ForegroundColor Cyan
npm run seed -w apps/backend

if ($LASTEXITCODE -ne 0) {
    Write-Host "Database seeding failed." -ForegroundColor Red
    exit 1
}

Write-Host "Starting backend..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "nx serve backend"

Write-Host "Starting frontend..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "nx build frontend; nx start frontend --port=3000"

Write-Host ""
Write-Host "InsureFlow is starting:" -ForegroundColor Green
Write-Host "Frontend: http://localhost:3000"
Write-Host "Backend:  http://localhost:3333"
Write-Host "MongoDB:  mongodb://localhost:27017/insureflow"
```

Run it using:

```cmd
powershell -ExecutionPolicy Bypass -File .\start.ps1
```

### Optional npm command

Add this script to the root `package.json`:

```json
"scripts": {
  "start:all": "powershell -ExecutionPolicy Bypass -File ./start.ps1"
}
```

Then run:

```cmd
npm run start:all
```

---

## Docker Setup

The repository includes a Docker Compose configuration for MongoDB.

### Start MongoDB

```cmd
docker compose up -d mongo
```

### Stop MongoDB

```cmd
docker compose down
```

### Stop MongoDB and remove data

```cmd
docker compose down -v
```

### docker-compose.yml

```yaml
services:
  mongo:
    image: mongo:7
    container_name: insureflow-mongo
    ports:
      - '27017:27017'
    volumes:
      - mongo_data:/data/db
    healthcheck:
      test: ['CMD', 'mongosh', '--quiet', '--eval', "db.adminCommand('ping')"]
      interval: 5s
      timeout: 5s
      retries: 10

volumes:
  mongo_data:
```

### Important Docker Note

The application is designed to run locally while MongoDB runs in Docker.

Do **not** mount the Windows `node_modules` directory into a Linux container.

Windows-installed dependencies include native binaries such as:

```text
@esbuild/win32-x64
```

A Linux container requires:

```text
@esbuild/linux-x64
```

Attempting to reuse Windows dependencies inside a Linux container can cause errors such as:

```text
You installed esbuild for another platform than the one you're currently using.
```

For full containerization, each container must install its own Linux dependencies.

---

## Demo Credentials

Use the following seeded accounts to explore the platform.

| Dashboard          | Email                            | Password      |
| ------------------ | -------------------------------- | ------------- |
| Super Admin        | `super.admin@insurance.com`      | `Password123` |
| Organization Admin | `org.admin.1@insurance.com`      | `Password123` |
| Claims Officer     | `claims.officer.1@insurance.com` | `Password123` |
| Reviewer           | `reviewer.1@insurance.com`       | `Password123` |
| Customer           | `customer.1.1@insurance.com`     | `Password123` |

> These credentials are intended for local development and demonstration only.

---

## Application URLs

| Service     | URL                                  |
| ----------- | ------------------------------------ |
| Frontend    | http://localhost:3000                |
| Backend API | http://localhost:3333                |
| MongoDB     | mongodb://localhost:27017/insureflow |

---

## User Roles

| Role               | Access                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------ |
| Super Admin        | Platform-level administration and organization management                                  |
| Organization Admin | Insurance products, forms, workflows, users, and organization settings                     |
| Claims Officer     | Claim review, document verification, additional-information requests, and claim forwarding |
| Reviewer           | Approval or rejection of claims assigned through workflow stages                           |
| Customer           | Claim creation, document upload, submission, and status tracking                           |

---

## Core Modules

### Organizations

Each organization has isolated data. Users, products, forms, workflows, claims, documents, and reports are scoped to their organization.

### Insurance Products

Administrators create insurance products and configure their claim requirements.

### Dynamic Forms

Claim forms are created visually and stored as JSON schemas.

### Approval Workflows

Approval workflows define how claims move through review and approval stages.

### Claims

Claims are created from published forms and processed through configured workflows.

### Documents

Customers upload supporting documents, while reviewers verify and comment on them.

### Notifications

The system notifies users about claim assignments, decisions, and required actions.

### Audit Logs

The platform records important claim and workflow activity for traceability.

---

## Dynamic Forms and Workflows

### Form Versioning

Forms support draft and published versions.

- Draft versions can be edited safely.
- Published versions are used by new claims.
- Existing claims retain the exact form version used at submission.

### Workflow Versioning

Workflows also support draft and published versions.

- Existing claims continue using their original workflow version.
- New claims use the latest published workflow version.
- Administrators can update workflows without breaking active claims.

### Example Scenario

An administrator modifies a published claim form and approval workflow while several claims are being processed.

- Existing claims continue using their original versions.
- New claims use the latest published versions.
- Claim history remains accurate and auditable.

---

## Claim Lifecycle

```text
Draft
  ↓
Submitted
  ↓
Under Review
  ↓
Additional Information Requested
  ↓
Approval Stage
  ↓
Approved / Rejected
```

### Claim States

| Status                           | Description                                 |
| -------------------------------- | ------------------------------------------- |
| Draft                            | Claim created but not submitted             |
| Submitted                        | Claim submitted for review                  |
| Under Review                     | Claim is being reviewed                     |
| Additional Information Requested | Customer must provide more information      |
| Approved                         | Claim approved                              |
| Rejected                         | Claim rejected                              |
| Escalated                        | Claim escalated according to workflow rules |

---

## Database Seeding

The project includes a seeder that creates:

- 3 organizations
- 20 users
- 5 insurance products
- 5 dynamic forms
- 5 approval workflows
- 100 claims across multiple statuses

Run the seeder:

```cmd
npm run seed -w apps/backend
```

The seed command executes:

```cmd
tsx --env-file=.env src/database/seeders/seed.ts
```

---

## API Overview

The backend exposes REST APIs under:

```text
http://localhost:3333/api
```

### Example Endpoints

| Method | Endpoint                       | Description                    |
| ------ | ------------------------------ | ------------------------------ |
| POST   | `/api/auth/register`           | Register a user                |
| POST   | `/api/auth/login`              | Authenticate a user            |
| GET    | `/api/claims`                  | Retrieve paginated claims      |
| POST   | `/api/claims`                  | Create a claim                 |
| GET    | `/api/claims/:id`              | Retrieve claim details         |
| PATCH  | `/api/claims/:id`              | Update claim information       |
| POST   | `/api/claims/:id/submit`       | Submit a claim                 |
| POST   | `/api/claims/:id/documents`    | Upload claim documents         |
| POST   | `/api/claims/:id/request-info` | Request additional information |
| POST   | `/api/claims/:id/approve`      | Approve a claim                |
| POST   | `/api/claims/:id/reject`       | Reject a claim                 |

### Query Parameters

Claims support:

```text
?page=1
&limit=50
&search=value
&status=approved
&insuranceType=vehicle
&sortBy=createdAt
&sortOrder=desc
```

Example:

```text
GET /api/claims?page=1&limit=50&status=approved&insuranceType=vehicle
```

---

## Testing

Automated tests cover:

- Organization isolation
- Role permissions
- Conditional form logic
- Backend validation
- Workflow transitions
- Version management
- Unauthorized approval attempts

Run tests:

```cmd
nx test backend
```

---

## Troubleshooting

### Docker is not running

Error:

```text
failed to connect to the docker API
```

Solution:

1. Open Docker Desktop.
2. Wait until Docker Desktop is running.
3. Run:

```cmd
docker version
```

Then rerun:

```cmd
powershell -ExecutionPolicy Bypass -File .\start.ps1
```

### Seed fails with `tsx: not found`

This means dependencies are not available in the execution environment.

Run:

```cmd
npm install
npm run seed -w apps/backend
```

### Seed fails with esbuild platform error

Error:

```text
@esbuild/win32-x64 is present but this platform needs @esbuild/linux-x64
```

This occurs when Windows `node_modules` are used inside a Linux Docker container.

Solution:

- Run seed, backend, and frontend locally.
- Run only MongoDB inside Docker.
- Do not mount Windows `node_modules` into Linux containers.

### Backend cannot connect to MongoDB

If backend runs locally, use:

```env
MONGO_URI=mongodb://localhost:27017/insureflow
```

If backend runs inside Docker, use:

```env
MONGO_URI=mongodb://mongo:27017/insureflow
```

### Frontend does not open

Ensure the frontend is running:

```cmd
nx build frontend
nx start frontend --port=3000
```

Then open:

```text
http://localhost:3000
```

---

## Git Commit

After adding the README and startup files, commit the work:

```cmd
git add README.md docker-compose.yml start.ps1 package.json
git commit -m "docs: add complete project readme and local startup instructions"
```

---

## Summary

InsureFlow provides a configurable, multi-tenant insurance claims platform with dynamic forms, approval workflows, document management, rule-based processing, versioning, notifications, audit trails, and reporting.

The recommended execution approach is:

```cmd
docker compose up -d mongo
npm run seed -w apps/backend
nx serve backend
nx build frontend
nx start frontend --port=3000
```

Or use the provided one-command script:

```cmd
powershell -ExecutionPolicy Bypass -File .\start.ps1
```
