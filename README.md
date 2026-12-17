# Employee Management System (EMS) — Admin Dashboard

A modern, responsive **Employee Management System** built with **React**, **Vite**, **Bootstrap 5**, and **Supabase (PostgreSQL)**. Features real-time CRUD operations, multi-criteria filtering, live search, form validations, and an admin dashboard.

---

## 🚀 Live Local URL
The local development server is running and accessible at:
👉 **[http://localhost:5173/](http://localhost:5173/)**

---

## 🎯 30-Second Interviewer Elevator Pitch

> *"I built a full-stack Employee Management System designed for HR administrators. The frontend is built with React 19 and Vite for instant performance, styled with Bootstrap 5 using a reusable component architecture. For the backend, I integrated Supabase using `@supabase/supabase-js`, connecting directly to a cloud PostgreSQL database with Row-Level Security (RLS).*
> 
> *Key capabilities include dynamic KPI dashboard metrics, real-time employee search by name, multi-criteria filtering by department and active/inactive status, full CRUD operations with modal form validation, and safe deletion confirmation dialogs. I also built a fail-safe fallback mechanism so the app works seamlessly both online with Supabase and offline with local state."*

---

## 🛠️ Tech Stack & Key Choices

| Technology | Purpose | Why Chosen for This Project |
| :--- | :--- | :--- |
| **React 19** | Frontend Library | Component reusability, custom hooks for state isolation (`useEmployees`), and declarative UI. |
| **Vite** | Build Tool & Dev Server | Sub-second Hot Module Replacement (HMR) and optimized production rollup builds. |
| **Bootstrap 5 & Icons** | Styling & UI Components | Responsive 12-column grid, clean modern card layouts, and accessible modal dialogs. |
| **Supabase** (`@supabase/supabase-js`) | Backend as a Service (BaaS) | Instant PostgreSQL database, scalable REST APIs via PostgREST, and Row-Level Security (RLS). |
| **React Router v7** | Client-Side Routing | Seamless navigation between Dashboard, Directory, and settings views without page reloads. |

---

## 📂 Architecture & Folder Structure

```
employee-management/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Badge.jsx            # Reusable status indicator pill
│   │   │   ├── ConfirmModal.jsx     # Safe deletion confirmation dialog
│   │   │   └── StatCard.jsx         # KPI summary metric card
│   │   ├── employees/
│   │   │   ├── EmployeeModal.jsx    # Add / Edit form modal with validation
│   │   │   └── EmployeeTable.jsx    # Dynamic directory table with action buttons
│   │   └── layout/
│   │       ├── Layout.jsx           # Responsive shell (handles desktop & mobile drawers)
│   │       ├── Navbar.jsx           # Topbar with hamburger toggle, search, & notifications
│   │       └── Sidebar.jsx          # Collapsible navigation sidebar
│   ├── data/
│   │   └── mockData.js              # Initial seed data, departments, & designations
│   ├── hooks/
│   │   └── useEmployees.js          # Centralized CRUD business logic & Supabase sync
│   ├── lib/
│   │   └── supabase.js              # Supabase client export
│   ├── pages/
│   │   ├── Dashboard.jsx            # Admin analytics, KPI stats, & department charts
│   │   └── Employees.jsx            # Main employee directory with search & filters
│   ├── App.jsx                      # Route definitions
│   ├── main.jsx                     # Entry point (Bootstrap CSS & Icons imported)
│   ├── index.css                    # Custom typography, animations, & scrollbar styling
│   └── supabaseClient.js            # Reusable Supabase client initialization
├── .env                             # Environment variables (VITE_SUPABASE_URL, etc.)
├── .env.example                     # Environment template for other developers
└── supabase_schema.sql              # PostgreSQL schema, RLS policies, & seed data
```

---

## 🌟 Features to Highlight in an Interview

### 1. Centralized Business Logic (`useEmployees` Hook)
- All CRUD actions, loading states, error handling, and stats calculations are encapsulated in a single custom hook.
- **Benefit for the interviewer**: Demonstrates separation of concerns. UI components don't know or care whether data comes from Supabase or memory; they just consume clean functions (`addEmployee`, `updateEmployee`, `deleteEmployee`).

### 2. Live Supabase PostgreSQL Integration
- Interacts with a live cloud database using the publishable API key and Supabase client:
  - **Create**: Inserts record into `employees` table and receives auto-generated ID.
  - **Read**: Dynamically fetches on mount, ordered by `id desc`.
  - **Update**: Updates targeted record by `id`.
  - **Delete**: Executes permanent record removal by `id`.
- **Fail-Safe Fallback**: If Supabase credentials are not present or offline, the app automatically runs in local demo mode so the interface never crashes.

### 3. Form Validation & User Feedback
- Client-side validation:
  - Full Name: Minimum 2 characters.
  - Email: Standard RFC-compliant regex validation.
  - Phone: Digit validation when provided.
  - Salary: Positive numeric validation (`> 0`).
  - Department & Designation: Required fields.
- **In-Modal Server Error Handling**: If Supabase returns a constraint violation (e.g. duplicate email `23505`), the error is rendered inside the modal without closing it, preserving the administrator's entered values.

### 4. Dynamic Search & Multi-Filter Engine
- **Search by Name**: Case-insensitive substring search across names, emails, and IDs with instant UI updates and an inline `(x)` clear button.
- **Department Filter**: Dropdown dynamically populated with live headcount counters (e.g. `Engineering (4)`).
- **Status Pills**: Quick-toggle pills (`All`, `Active`, `Inactive`, `On Leave`) with real-time badges.
- **Filter Chips**: Shows active filter tags with a single-click `"Clear All"` button.

### 5. Safe Deletion Dialog (`ConfirmModal`)
- Prevents accidental data loss by presenting a modal previewing the employee's ID, Name, Department, and Designation before confirming deletion.
- Supports `Escape` key dismiss and disables buttons during network deletion.

### 6. Responsive Mobile-First Design
- **Desktop (≥ 992px)**: Fixed collapsible sidebar (250px ↔ 70px).
- **Mobile (< 992px)**: Sidebar converts into an off-canvas drawer with a blurred backdrop overlay, triggered by the navbar hamburger button (`bi-list`).

---

## 🎙️ Step-by-Step Demo Walkthrough (How to Present to an Interviewer)

Follow this 5-minute flow during your interview demo:

### Step 1: Dashboard Overview
1. Open `http://localhost:5173/`.
2. Point out the **Welcome Banner** showing the live connection badge (`Supabase Live Connected`).
3. Point out the **4 Stat Cards** (Total Employees, Active Workforce, On Leave, Average Salary) which are computed dynamically.
4. Point out the **Department Distribution progress bars** calculating real-time percentage allocation.

### Step 2: Live Employee Creation (Create)
1. Click **"Manage Employees"** in the sidebar or navbar.
2. Click **"+ Add Employee"** to open the modal.
3. Show form validation by clicking "Create Employee" with empty fields (red validation messages appear).
4. Enter test data:
   - **Name**: `Sarah Connor`
   - **Email**: `sarah.connor@cyberdyne.com`
   - **Phone**: `+1 (555) 019-9944`
   - **Department**: `Engineering`
   - **Designation**: `Senior DevOps Engineer`
   - **Salary**: `115000`
   - **Status**: `Active`
5. Click **"Create Employee"**. Note the spinner (`"Saving..."`), the green success toast, and the instant appearance of Sarah Connor at the top of the table with auto-generated ID.

### Step 3: Search & Dynamic Filters (Read & Filter)
1. In the search box, type `sarah` — table instantly filters to 1 row.
2. Click the `(x)` inside the input to clear.
3. Click the **"Active"** status pill at the top — table filters only active employees.
4. Select **"Engineering"** from the Department dropdown — notice the filter chips that appear below.
5. Click **"Clear All"** to reset all filters.

### Step 4: Editing an Employee by ID (Update)
1. Find Sarah Connor (or any employee) and click the **Pencil icon** (✏️).
2. Point out the modal header: `Updating record for Employee #ID` with the ID badge.
3. Change designation to `Lead Cloud Architect` and salary to `130000`.
4. Click **"Save Changes"**.
5. Show the updated row in the table and the success alert.

### Step 5: Deleting with Confirmation (Delete)
1. Click the **Trash icon** (🗑️) on the row.
2. Point out the confirmation dialog displaying the employee card and warning message.
3. Click **"Yes, Delete Record"**.
4. Show the deletion toast and observe the employee list and dashboard metrics updating dynamically.

### Step 6: Responsive Mobile Demo
1. Open Chrome DevTools (`F12`), toggle Device Toolbar (`Ctrl+Shift+M`) to iPhone or iPad.
2. Show that the desktop sidebar neatly transforms into a mobile drawer accessible via the hamburger button.

---

## ❓ Common Interview Questions & Answers

### Q1: Why did you use a custom hook (`useEmployees`) instead of Redux or Context API?
> **Answer**: *"For an application of this scope, a custom hook provides all the state encapsulation and separation of concerns needed without the boilerplate of Redux. It centralizes all Supabase API calls and state mutations in one testable place. If the application scales to have multi-tier permissions or deeply nested sibling components needing the same state without prop drilling, migrating to React Context or Zustand would be straightforward."*

### Q2: How did you handle environment variables in Vite?
> **Answer**: *"Vite requires client-exposed environment variables to be prefixed with `VITE_`. I stored the Supabase project URL and anon key in `.env` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. In `supabaseClient.js`, these are accessed via `import.meta.env` with sanitization (`.trim()`) and validation to ensure the client is properly configured before attempting network requests."*

### Q3: How is database security handled with Supabase?
> **Answer**: *"Even though the frontend uses the public anon key, PostgreSQL security is enforced at the database layer using **Row-Level Security (RLS)** policies defined in `supabase_schema.sql`. In a multi-tenant enterprise system, policies can be restricted based on authenticated JWT tokens (`auth.uid()`) so administrators can only modify records they own or have role permissions for."*

### Q4: How do you handle errors like duplicate emails or network failures?
> **Answer**: *"I implemented a `formatSupabaseError` helper that maps Postgres error codes (like `23505` for unique constraints) into user-friendly messages. When a duplicate email error occurs, the modal stays open and highlights the email field so the user doesn't lose entered data. Furthermore, optimistic state updates are avoided on deletions: local state is only modified after Supabase responds with HTTP success."*

---

## ⚙️ Quick Setup Commands

```powershell
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build
```

---
*Created for the Employee Management System Project.*
