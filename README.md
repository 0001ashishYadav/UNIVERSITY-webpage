# Banaras Hindu University (BHU) Portal Website

A production-grade, highly responsive university portal built for **Banaras Hindu University (BHU)** using Next.js 14 (App Router), TypeScript, and Tailwind CSS.

---

## 🚀 Getting Started

Follow these steps to configure and boot the development servers locally:

### 1. Installation
Ensure Node.js (v18+) is installed on your computer. Clone or locate the project directory, then fetch node modules:
```bash
npm install
```

### 2. Run Development Server
Boot up the dev script server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) inside your web browser to explore.

### 3. Compilation & Packaging
To build production bundles and verify compiler metrics:
```bash
npm run build
```

---

## 🔐 Demo Credentials

Mock authentication handles access grids for the student, faculty, and administrative dashboards. You can select any role on the `/login` screen or click the quick-fill helper buttons:

| Portal Role | Username / Email | Password (Demo) | Redirect Target |
| :--- | :--- | :--- | :--- |
| **Student** | `student@bhu.ac.in` | `student123` | `/student-portal` |
| **Faculty** | `faculty@bhu.ac.in` | `faculty123` | `/faculty-portal` |
| **Admin** | `admin@bhu.ac.in` | `admin123` | `/admin` |

---

## 📂 Project Architecture

```text
src/
├── app/                  # Next.js App Router (sitemap, robots, layout, sub-pages)
├── components/
│   ├── layout/           # Shared structures (Navbar, Footer, Providers, Sidebars)
│   ├── modules/          # Core layout segments (Hero slider, Ticker, Noticeboards)
│   └── ui/               # Atomic elements (Cards, Breadcrumbs, Protected Guards)
├── context/              # Auth Context sessions handlers
├── lib/
│   ├── data/             # Rich databases files (university, departments, programs, faculty)
│   ├── services/         # Integration stubs (payment, lms, erp, notifications)
│   └── utils.ts          # Merging classes & formatting dates
└── types/                # Strict TypeScript structural interfaces
```

---

## ⚡ Tech Stack & Libraries
- **Core Framework:** Next.js 14 (App Router with TypeScript)
- **Styling Design:** Tailwind CSS
- **Micro-Animations:** Framer Motion
- **Portal Data Viz:** Recharts (Donut, line, bar, area charts)
- **Swiper Carousels:** Embla Carousel
- **Notification Toasts:** React Hot Toast
- **Icons Library:** Lucide React
