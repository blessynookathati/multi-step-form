# 🚀 Multi-Step Registration Form

<p align="center">

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-6-purple?logo=vite)
![React Router](https://img.shields.io/badge/React%20Router-v7-red?logo=reactrouter)
![JSON Server](https://img.shields.io/badge/JSON%20Server-Mock%20API-green)
![Docker](https://img.shields.io/badge/Docker-Containerized-blue?logo=docker)
![Vitest](https://img.shields.io/badge/Tested-Vitest-yellow)

</p>

A modern, responsive, and accessible **Multi-Step Registration Form** built with **React + Vite**. The application demonstrates client-side routing, Context API state management, synchronous & asynchronous validation, mock API integration, responsive UI, accessibility, Docker support, and unit testing.

---

# 📖 Table of Contents

- Project Overview
- Features
- Workflow
- Tech Stack
- Project Structure
- Screenshots
- Installation
- Running Mock API
- Docker Setup
- Testing
- Accessibility
- Future Enhancements
- Author

---

# 📌 Project Overview

This project is a production-ready multi-step registration form that collects user information across multiple screens while preserving state throughout the workflow.

The application focuses on:

- Modern React Architecture
- Context API State Management
- Client-side Routing
- Async Email Validation
- Responsive Design
- Accessibility (WCAG)
- Mock REST API
- Docker Containerization
- Unit Testing

---

# ✨ Features

## ✅ Multi-Step Registration

- Home Page
- Personal Information
- Employment Information
- Preferences
- Confirmation Page

---

## ✅ Form Validation

### Personal Information

- Required First Name
- Required Last Name
- Valid Email Format
- Minimum & Maximum Length Validation

---

### Employment Information

Conditional Rendering

If **Employed = Yes**

Display:

- Company Name
- Job Title

Otherwise hide these fields.

---

### Preferences

- Newsletter Subscription
- Preferred Contact Method

---

## ✅ Asynchronous Validation

Checks whether an email already exists using **JSON Server** before allowing the user to continue.

Example:

```
john@gmail.com
```

↓

```
Email already registered
```

---

## ✅ Client-Side Routing

Routes implemented:

| Route | Description |
|--------|-------------|
| `/` | Home Page |
| `/form` | Registration Form |
| `/confirmation` | Success Page |
| `*` | 404 Page |

---

## ✅ Accessibility

- Semantic HTML
- Labels
- Keyboard Navigation
- Screen Reader Friendly
- aria-label
- aria-invalid
- role="alert"

---

## ✅ Responsive Design

Supports

- Mobile
- Tablet
- Desktop

---

## ✅ Mock REST API

Using

- JSON Server
- Axios

---

## ✅ Docker Support

Includes

- Dockerfile
- docker-compose.yml

---

## ✅ Unit Testing

Implemented using

- Vitest
- React Testing Library

---

# 🔄 Application Workflow

```text
Home Page
      │
      ▼
Step 1
(Personal Information)
      │
      ▼
Async Email Validation
      │
      ▼
Step 2
(Employment Information)
      │
Conditional Fields
      ▼
Step 3
(Preferences)
      │
      ▼
Submit
      │
      ▼
Confirmation Page
```

---

# 🧠 State Management Workflow

```text
Context API

        │
        ▼

Global Form State

        │

 ┌──────┼────────┐
 │      │        │

Step1 Step2 Step3

 │      │        │

 └──────┼────────┘

        │

Confirmation Page
```

---

# 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | React 19 |
| Build Tool | Vite |
| Routing | React Router DOM |
| State Management | Context API |
| HTTP Client | Axios |
| Mock API | JSON Server |
| Styling | CSS3 |
| Testing | Vitest |
| UI Icons | React Icons |
| Containerization | Docker |

---

# 📂 Project Structure

```text
multi-step-form
│
├── mock-api
│   └── db.json
│
├── public
│
├── src
│   ├── components
│   │      └── ProgressBar.jsx
│   │
│   ├── context
│   │      └── FormContext.jsx
│   │
│   ├── pages
│   │      ├── Home.jsx
│   │      ├── FormPage.jsx
│   │      ├── ConfirmationPage.jsx
│   │      └── NotFound.jsx
│   │
│   ├── routes
│   │      └── AppRoutes.jsx
│   │
│   ├── services
│   │      └── api.js
│   │
│   ├── steps
│   │      ├── Step1.jsx
│   │      ├── Step2.jsx
│   │      └── Step3.jsx
│   │
│   ├── tests
│   │
│   ├── validation
│   │      └── validation.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── screenshots
│
├── Dockerfile
├── docker-compose.yml
├── package.json
└── README.md
```

---

# 📸 Screenshots

## 🏠 Home Page

![Home](screenshots/home-page.png)

---

## 👤 Step 1 – Personal Information

![Step1](screenshots/step1-personal-info.png)

---

## 💼 Step 2 – Employment Information

![Step2](screenshots/step2-employment.png)

---

## ⚙️ Step 3 – Preferences

![Step3](screenshots/step3-preferences.png)

---

## ✅ Confirmation Page

![Confirmation](screenshots/confirmation-page.png)

---

# ⚙️ Installation

Clone repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/multi-step-form.git

cd multi-step-form
```

Install dependencies

```bash
npm install
```

Start React

```bash
npm run dev
```

---

# 🗄 Running Mock API

Start JSON Server

```bash
npm run mock-api
```

Runs on

```
http://localhost:3001
```

---

# 🐳 Docker

Build

```bash
docker-compose build
```

Run

```bash
docker-compose up
```

Application

```
http://localhost:5173
```

---

# 🧪 Running Tests

```bash
npm test
```

---

# ♿ Accessibility Features

✔ Keyboard Navigation

✔ Semantic HTML

✔ Form Labels

✔ ARIA Attributes

✔ Accessible Error Messages

✔ Responsive Layout

✔ Focus States

---

# 📈 Future Enhancements

- Authentication
- Database Integration
- File Upload
- Progress Saving
- Dark Mode
- Multi-language Support
- Form Analytics
- Email Verification

---

# 🙌 Acknowledgements

- React
- Vite
- React Router
- JSON Server
- Axios
- Docker
- Vitest

---

# 👨‍💻 Author

**Blessy Nookathati**

GitHub:

https://github.com/blessynookathati
---

# ⭐ If you found this project helpful, please consider giving it a star!