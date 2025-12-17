# Technology Stack & Language Breakdown

This document provides a detailed explanation of every language and technology used in the **PlacePrep** platform, categorized by their layer in the application.

## 1. Core Programming Language
### **TypeScript (.ts, .tsx)**
*   **What it is:** A superset of JavaScript that adds static typing (e.g., defining if a variable is a `string` or `number`).
*   **Where it is used:** **Everywhere** (Frontend and Backend).
*   **Why we use it:**
    *   **Safety:** Prevents common bugs like "undefined is not a function" before the code even runs.
    *   **Autocompletion:** Helps developers see available properties on user objects or API responses instantly.
    *   **Maintainability:** Makes the codebase easier to read and allows the project to scale without becoming "spaghetti code."

---

## 2. Frontend (User Interface)
### **React.js (Library)**
*   **What it is:** A JavaScript library for building user interfaces using components.
*   **Use Case:**
    *   Breaking down the complex UI into small reusable pieces (e.g., `Navbar.tsx`, `QuestionCard.tsx`).
    *   Handling user interaction (clicks, form inputs) and updating the screen instantly without reloading the page.

### **Next.js (Framework)**
*   **What it is:** A production framework built on top of React.
*   **Use Case:**
    *   **Routing:** Automatically creating routes based on files (e.g., `app/practice/page.tsx` becomes `placeprep.com/practice`).
    *   **Server-Side Rendering (SSR):** Renders pages on the server first so they load fast and are visible to Google Search (SEO).
    *   **API Routes:** Allows us to write backend code in the same project (`app/api/...`).

### **Tailwind CSS (Styling)**
*   **What it is:** A utility-first CSS framework.
*   **Use Case:**
    *   Styling the website directly in the HTML code.
    *   Instead of writing a separate `.css` file with `.btn { color: red }`, we write `<button class="text-red-500">`.
    *   Makes building responsive designs (mobile/laptop) extremely fast and consistent.

### **Framer Motion (Animation)**
*   **What it is:** An animation library for React.
*   **Use Case:**
    *   Creating the smooth page transitions, scroll reveals, and the "God-Tier" particle effects seen on the landing page.

---

## 3. Backend (Server & Logic)
### **Node.js (Runtime)**
*   **What it is:** The environment that allows JavaScript/TypeScript to run on the server (outside the browser).
*   **Use Case:**
    *   Handling API requests (Login, Register, Submit Answer).
    *   Running the logic to calculate match scores and process data securely.

### **NextAuth.js (Authentication)**
*   **What it is:** A complete security library for Next.js.
*   **Use Case:**
    *   Manages user sessions (keeping you logged in).
    *   Handles strict security protocols like CSRF protection and cookie encryption.
    *   It's the reason why the login flow is secure and standard.

---

## 4. Database Layer
### **PostgreSQL (Database)**
*   **What it is:** A powerful, open-source relational database management system (RDBMS).
*   **Use Case:**
    *   The actual "hard drive" where data is stored.
    *   Stores `Users`, `Companies`, `Jobs`, and `Test Results` in structured tables.
    *   Selected for its reliability and ability to handle complex relationships (e.g., linking a Student to their specific Question Attempts).

### **Prisma (ORM - Object Relational Mapper)**
*   **What it is:** A tool that lets us talk to the database using TypeScript code instead of writing raw SQL queries.
*   **Use Case:**
    *   Instead of writing `SELECT * FROM User WHERE email = '...';`, we write `prisma.user.findUnique({ where: { email } })`.
    *   It automatically updates the database structure when we change the schema file.

---

## 5. Summary Table

| Layer | Technology | Primary File Extension | Primary Purpose |
| :--- | :--- | :--- | :--- |
| **Language** | **TypeScript** | `.ts` / `.tsx` | Logic & Type Safety |
| **Frontend** | **React + Next.js** | `.tsx` | UI Components & Routing |
| **Styling** | **Tailwind CSS** | `className="..."` | Design & Responsiveness |
| **Backend** | **Node.js API** | `.ts` (in `app/api`) | Business Logic & Security |
| **Database** | **PostgreSQL** | (hosted externally) | Data Storage |
| **DB Tools** | **Prisma** | `.prisma` | Data Access & Schema |
