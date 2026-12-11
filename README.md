# NoteSpace

**Capture. Organise. Simplify.**

NoteSpace is a responsive full-stack note management application that allows users to create, view, edit, delete, search and organise their notes through a clean and modern interface.

The application uses Vue.js for the frontend, Node.js and Express.js for the REST API, and PostgreSQL for persistent data storage. It also supports Docker containerisation for consistent application execution across different environments.

## Live Demo

**Live Application:** [NoteSpace](https://notespace-pxko.onrender.com)

The application is hosted on Render and uses Neon PostgreSQL for persistent data storage.

The free hosting instance may take approximately one minute to start after a period of inactivity.

## Features

- Create, view, edit and delete notes with deletion confirmation.
- Search by title or content and sort notes by date or title.
- Dashboard statistics and note timestamps.
- Form validation with character counters.
- Loading, success, error and empty-state feedback.
- Responsive interface for mobile, tablet and desktop devices.
- Sticky header for easy access to New Note.
- Docker support for containerised application execution.

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | Vue.js 3, JavaScript, Vite |
| UI | Bootstrap 5, Bootstrap Icons, custom CSS |
| Backend | Node.js 24, Express.js |
| Database | PostgreSQL (Neon) |
| Testing | Node.js built-in test runner, browser DevTools, manual functional testing |
| Version Control | Git and GitHub |
| Containerisation | Docker, Docker Desktop |
| Windows Container Environment | WSL 2 |
| Cloud Deployment | Render |

## Getting Started

### Prerequisites

- Node.js 24
- npm
- Git
- PostgreSQL database (such as Neon)

### 1. Clone the repository and install dependencies

```bash
git clone https://github.com/Saatthis21/notespace.git
cd notespace
npm ci --prefix backend
npm ci --prefix frontend
```

### 2. Configure the database

Copy `backend/.env.example` to `backend/.env` and enter your own database connection string:

```env
PORT=5000
DATABASE_URL=postgresql://USERNAME:PASSWORD@HOST/DATABASE?sslmode=verify-full
```

Use the connection string and SSL settings supplied by your database provider. Never commit your actual `.env` file.

Initialise the database from the repository root:

```bash
npm run db:init --prefix backend
```

### 3. Run the application

Start the backend in one terminal:

```bash
npm run dev --prefix backend
```

Start the frontend in another terminal:

```bash
npm run dev --prefix frontend
```

Open http://localhost:5173.

The backend runs at http://localhost:5000.

### Production Build

```bash
npm run build --prefix frontend
npm start --prefix backend
```

Open http://localhost:5000 to use the production build.

## Running with Docker

NoteSpace supports Docker containerisation using a multi-stage Dockerfile that builds the Vue.js frontend and packages it together with the Express.js backend in a single Docker image.

### Prerequisites

- Docker Desktop or Docker Engine
- An initialised PostgreSQL database
- A valid `backend/.env` file

Complete the database configuration and initialisation steps in the Getting Started section before running the container.

### 1. Build the Docker image

From the project root, run:

```bash
docker build -t notespace:1.0 .
```

### 2. Run the container

```bash
docker run --rm --name notespace-app --env-file backend/.env -e PORT=5000 -p 127.0.0.1:5001:5000 notespace:1.0
```

Open http://localhost:5001.

The frontend and backend run together inside the container while connecting to the existing PostgreSQL database.

### 3. Verify the application

```bash
curl http://localhost:5001/api/health
curl http://localhost:5001/api/health/database
```

### 4. Stop the container

```bash
docker stop notespace-app
```

Database credentials are supplied at runtime through environment variables. The `.dockerignore` file excludes private environment files and unnecessary local files from the Docker build.

## Testing

The application was verified through manual functional testing, automated backend testing, responsive testing and Docker integration testing.

| Testing Area | Result |
| --- | --- |
| CRUD functionality | Passed |
| Search and sorting | Passed |
| Form validation and API error handling | Passed |
| Automated backend boundary-value testing | 12/12 passed |
| Responsive interface testing | Reviewed across mobile, tablet and desktop widths |
| Production build | Passed |
| Docker image build and container startup | Passed |
| Docker environment file exclusion | Passed |
| API and database connectivity inside Docker | Passed |
| Docker functional regression testing | 8/8 passed |
| Live API and database connectivity | Passed |
| Live application regression testing | 9/9 passed |
| Automatic deployment from GitHub | Passed |

Run the automated tests while the backend is running:

```bash
npm test --prefix backend
```

## Development Process

AI was used to support interface design, UI refinement and testing. I reviewed the suggestions, made decisions based on the project requirements, integrated the changes and verified the application through manual and automated testing.

### 1. Initial UI Design

**Prompt:**

> Suggest me a modern, professional and responsive note management interface using Vue.js, Bootstrap 5 and CSS.  which is Include with note cards, a search bar, create and edit forms, and a delete confirmation dialog.

**AI output:** Suggested a modern note management dashboard with note cards, a search bar, reusable form dialogs, statistics and a delete confirmation dialog.

**How I modified or verified it:** I refined the layout and user interaction flow, kept the View, Edit and Delete actions clearly visible, and manually tested the core CRUD operations after integrating the interface.

**Why I made those changes:** I wanted users to manage their notes easily through a simple, organised and professional interface.

### 2. UI Enhancement

**Prompt:**

> Enhance the existing NoteSpace UI with subtle gradients, refined colours, soft shadows and smooth animations to make it more elegant, modern and professional while maintaining its minimalist design, responsiveness, usability and existing functionality.

**AI output:** Suggested styling improvements, including gradients, a refined colour palette, soft shadows, pastel statistic cards and subtle interaction animations.

**How I modified or verified it:** I reviewed the initial visual improvements and requested further refinements. I suggested combining the application header and workspace banner into a single gradient header, positioning the New Note button on the right and keeping the header sticky while scrolling. I then tested the existing functionality again.

**Why I made those changes:** I wanted to present NoteSpace in a more elegant and attractive way while keeping the interface simple, user-friendly and easy to navigate without affecting its existing functionality.

### 3. Responsive and Usability Testing

**Prompt:**

> Help me test and verify that NoteSpace is responsive, accessible and user-friendly across different devices, including mobile phones, tablets and desktops, and identify any layout or usability issues that need improvement without affecting existing functionality.

**AI output:** Provided a responsive testing checklist covering different viewport sizes, layout behaviour, modal dialogs, keyboard focus and usability, along with suggestions for improving issues found during testing.

**How I modified or verified it:** I tested the application using browser DevTools across mobile, tablet and desktop widths. I identified that vertically stacked statistics occupied too much space on mobile, so I integrated a compact three-column statistics layout and refined the New Note button's focus styling before retesting.

**Why I made those changes:** I wanted users to have a consistent and comfortable experience across different devices, with easier access to their notes and the main application functions.

## Deployment and Demo Notes

NoteSpace is deployed on Render using the native Node.js runtime, with Neon PostgreSQL providing cloud-based persistent data storage.

Automatic deployment is configured through GitHub, allowing application updates to be deployed when changes are pushed to the main branch.

The project also supports Docker containerisation, which has been successfully built, executed and tested locally.

Database credentials are managed through environment variables rather than stored in the repository or Docker image.

NoteSpace is a shared demonstration application without individual user accounts or authentication. Use only non-sensitive sample notes in the public demo.

## Author

Developed by Saathish.