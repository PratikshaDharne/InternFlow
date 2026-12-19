# InternFlow – Internship Application Tracker

InternFlow helps students keep track of every internship they apply to. Add an application, move it through the hiring stages, see deadlines and get a live summary on a dashboard. Built with the **MERN stack** (MongoDB, Express.js, React, Node.js).

## Demo video
▶️ **[Watch the project demo](https://drive.google.com/file/d/1UehiPNFsvmlzKbm05l14FsFfphPmECWI/view?usp=sharing)**

The video shows the frontend and backend running in the terminal, the application in use, the automated tests and how I used Code0 during development.

## The problem it solves
Applying to many internships means juggling companies, roles, assessment links and deadlines in notes, emails and spreadsheets. It is easy to miss a deadline or forget where you stand. InternFlow keeps all of it in one place.

## Features
- Add an application: company, role, optional deadline and notes
- Move it through **Applied → Assessment → Interview → Offer / Rejected** from a dropdown
- **Dashboard** with the total, a count per status, overdue deadlines and deadlines due in 7 days
- **Search** by company or role and **filter** by status
- Deadlines highlighted: **overdue** (red) and **due soon** (amber)
- Delete with a confirmation prompt
- Validation on both sides (browser and server) with readable error messages
- Loading, empty and error states
- 15 automated API tests

## Tech stack
| Layer | Technology |
|---|---|
| Database | MongoDB Atlas, Mongoose |
| Backend | Node.js, Express 5, CORS, dotenv |
| Frontend | React 19, Vite (plain `fetch`, no extra libraries) |
| Testing | Node's built-in test runner, Supertest |
| AI tool | Code0 (VS Code extension) |

## Architecture

### System overview
```mermaid
flowchart LR
    User(["👤 User"]) --> Browser

    subgraph FE ["Frontend - React + Vite (localhost:5173)"]
        direction TB
        Browser["App.jsx<br/>(holds data, search, filter)"]
        Browser --> Dash["Dashboard"]
        Browser --> Filters["Filters"]
        Browser --> Form["ApplicationForm"]
        Browser --> List["ApplicationList"]
        Form --> ApiFile
        List --> ApiFile
        ApiFile["api/applications.js<br/>(fetch calls)"]
    end

    subgraph BE ["Backend - Node.js + Express (localhost:5000)"]
        direction TB
        App["app.js<br/>cors + express.json"]
        App --> Routes["routes/applicationRoutes.js"]
        Routes --> Validate["middleware/validateId.js"]
        Validate --> Controller["controllers/applicationController.js"]
        Routes --> Controller
        Controller --> Model["models/Application.js<br/>(Mongoose schema + validation)"]
        App --> Errors["middleware/errorHandler.js<br/>(404 + error responses)"]
    end

    DB[("MongoDB Atlas<br/>applications collection")]

    ApiFile -- "HTTP + JSON<br/>GET / POST / PUT / DELETE" --> App
    Model -- "Mongoose" --> DB
```

### What happens when you add an application
```mermaid
sequenceDiagram
    actor U as User
    participant F as ApplicationForm (React)
    participant A as App.jsx (React)
    participant API as Express API
    participant M as Mongoose model
    participant DB as MongoDB Atlas

    U->>F: Fill the form and click Add
    F->>API: POST /api/applications (JSON)
    API->>API: cors + express.json, route to controller
    API->>M: Application.create(allowed fields)
    M->>M: Validate (required, maxlength, enum)
    alt Valid
        M->>DB: Save document
        DB-->>API: Saved
        API-->>F: 201 Created
        F->>A: onAdded()
        A->>API: GET /api/applications
        API-->>A: Latest list
        A-->>U: Dashboard and list update
    else Invalid
        M-->>API: ValidationError
        API-->>F: 400 with message (for example "Role is required")
        F-->>U: Error shown above the form
    end
```

### Data model
```mermaid
erDiagram
    APPLICATION {
        ObjectId _id
        string company "required, max 100"
        string role "required, max 100"
        string status "Applied | Assessment | Interview | Offer | Rejected"
        date deadline "optional"
        string notes "optional, max 500"
        date createdAt "added automatically"
        date updatedAt "added automatically"
    }
```

### Project structure
```
InternFlow/
├── backend/
│   ├── app.js                 Express app (middleware + routes)
│   ├── server.js              Connects to MongoDB, then starts the server
│   ├── config/db.js           Database connection
│   ├── models/Application.js  Mongoose schema and validation rules
│   ├── routes/                URL -> controller mapping
│   ├── controllers/           Request handling (CRUD logic)
│   ├── middleware/            Id validation, 404 and error handler
│   └── tests/                 API tests
├── frontend/src/
│   ├── App.jsx                Holds the data, filters and layout
│   ├── api/applications.js    The only file that calls the backend
│   ├── components/            Dashboard, Filters, ApplicationForm, ApplicationList
│   └── utils/applications.js  Statuses and deadline helpers
├── docs/                      Screenshots and demo video
└── CODE0_LOG.md               How I used Code0
```

**Data flow:** `App` loads the applications and passes them to the Dashboard and the list. After an add, update or delete, the component calls `onAdded` / `onChanged`, `App` fetches the latest data and every component re-renders.

### API
| Method | Endpoint | Purpose | Success | Errors |
|---|---|---|---|---|
| GET | `/api/applications` | List all, newest first | 200 | 500 |
| POST | `/api/applications` | Create | 201 | 400 validation |
| PUT | `/api/applications/:id` | Update | 200 | 400 validation / bad id, 404 |
| DELETE | `/api/applications/:id` | Delete | 200 | 400 bad id, 404 |

## Setup and installation
**You need:** Node.js 18+, Git and a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster.

```bash
git clone https://github.com/PratikshaDharne/InternFlow.git
cd InternFlow
```

**1. Backend**
```bash
cd backend
npm install
cp .env.example .env      # Windows PowerShell: Copy-Item .env.example .env
```
Open `.env` and set `MONGO_URI` to your Atlas connection string (database name `internflow`). In Atlas, add your IP under *Network Access*.

**2. Frontend**
```bash
cd frontend
npm install
```

## Run the application
Use two terminals.
```bash
# Terminal 1 - backend (http://localhost:5000)
cd backend
npm start

# Terminal 2 - frontend (http://localhost:5173)
cd frontend
npm run dev
```
Open http://localhost:5173.

## Run the tests
```bash
cd backend
npm test
```
The tests replace the database with a small in-memory fake, so they run without MongoDB. Mongoose validation still runs for real.

They cover: create, list order, update, delete, missing role, invalid status, malformed JSON, malformed id (400), unknown id (404), unknown route (404) and ignoring unknown fields.

## Screenshots
| Dashboard and list | Add application |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Form](docs/screenshots/form.png) |

