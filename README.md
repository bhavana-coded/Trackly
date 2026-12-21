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

Code0 was used as an AI-assisted development tool during the development of Trackly.

The following section documents selected development activities, the assistance received, independent verification, and the final outcomes.

*Add 3–5 actual Code0 activities here. Each entry should describe the task, how Code0 helped, what was independently tested, and the outcome.*

## Future Improvements

- User authentication and individual accounts
- Follow-up scheduling and reminders
- Calendar-based application tracking
- PDF report generation

## Author

Developed as a MERN stack technical project for the Frigga Cloud Labs Software Developer Intern assessment.