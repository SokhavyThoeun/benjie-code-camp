# Benjie Code Camp — Python Course Catalog

An interactive Next.js + Tailwind CSS Python course catalog inspired by Codecademy's catalog layout, featuring live filtering, search, quick-preview modals, dedicated syllabus pages, and automatic/manual multi-language support (**English**, **Khmer / ភាសាខ្មែរ**, **French / Français**).

## Features

- **Top Navigation Bar**: Live search (`/` shortcut), quick-type filters, and `EN` / `KM` / `FR` language switcher with browser-locale auto-detection.
- **Hero Header**: Breadcrumb navigation, catalog statistics, and interactive topic focus pills.
- **Live Filter Sidebar & Mobile Drawer**: Filter by Price (`Free` / `Pro`), Level (`Beginner` / `Intermediate` / `Advanced`), Type (`Course` / `Skill Path` / `Career Path` / `Guided Project`), and Duration (`< 5h` to `20+h`) with live facet counts and active filter chips.
- **Course Detail Modal & Syllabus Pages**: Quick-preview modal plus statically prerendered `/courses/[slug]` syllabus pages.
- **Multi-Language Support (`EN` / `KM` / `FR`)**: Full UI and 14-course catalog translation with localized search matching.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Create optimized production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