## AI development experience – Code0
I used the Code0 VS Code extension throughout development. The full log is in [`CODE0_LOG.md`](CODE0_LOG.md) and the demo video shows it in use. Key tasks:

1. **Project structure and server** – Asked Code0 for a MERN folder structure and a basic Express + MongoDB server. I kept only the folders I needed. When the first run failed with `bad auth`, I found it was a wrong database password in my `.env`, not a code problem.
2. **Mongoose model** – Code0 generated the schema but left out a closing `);`. Running the file gave a `SyntaxError`, which I traced and fixed before committing.
3. **CRUD APIs** – Code0 generated the controller and routes. I tested all four endpoints plus invalid input, and replaced the deprecated `new: true` option after Mongoose warned about it.
4. **React frontend** – Code0 generated the form, list and API file. On review I found the same data was fetched in two places and removed the duplicate.

## Known limitations
- No user login: all applications are in one shared list
- No edit form for company, role, deadline or notes (only status can be changed)
- No pagination, so it is meant for a personal list of applications
- Tests use a fake database, so they do not test real MongoDB queries
- The API URL defaults to `http://localhost:5000` (change it with `VITE_API_URL`)

## Future improvements
User accounts (JWT), editing all fields, email reminders for deadlines, drag-and-drop status board.

## Author
**Pratiksha Dharne** – B.Tech AI & Data Science, VIT Pune · [GitHub](https://github.com/PratikshaDharne)
