# BlogSphere - Full Stack Blog Platform with Authentication

## Intern Details
| Field | Details |
|---|---|
| **Intern Name** | Srikanth Koneti |
| **Intern ID** | CITS5145 |
| **Organization** | Codtech IT Solutions Private Limited |
| **Domain** | Full Stack Web Development |
| **Duration** | 4 Weeks |
| **Internship Period** | 18 June 2026 – 16 July 2026 |
| **Project Name** | BlogSphere – Full Stack Blog Platform |

---

## Project Overview

**BlogSphere** is a fully functional, full-stack blog platform built with HTML, CSS, and JavaScript. It provides complete blog management functionality including user authentication, post creation, category filtering, a rich text editor, likes system, and a comments system — all powered by the browser's localStorage for persistence.

This project demonstrates core full-stack web development concepts: frontend UI/UX design, client-side authentication, dynamic data management, and persistent local storage.

---

## Features

### Authentication System
- User Registration with form validation (name, email, password)
- User Login with credential verification
- Password show/hide toggle
- Session persistence using localStorage
- Secure logout functionality

### Blog Post Management
- Create and publish articles with a rich text editor
- Toolbar with Bold, Italic, Underline, Lists, Alignment controls
- Assign categories and tags to posts
- Character counter for content length
- Six content categories: Technology, Lifestyle, Science, Travel, Food, Education

### Explore & Discovery
- Full-text search across titles, content, authors, and tags
- Category filter buttons for quick browsing
- Responsive posts grid layout
- Post cards with excerpts, author info, like count, and comment count

### Post Detail View
- Full post rendering with formatted content
- Category badge and tag chips
- Like/unlike button with real-time count
- Comments section (login required to comment)
- Back navigation

### Home Page
- Hero section with animated blog preview card
- Featured posts section (top 3 by likes)
- Browse by category grid with post counts
- Live statistics (total articles, total authors)

### User Experience
- Sticky responsive navbar with mobile hamburger menu
- Toast notifications for all user actions
- Smooth page transitions and hover animations
- Floating hero card animation
- Fully mobile-responsive design

---

## Project Scope

This project covers the following full-stack web development concepts:

- **Frontend:** Semantic HTML5, CSS3 (custom properties, flexbox, grid, animations), Vanilla JavaScript (ES6+)
- **Authentication:** Client-side auth with localStorage-based session management
- **Data Management:** CRUD operations on blog posts and user accounts via localStorage
- **Rich Text Editing:** execCommand-based WYSIWYG editor with toolbar
- **Search & Filtering:** Real-time search and category-based filtering
- **UI/UX:** Responsive design, modal dialogs, toast notifications, smooth transitions
- **State Management:** App-wide state with page routing and dynamic rendering

---

## File Structure

```
BlogSphere/
├── index.html      # Main application shell, all pages and modals
├── style.css       # Complete styling with CSS variables, responsive design
├── script.js       # All JavaScript logic: auth, data, routing, rendering
└── README.md       # Project documentation
```

---

## How to Run

1. Download or extract the project ZIP
2. Open `index.html` in any modern web browser
3. No server, no installation, no dependencies required

> The app uses localStorage to persist all data between sessions.

---

## Sample Usage

1. Click **Sign Up** to create an account
2. Once logged in, click **Write** to create a new article
3. Browse articles on the **Explore** page
4. Use the search bar or category filters to find specific content
5. Click any post card to read the full article
6. Like posts and leave comments (authentication required)

---

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and semantic markup |
| CSS3 | Styling, animations, responsive layout |
| JavaScript (ES6+) | Application logic and interactivity |
| localStorage | Data persistence (users, posts, session) |
| Font Awesome 6 | Icons throughout the UI |

---

## Screenshots

> Run the application in a browser to view the full UI.  
> Key screens: Home Page, Explore Page, Write Page, Post Detail, Login/Register Modals.

---

*Developed as Task 1 of the Codtech IT Solutions Full Stack Web Development Internship*
