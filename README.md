# BlueCross Veterinary Hospital Management System

A full-stack **MERN** web application for managing day-to-day operations across all 8 departments of a veterinary hospital — from pet profiles, appointments, and check-ins to diagnostics labs, pharmacy dispensary, warehouse inventory, clinical prescriptions, staff rosters, and billing receipts.

---

## Key Features

- **Midnight Blue Dark & Sky Blue Light Themes** — Instant Dark/Light theme toggle in the top command bar (and login screen) persisted in `localStorage`, paired with a subtle animated ambient aurora, grid, and particle backdrop.
- **Single Unified Admin Sign-In** — Sign in once at `/login` (`admin` / `admin123`) to unlock all 8 departments seamlessly without logging in separately per module.
- **Zero-Scroll Full-Viewport Workspace** — Every screen (Dashboard, Login, all 20 data tables, multi-column forms, card grids, and all 5 reports) is locked cleanly within `100vh × 100vw` with no scrollbars.
- **Fast SPA Performance & UX** — Route-based `React.lazy` + `Suspense` code splitting, instant client-side `<Link>` navigation with in-memory state updates (no full-page reloads), centralized `src/api/client.js` Axios client (`REACT_APP_API_URL`), single `GET /stats` aggregation endpoint with automatic live refresh on mutations, and sleek dark/light Toast notifications & Confirm modal dialogs.
- **Automatic Full-Page Pagination** — Tables and card grids automatically calculate how many rows fit the current browser height (`Auto (N)` mode, live-updating on window resize) so data fills the workspace cleanly with zero empty voids and zero overflow.
- **Unified Department Sidebars & Quick Hub** — Every module shares a consistent docked sidebar with properly grouped links, exact active-route highlighting, and a 2×4 **Switch Department** quick-jump grid, paired with a slim top command bar and single-row bottom Quick Hub.
- **100% Vector SVG Branding** — Custom vector `BlueCrossLogo`, `BillingBannerSvg`, and SVG browser favicon (`public/logo.svg`) with zero raster logo PNGs.
- **Printable Reports & Receipts** — Paginated on screen for zero-scroll browsing while printing the complete filtered dataset via `@media print` / `react-to-print`.
- **Zero-Config Local MongoDB + Sample Dataset** — Automatically boots a persistent embedded MongoDB 5.0 instance stored in `Backend/.mongodb-data` when `MONGODB_URL` is not set (or connects to your own MongoDB Atlas / local server via `.env`), and seeds **20 linked sample records** across all 13 collections on first startup.

---

## Hospital Modules

| Department | Capabilities | Main Routes |
| --- | --- | --- |
| **Control Dashboard** | Live KPI counts & 4×2 department launcher | `/` |
| **Appointment Management** | Book visits, daily queue, check-ins, vaccinations & vaccination report | `/all`, `/add`, `/dailyAppointments`, `/checkedInAppointments`, `/Vaccinations`, `/AppointmentReport` |
| **Staff Management** | Doctor & nurse rosters, profiles, salaries & credentials | `/DoctorView`, `/AddDocter`, `/NurseView`, `/AddNurse` |
| **Laboratory Management** | Diagnostic labs, test reservations & printable lab report | `/Reservation`, `/CreateReservation`, `/labs`, `/Createlab`, `/LabReport` |
| **Pharmacy Management** | Dispensary stock, stock restock requests, doctor Rx review & monthly report | `/medicineDetails`, `/addMedicine`, `/buyer/addRequest`, `/View_Request`, `/prescription`, `/PharmacyReport` |
| **Inventory Management** | Central medicine stock, buyer request approvals/rejections & annual report | `/viewMed`, `/AddMed`, `/BuyerReq`, `/MedReport` |
| **Pet Management** | Pet & owner profiles, vaccination dates, profile printing & owner inquiries | `/viewPets`, `/Newform/`, `/ViewProfile/:id`, `/ViewInquiries` |
| **Prescription Management** | Patient appointment queue, create/edit/print clinical prescriptions & Rx report | `/DocViewAppoinment`, `/AllPrescription/:petid`, `/Newprescription/:id`, `/PrescriptionReport0` |
| **Payment Management** | Consultation billing form, full payment history, daily filter & receipts | `/add-payment`, `/display-payment`, `/daily-payment`, `/update-payment` |

---

## Tech Stack

- **Frontend:** React 18, React Router v6, Material UI Icons (`@mui/icons-material`), Axios, `react-to-print`, Bootstrap 5 grid utilities, Custom CSS Design System (Dark & Light modes)
- **Backend:** Node.js, Express.js, Mongoose, JSON Web Tokens (`jsonwebtoken`), CORS, `dotenv`
- **Database:** Embedded persistent MongoDB (`mongodb-memory-server-core` v5.0.28) out of the box, or external MongoDB / MongoDB Atlas via `MONGODB_URL`

