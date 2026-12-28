# Simple Blog App

A blogging app where users can sign in, publish and manage their own blogs, and browse other bloggers' profiles. Built with React 19, TypeScript and Vite, with Firebase for authentication and `json-server` as a mock REST API.

## Features

- **Authentication**: email/password login and "Continue with Google" through Firebase, with protected routes that redirect signed-out visitors to the login page.
- **Registration**: profile form with validation for required fields, email format, password strength and password confirmation.
- **Personal home page**: your profile, bio, social links, stats, last login and your own blogs.
- **Blogs**: browse all blogs as cards with tags, category, author, likes and comment count.
- **Search, filter and sort**: search blogs by title or author, filter by category and tag, and sort by title, author or publish date in either direction.
- **Create, edit and delete**: add blogs from a modal form with a tag input; edit and delete controls on blog cards appear only on your own blogs.
- **Blog details**: full article with its tags and comments.
- **Fellow bloggers**: browse other users and open their profiles to see their stats and blogs.
- **Loading and error states**: page-specific shimmer placeholders, lazy-loaded pages and error messages.

## Screenshots

### Login

![Login page](docs/screenshots/login.png)

### Register

![Registration page](docs/screenshots/register.png)

### Home

![Home page with profile and own blogs](docs/screenshots/home.png)

### Blogs

![Blog list](docs/screenshots/blogs.png)

### Add a blog

![Add blog form](docs/screenshots/blog-form.png)

### Blog details

![Blog details page](docs/screenshots/blog-details.png)

### Fellow bloggers

![List of users](docs/screenshots/users.png)

### User profile

![User profile page](docs/screenshots/user-details.png)

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 19, TypeScript, Tailwind CSS 4 |
| Routing | React Router 7 |
| State | Redux Toolkit, React Context |
| Auth | Firebase Authentication |
| Data | Axios, json-server |
| Testing | Jest, React Testing Library, Cypress |
| Tooling | Vite, ESLint, Prettier |

## Getting started

You need Node.js, npm and a Firebase project with the **Email/Password** and **Google** sign-in providers enabled.

1. Clone the repository and install dependencies:

   ```bash
   git clone git@github.com:kdev307/simple-blog-app.git
   cd simple-blog-app
   npm install
   ```

2. Copy the example env file, then fill in `.env` with your Firebase web app config (**Project settings → General → Your apps** in the Firebase console):

   ```bash
   cp .env.example .env
   ```

3. Start the mock API (port 5000) and the app together, then open the URL Vite prints:

   ```bash
   npm start
   ```

   To run them separately, use `npm run server` and `npm run dev` in two terminals.

The first run copies the sample data from `src/database/db.json` to `db.local.json`, which Git ignores. Delete `db.local.json` to reset your data.

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the mock API and the Vite dev server together |
| `npm run dev` | Start the Vite dev server |
| `npm run server` | Start the mock API from `db.local.json` |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Jest tests |
| `npm run test:components` | Run the Cypress component tests |

## Project structure

```text
src/
├── api/          # Blog and user API requests
├── components/   # Atomic design: atoms, molecules, organisms, templates, pages
├── constants/    # Routes, URLs and regex patterns
├── context/      # Auth and blog contexts
├── database/     # json-server data
├── firebase/     # Firebase setup
├── hooks/        # Data fetching, auth and form hooks
├── redux/        # Store and slices
├── routes/       # App routes and route guards
└── utils/        # Axios instance and helpers
```
