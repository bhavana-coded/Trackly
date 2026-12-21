# Trackly – Job Application Tracker

Trackly is a full-stack MERN application designed to help job seekers organize, manage, and track their job applications from one place.

It provides a centralized dashboard to monitor application progress, manage interviews, analyze application statistics, and maintain an organized job search.

## Features

- **Dashboard:** View application statistics and weekly progress.
- **Application Management:** Add, edit, update, and delete job applications.
- **Status Tracking:** Track applications through Applied, Interview, Selected, and Rejected stages.
- **Kanban Board:** Organize applications visually using drag-and-drop.
- **Analytics:** View application statistics and monthly activity.
- **Interview Reminders:** Keep track of upcoming interviews.
- **Activity Timeline:** Review changes made to individual applications.
- **Search and Filters:** Find applications by company, role, and status.
- **CSV Export:** Export application records.
- **Weekly Goals:** Set and monitor weekly application targets.
- **Dark Mode:** Switch between light and dark themes.

## Technology Stack

**Frontend**
- React.js
- JavaScript
- CSS
- Vite

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

## Application Architecture

Trackly follows a client-server architecture.

```text
Trackly/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── index.js
│   └── package.json
│
├── .gitignore
└── README.md
```

The React frontend communicates with the Express backend through REST APIs. The backend processes requests and interacts with MongoDB to store and retrieve application data.

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the repository

```bash
git clone https://github.com/bhavana-coded/Trackly.git
cd Trackly
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB URI with your own connection string.

### 4. Start the backend

```bash
npm run dev
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/jobs` | Fetch applications |
| POST | `/api/jobs` | Create an application |
| PATCH | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |

## Screenshots and Demonstration

### Dashboard – Light Mode
![Dashboard](screenshots/t1.png)

### Dashboard – Dark Mode
![Dark Dashboard](screenshots/t2.png)

### Applications List
![Applications](screenshots/t3.png)

![Applications Additional View](screenshots/t4.png)

### Kanban Board
![Kanban Board](screenshots/t5.png)

## AI Development Experience – Code0

## AI Development Experience – Code0

Code0 was used as an AI-assisted development and code review tool during the development validation of Trackly.

The following activities demonstrate how Code0 helped analyse the application, identify potential issues, and improve understanding of the implementation.

### 1. Project Architecture Analysis
- **Task:** Analyse the overall MERN application architecture.
- **How Code0 helped:** Explained the React frontend, Express backend, MongoDB integration, REST API endpoints, and application data flow.
- **Independent verification:** Reviewed the project folders, source files, API routes, and database configuration.
- **Outcome:** Gained a clearer understanding of the client-server architecture and how application data moves through the system.

### 2. React Frontend Code Review
- **Task:** Review App.jsx and style.css for maintainability and potential issues.
- **How Code0 helped:** Identified opportunities for component separation, improved state management, loading states, form validation, performance, accessibility, and responsive styling.
- **Independent verification:** Inspected the existing React components and checked the suggested areas against the running application.
- **Outcome:** Identified frontend improvements that could make the application easier to maintain and use.

### 3. Backend API Review
- **Task:** Review Express REST API endpoints and request handling.
- **How Code0 helped:** Analysed GET, POST, PATCH, and DELETE operations, identifying validation gaps, error-handling inconsistencies, and potential edge cases.
- **Independent verification:** Compared the observations with the existing Express route implementations.
- **Outcome:** Identified improvements for API validation, HTTP status codes, database query handling, and error responses.

### 4. MongoDB and Mongoose Integration Review
- **Task:** Analyse the Job schema, validation rules, default values, dates, and activity tracking.
- **How Code0 helped:** Highlighted potential issues involving date consistency, optional fields, enum validation, and concurrent updates.
- **Independent verification:** Reviewed the Mongoose schema and database operations without changing existing records.
- **Outcome:** Developed a better understanding of data validation and consistency considerations.

### 5. Testing and Debugging Checklist
- **Task:** Prepare a manual testing checklist for the application's major workflows.
- **How Code0 helped:** Generated test scenarios covering CRUD operations, Kanban, filters, analytics, reminders, CSV export, and dark mode.
- **Independent verification:** Reviewed the expected results and identified workflows requiring manual execution.
- **Outcome:** Created a structured testing plan and identified potential bugs for further investigation.

**Note:** These Code0 activities were performed as read-only analysis and review. Suggested improvements and test scenarios were not treated as implemented fixes or successfully executed tests without independent verification.

## Future Improvements

- User authentication and individual accounts
- Follow-up scheduling and reminders
- Calendar-based application tracking
- PDF report generation

## Author

Developed as a MERN stack technical project for the Frigga Cloud Labs Software Developer Intern assessment.