---

## Quick Start (Localhost)

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ / v26 tested)

### 1. Install Dependencies

```bash
# Backend
cd Backend
npm install

# Frontend (in a separate terminal)
cd frontend
npm install
```

> **Windows PowerShell note:** If PowerShell execution policy blocks `npm.ps1`, run `npm.cmd install` and `npm.cmd start` instead.

### 2. Start Backend Server (Port `8000`)

```bash
cd Backend
npm start
```

- Runs on **`http://localhost:8000`** (health check: `http://localhost:8000/health`).
- If `Backend/.env` does not define `MONGODB_URL`, the server automatically starts a persistent local MongoDB stored in `Backend/.mongodb-data` and seeds the default admin account plus 20 sample records for every collection.
- To connect to MongoDB Atlas or an external MongoDB instance instead, set `MONGODB_URL=<your-connection-string>` in `Backend/.env`.

### 3. Start Frontend Dev Server (Port `3000`)

```bash
cd frontend
npm start
```

- Opens at **`http://localhost:3000`**.

### Default Admin Login

| Field | Value |
| --- | --- |
| **URL** | `http://localhost:3000/login` |
| **Username** | `admin` |
| **Password** | `admin123` |

---

## Project Structure

```text
Veterinary_System_Webapp/
├── Backend/
│   ├── server.js            # Express app, embedded/external MongoDB boot, & route mounting
│   ├── seed.js              # Auto-seeder (default admin + 20 records × 13 collections)
│   ├── models/              # Mongoose schemas for all 14 collections
│   ├── routes/              # REST API routers (appointments, labs, pharmacy, inventory, pets, staff, rx, payments, admin)
│   └── nodemon.json         # Ignores .mongodb-data during dev restarts
└── frontend/
    ├── public/
    │   ├── index.html
    │   ├── manifest.json
    │   └── logo.svg         # Vector SVG favicon & app icon
    └── src/
        ├── App.js           # Lazy-loaded route code splitting, UiFeedbackHost & ProtectedRoute
        ├── api/client.js    # Centralized Axios client (REACT_APP_API_URL, JWT header, live stats sync)
        ├── utils/           # auth.js (unified admin session) & theme.js (dark/light persistence)
        └── components/
            ├── DashBoard.js
            ├── common/      # WorkspaceShell, DepartmentSidebar, PortalLogin, ProtectedRoute, TablePagination, ThemeToggle, UiFeedback, BrandSvg
            ├── styles/      # theme.css, workspace.css, navBar.css, light-theme.css & module stylesheets
            ├── appointment_management/
            ├── lab_management/
            ├── pharamarcy_management/
            ├── inventory_management/
            ├── pet_management/
            ├── prescription_management/
            ├── staff_management/
            └── payment_management/
```

---

## Backend API Endpoints

| Prefix | Resource |
| --- | --- |
| `GET /health` | Server & database connectivity check |
| `GET /stats` | Fast single-call `countDocuments()` aggregation for all clinic metrics |
| `/admin/admin/*` | Unified admin login & account management |
| `/appointment/*` | Scheduled appointments CRUD |
| `/chekedInAppointment/*` | Checked-in daily queue CRUD |
| `/doctors/doctor/*` | Veterinary doctors CRUD & doctor login |
| `/nurses/nurse/*` | Nursing staff CRUD |
| `/lab/*` | Diagnostic laboratories CRUD |
| `/reservation/*` | Lab test reservations CRUD |
| `/medicine/medicineIn/*` | Central inventory stock CRUD |
| `/pharamarcy/medicine/*` | Pharmacy dispensary stock CRUD |
| `/requests/request/*` | Pharmacy-to-inventory restock requests CRUD |
| `/profile/profiles/*` | Pet & owner profiles CRUD |
| `/inquiry/inquiries/*` | Pet owner inquiries CRUD |
| `/prescriptions/prescription/*` | Clinical prescriptions CRUD |
| `/payment/*` | Consultation billing & payment CRUD |

---

## Project Team

**Course / Batch:** SLIIT — WD — Batch 02 — Malabe

- **Group Leader:** IT21056970 — Wickramasinghe W.A.I.A
- **Member 2:** IT21066016 — Rajapakse V.O.V
- **Member 3:** IT21064418 — Kariyawasam S.B
- **Member 4:** IT21066184 — De Zoysa W.L.V
- **Member 5:** IT21059254 — Dilshan P.G.A
- **Member 6:** IT21064104 — Rangana R.A.P.Y
- **Member 7:** IT21066252 — Rathnayake R.T.P
- **Member 8:** IT21060908 — Karunarathna M.P.M.K
