# Yuvaraj Pandi M — Portfolio

A React portfolio built from your resume, using React Router v6 for navigation.

## Routes

- `/` — Home
- `/about` — About, skills, current course, certifications
- `/projects` — Projects list
- `/projects/:projectId` — Individual project detail (dynamic route)
- `/education` — Education timeline
- `/contact` — Contact info + message form

## Setup

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

## Customize

- All your resume content lives in one place: `src/data/profile.jsx`
- Add a real photo: drop an image in `src/assets/` and reference it in `Home.jsx`
- Contact form (`src/pages/Contact.jsx`) is a demo — wire it to a service like EmailJS or Formspree to receive real messages
- Colors/fonts: edit the `:root` variables at the top of `src/index.css`
