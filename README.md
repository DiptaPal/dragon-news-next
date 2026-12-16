Dragon News Next is a modern, responsive online news application built with Next.js. It provides users with an engaging platform to explore news articles, browse different news categories, and access the latest updates through a clean and user-friendly interface.

The application includes secure user authentication, a personalised user experience, and a responsive design for desktop, tablet, and mobile devices.

## 🌐 Live Website

**Live URL:** https://dragon-news-next-sigma-two.vercel.app

## ✨ Key Features

- **User Authentication:** Secure user registration, login, and logout functionality using Better Auth.
- **Protected Routes:** Restricts access to selected pages for unauthenticated users.
- **Smart Redirection:** Redirects users to their originally requested page after successful login.
- **News Categories:** Browse news articles through different categories.
- **Latest News Marquee:** Displays scrolling news headlines using React Fast Marquee.
- **Responsive Navbar:** Easy navigation between Home, About, and Career pages.
- **User Profile:** Displays the authenticated user's name, email, and profile image.
- **Form Validation:** Validates registration and login forms using React Hook Form.
- **Password Visibility:** Allows users to show or hide their passwords.
- **Toast Notifications:** Provides interactive feedback for authentication and other user actions.
- **Date Formatting:** Formats dates using date-fns.
- **Responsive UI:** Optimised layouts for different screen sizes.

## 🛠️ Technologies Used

### Frontend

| Technology | Purpose |
|---|---|
| Next.js 16.5.1 | React framework, routing, and server-side functionality |
| React 19.3.1 | Building interactive user interfaces |
| React DOM 19.3.1 | Rendering React components |
| Tailwind CSS 4.3.3 | Utility-first styling |
| DaisyUI 5.8.3 | Prebuilt UI components |
| React Icons 5.7.0 | Icons and visual elements |
| React Fast Marquee 1.6.5 | Scrolling news headlines |

### Backend & Authentication

| Technology | Purpose |
|---|---|
| Better Auth 1.7.30 | User authentication and session management |
| MongoDB 7.10.0 | Database |
| MongoDB Adapter for Better Auth 1.7.30 | Connecting Better Auth with MongoDB |

### Form Handling & Utilities

| Technology | Purpose |
|---|---|
| React Hook Form 7.93.0 | Form management and validation |
| React Toastify 11.2.0 | Toast notifications |
| date-fns 4.4.0 | Date formatting and manipulation |

### Development Tools

| Technology | Purpose |
|---|---|
| ESLint 10 | Code quality and linting |
| ESLint Config Next 16.5.1 | Next.js-specific linting rules |
| Tailwind CSS Turbopack 4.3.3 | Tailwind CSS integration with the build tooling |

## 📦 Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd dragon-news-next
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the root directory.

Add the required environment variables:

```env
MONGODB_URI=your_mongodb_connection_string
BETTER_AUTH_SECRET=your_secret_key
BETTER_AUTH_URL=http://localhost:3000
```

Configure any additional environment variables required by your authentication and email verification setup.

### 5. Start the development server

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

## 🚀 Deployment

The application is deployed on **Vercel**.

Live application: https://dragon-news-next-sigma-two.vercel.app

## 📁 Project Highlights

This project demonstrates practical experience with:

- Modern Next.js App Router architecture.
- Authentication and session management.
- MongoDB database integration for user authentication.
- Protected routes and authentication-based navigation.
- Form validation and error handling.
- Responsive web design.
- Component-based development.
- Deployment using Vercel.
