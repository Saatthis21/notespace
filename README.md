# NoteSpace

**Capture. Organise. Simplify.**

NoteSpace is a responsive full-stack note management application that allows users to create, view, edit, delete, search and organise their notes through a clean and modern interface.

The application uses Vue.js for the frontend, Node.js and Express for the REST API, and PostgreSQL for persistent data storage.

## Live Demo

Deployment is in progress. The live application URL will be added here after deployment.

## Features

- Create, view, edit and delete notes with deletion confirmation.
- Search by title or content and sort notes by date or title.
- Dashboard statistics and note timestamps.
- Form validation with character counters.
- Loading, success, error and empty-state feedback.
- Responsive interface with a sticky header for easy access to New Note.

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | Vue.js 3, JavaScript, Vite |
| UI | Bootstrap 5, Bootstrap Icons, custom CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL (Neon) |
| Testing | Node.js built-in test runner, browser DevTools, manual functional testing |
| Version control | Git and GitHub |

## Getting Started

**Prerequisites:** Node.js 24, npm, Git and a PostgreSQL database (such as Neon).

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

Open http://localhost:5173. The backend runs at http://localhost:5000.

### Production Build

```bash
npm run build --prefix frontend
npm start --prefix backend
```

Open http://localhost:5000 to use the production build.

## Testing

- Manual testing covered CRUD, search, sorting, validation and API error handling.
- All 12 automated backend boundary-value tests passed.
- Responsive layouts were reviewed using browser DevTools for mobile, tablet and desktop.
- The production build completed successfully.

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

The application is designed to run as one web service with a separately hosted PostgreSQL database. Database credentials are provided through environment variables rather than stored in the repository.

NoteSpace is a shared demonstration application without individual user accounts or authentication. Use only non-sensitive sample notes in the public demo.

## Author

Developed by Saathish.
