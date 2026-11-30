# Karnataka Student Connect

A responsive, full-featured student guidance portal built for students in **Karnataka, India** (after Class 10, Class 12 / 2nd PUC, Polytechnic Diploma, and higher education).

## Features

- **Homepage & Sidebar Dashboard Navigation**: Clean navy, white, and emerald-green UI with mobile drawer and desktop sidebar.
- **Entrance Exam Guides** (clearly separated):
  - **KCET (UGCET)** via KEA (`cetonline.karnataka.gov.in/kea/`)
  - **COMEDK UGET** (`comedk.org`)
  - **Karnataka DCET** (Diploma lateral entry) & **PGCET** (M.Tech / MBA / MCA)
- **Karnataka Engineering College Explorer**: Filter by district, city, college name, branch, institution type (Government / Aided / Private), and admission route (KCET / COMEDK) without invented cutoffs or fees.
- **Scholarship Explorer**: Karnataka SSP schemes (Pre-Matric, Post-Matric SC/ST/OBC/Minority, Vidyasiri, Disability Welfare) and Central NSP / AICTE schemes (PM-USP CSSS, AICTE Pragati, AICTE Saksham) with multi-criteria filters and official verification badges.
- **Deterministic Rule-Based Eligibility Checker**: Evaluates entrance exams and scholarships into **Eligible**, **Potentially Eligible (More Info Needed)**, and **Not Eligible** with exact condition-by-condition transparency.
- **Student Profile, Dashboard & Document Checklist**: LocalStorage-backed persistence with a clean `StorageService` layer structured for future Firebase Auth + Firestore integration.
- **Demo Admin Portal**: Manage scholarships, colleges, exam schedule notes, announcements, and verification status locally (with clear production backend-auth warnings).

## Tech Stack

- React 18 + TypeScript
- Vite 6 + Tailwind CSS v4
- Lucide React Icons
- Vitest (unit tests for the eligibility engine)
- Browser `localStorage` (Firebase-ready service layer)

## Installation & Running Locally

1. Install **Node.js (LTS)** from [nodejs.org](https://nodejs.org/).
2. Open a terminal inside the project folder and install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Run the unit test suite for the eligibility engine:

```bash
npm test
```

5. Build for production:

```bash
npm run build
```

## Official Verification Sources

- KEA (KCET / DCET / PGCET): https://cetonline.karnataka.gov.in/kea/
- COMEDK UGET: https://www.comedk.org/
- Karnataka SSP Post-Matric: https://ssp.postmatric.karnataka.gov.in/
- National Scholarship Portal (NSP): https://scholarships.gov.in/
- myScheme (Govt of India): https://www.myscheme.gov.in/

> **Disclaimer:** Guidance and rule-based checks only. Passing a rule check does not guarantee admission or scholarship approval. Always verify current-year dates, limits, and circulars on official government portals.
