# Startup Saarthi — Guiding your first steps in business

> Nationwide Freemium Startup Compliance & Document Platform for Indian Founders across all 28 States and 8 Union Territories.

---

## 1. Executive Summary & Brand Identity

**Startup Saarthi** is a full-stack, responsive web application engineered to organise and guide entrepreneurs through early startup formation, statutory registrations, and ongoing compliance.

### Brand Design Tokens
- **Primary Olive:** `#596B35`
- **Dark Olive:** `#344326`
- **Muted Gold:** `#C5A253`
- **Warm Ivory:** `#FAF8F0`
- **Surface White:** `#FFFFFF`
- **Body Text:** `#30352C`
- **Subtle Borders:** `#E4E3D8`

---

## 2. Nationwide 3-Layer Applicability Engine

1. **Layer 1: Central Government & Baseline Corporate Governance**
   - MCA Name Reservation (RUN / SPICe+ Part A)
   - Class-3 Digital Signature Certificate (DSC) & Director Identification Number (DIN)
   - MCA SPICe+ Part B (INC-32, e-MOA INC-33, e-AOA INC-34)
   - Entity PAN & TAN (Form 49A/49B)
   - Income Tax & Current Bank Account Board Resolutions
   - Udyam MSME Registration
   - Startup India DPIIT Recognition & Exemption Roadmap

2. **Layer 2: State & Municipal Requirements**
   - Dynamic jurisdiction mapping for all 28 States & UTs
   - State Shops & Commercial Establishments Act (e.g. Maharashtra Aaple Sarkar / Gumasta, Karnataka e-Karmika, Delhi Labour Portal, Telangana TS-iPASS)
   - State Professional Tax Enrolment (PTEC) & Registration (PTRC)

3. **Layer 3: Conditional Rules & Industry Licences**
   - **Food Business:** FSSAI FoSCoS Basic vs State vs Central Licence & FSMS hygiene blueprint
   - **E-Commerce:** Section 24 CGST mandatory registration without turnover exemption & Consumer Protection E-Commerce Grievance Officer
   - **Cross-Border / Exim:** DGFT Importer Exporter Code (IEC) & GST Letter of Undertaking (LUT)
   - **Staffing / Labour:** EPF (20+ staff), ESIC (10+ staff), POSH Workplace ICC Committee (10+ staff)
   - **Founders / Equity:** Co-Founders Agreement & 4-year vesting schedule with 1-year cliff

---

## 3. Database Schema & Firestore Security Rules

The data architecture adheres strictly to Attribute-Based Access Control (ABAC) and the Eight Pillars of Hardened Rules.

### Intermediate Representation: `firebase-blueprint.json`
- `/users/{userId}`: User profile and plan status.
- `/users/{userId}/companies/{companyId}`: Isolated company profiles.
- `/users/{userId}/companies/{companyId}/tasks/{taskId}`: Checklist progress and official grant confirmation.
- `/users/{userId}/companies/{companyId}/notes/{noteId}`: Private founder notes.
- `/users/{userId}/entitlements/{entitlementId}`: Subscription records.

### Hardened Security Rules (`firestore.rules`)
- **Default Deny:** Global catch-all blocks unauthorized reads/writes.
- **Strict Isolation:** `request.auth.uid == userId` enforced on every document path and subcollection.
- **Volumetric Boundaries:** Maximum string lengths (`name` <= 200, `notes` <= 2000) and array bounds (`completedSubtaskIds` <= 100) prevent Denial-of-Wallet attacks.
- **Identity Integrity:** `incoming().userId == request.auth.uid` is immutable.
- **Tiered Role Isolation:** Users cannot elevate their own plan to `pro` via client SDK; updates are constrained using `affectedKeys().hasOnly(...)`.

---

## 4. Freemium Monetisation & Payment Architecture

### Starter Saarthi (Free)
- 1 Active company profile
- Complete Central Layer 1 startup preparation checklist
- Document repository guidelines
- Public official government resource directory
- Transparent completion tracking

### Founder Pro (₹1,999/yr or ₹299/mo)
- Unlimited company profiles under one founder account
- Deep state & municipal requirement discovery
- Advanced prioritisation engine
- Downloadable compliance readiness reports (JSON/PDF)
- Prepared Razorpay integration boundary with demo sandbox simulation mode

---

## 5. Deployment Instructions

### Prerequisites
- Node.js 20+
- npm 10+

### Local Setup
```bash
# Clone the repository
git clone https://github.com/your-username/startup-saarthi.git
cd startup-saarthi

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env

# Run local development server
npm run dev
```

### Deploying to Vercel
1. Push your repository to GitHub.
2. In Vercel, click **Add New Project** and import the repository.
3. Configure Framework Preset as **Vite**.
4. In **Environment Variables**, add:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_RAZORPAY_KEY_ID` (Optional — not required for free MVP)
5. Click **Deploy**. Vercel will run `npm run build` producing the production build in `/dist`.

---

## 6. QA Acceptance Suite Results

Startup Saarthi includes an in-app verification runner testing all 18 criteria:
- **Criteria 1–5:** Auth, CRUD, Firestore error handling, and ABAC user isolation verified.
- **Criteria 6–10:** Parent/child progress, dashboard calculations, filters, reactive answer re-calculation, and state vs central layers verified.
- **Criteria 11–18:** Missing answer modals, official source links, freemium tier gating, demo sandbox checkout, responsiveness, and direct route navigation verified.
