# 📊 Dynamic Data Table Manager

A comprehensive, production-ready data table manager built with Next.js, Redux Toolkit, and Material UI (MUI). This project demonstrates a robust frontend architecture for managing complex state, handling dynamic UI, and implementing real-world features like import/export, search, and inline editing.

## 📸 Screenshots

A preview of the application's light and dark modes, and the "Manage Columns" feature.

| Light Mode | Dark Mode | Manage Columns |
| :---: | :---: | :---: |
| ![Light Mode Preview](./screenshots/light_mode.png) | ![Dark Mode Preview](./screenshots/dark_mode.png) | ![Column Edits Preview](./screenshots/columns_edits.png) |

---
---

## ✨ Core Features

* **Dynamic Table View:**
    * Global, client-side search across all fields.
    * Column-based sorting (ASC/DESC) on headers.
    * Client-side pagination.
* **Dynamic Column Management:**
    * A "Manage Columns" modal to show/hide existing columns.
    * Ability to add new columns (e.g., 'Department', 'Location') dynamically.
    * Column visibility and order preferences are **persisted** in `localStorage` using Redux Persist.
* **Import / Export:**
    * **Import CSV:** Upload a `.csv` file, which is parsed with PapaParse. Handles errors for invalid formats.
    * **Export CSV:** Export the *current view* (respecting filters and visible columns) to a `.csv` file.
* **Bonus Features:**
    * **Row Actions:** Delete rows with a confirmation dialog.
    * **Inline Editing:** Stubs in place to support full inline row editing.
    * **Theme Toggle:** Seamless Light/Dark mode switching using MUI's theming capabilities, with the preference saved to `localStorage`.

---

## 🛠️ Tech Stack

* **Framework:** Next.js 14 (App Router)
* **Language:** TypeScript
* **State Management:** Redux Toolkit (with Redux Persist for `localStorage`)
* **UI Library:** Material UI (MUI) v5
* **Forms:** React Hook Form (for column management)
* **CSV Handling:** PapaParse & FileSaver.js
* **Version Control:** Git

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

* Node.js (v18.17 or later)
* `npm` (or `yarn`)

### 1. Clone the Repository

```bash
git clone [https://github.com/adabismail/dynamic_table.git](https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git)
cd dynamic-data-table