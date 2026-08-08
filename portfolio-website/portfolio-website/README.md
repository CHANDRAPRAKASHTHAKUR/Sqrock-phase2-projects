# 💼 Personal Portfolio Website

A modern, responsive personal portfolio website showcasing skills, projects, education, and experience — built as part of the Sqrock IT Solutions Web Development Internship (Phase 2).

## 🚀 Features

- **Hero Section** with intro, resume download, and call-to-action
- **About Me** section with background and career goals
- **Skills** displayed with animated progress bars
- **Projects** showcase with tech stack tags, GitHub, and live demo links
- **Education & Experience** timeline
- **Contact Form** with client-side validation
- **Smooth-scroll single-page navigation**
- **Fully Responsive** — mobile, tablet, desktop

## 🛠️ Tech Stack

React 19 (Vite) · Tailwind CSS v4 · lucide-react · react-icons

## 📁 Folder Structure

```
portfolio-website/
├── src/
│   ├── components/       # Hero, About, Skills, Projects, Experience, Contact, Navbar, Footer
│   ├── data/
│   │   └── portfolioData.js   # ⭐ EDIT THIS FILE to personalize your content
│   ├── App.jsx
│   └── main.jsx
├── public/
│   └── resume.pdf         # Add your own resume PDF here
└── package.json
```

## ✏️ How to Personalize

**You only need to edit ONE file:** `src/data/portfolioData.js`

Update your name, bio, skills, projects, education, and contact details there — every section of the site pulls from this single file.

Also add your own resume as `public/resume.pdf` so the "Download Resume" button works.

## 💻 Installation & Setup

```bash
npm install
npm run dev
```
Visit `http://localhost:5173`

```bash
npm run build   # production build
```

## 👤 Author

Built as part of the **Sqrock IT Solutions Web Development Internship — Phase 2**.

## 📄 License

Open source, free to use for educational and portfolio purposes.
