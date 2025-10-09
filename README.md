# KyCrypt AI — Frontend

A Next.js (v14) frontend for KyCrypt AI: a KYC / identity verification dashboard that integrates with Firebase for authentication and Firestore for data storage. This repository contains the UI, auth flows, admin/institution panels, and supporting components used by the product.

Repository: https://github.com/samyakraka/kycryptai

Hackathon: This project was built during Hackathon Incuverse 1.0 conducted by KJ Somaiya VidyaVihar, Mumbai. The hackathon involved both pitching and coding.

## Quick overview

- Framework: Next.js 14 (app directory)
- Language: TypeScript + React 18
- Styling: Tailwind CSS (v4) and custom CSS in `styles/globals.css`
- State & forms: react-hook-form, zod validations
- Firebase: Authentication + Firestore + Storage

This README focuses on developer setup, environment configuration, the project layout, and common commands.

## What is KyCrypt AI?

KyCrypt AI is a KYC (Know Your Customer) and identity verification frontend that provides secure, auditable onboarding and verification workflows for businesses that need to verify users and institutions. The UI is built to power both consumer-facing signups and institution/admin portals that manage verifications, audits, and compliance reporting.

The frontend connects to Firebase for authentication and Firestore for storing user, institution, and verification metadata. It is designed to be integrated with backend services (for document processing, OCR, fraud scoring) or operated with serverless logic and third-party verification providers.

## Core services provided by this frontend

- User onboarding and identity capture (forms, phone/email signup)
- Document upload UI for ID verification (front/back images, selfie capture)
- Role-based dashboards (end user, institution, admin)
- Audit and activity logs UI for compliance and debugging
- Notifications and feedback flows (success/failure states, toasts)
- Admin panels for manual review, company verification, and fraud alerts

## Who is this for?

- Financial institutions (neobanks, lenders) needing KYC flows
- Marketplaces and platforms that must verify sellers and buyers
- Crypto platforms and exchanges that require identity verification
- Internal compliance teams who need audit trails and manual review tools

## Key product benefits

- Faster onboarding with pre-built UI flows for common verification paths
- Centralized admin tooling for review, appeals, and fraud detection
- Extensible integration points for OCR, 3rd-party verification, and reporting
- Role-based protections to keep sensitive admin operations secure

## How the verification flow works (high level)

1. End user visits signup page and provides basic identity fields (email/phone, name).
2. User uploads required documents (ID, selfie) through the document UI.
3. Client-side validations are performed and files are uploaded to Firebase Storage.
4. Verification metadata is saved in Firestore (references to storage files).
5. Backend or serverless functions (not included in this repo) trigger document verification (OCR, liveness, fraud scoring).
6. Admin or automated process updates Firestore with verification result — the UI reflects status changes in real-time.

## Example user flows

- Fast signup: Email/password signup -> upload ID -> instant basic checks -> result page
- Institution onboarding: Institution signup -> admin approval -> API keys generation -> institution dashboard
- Manual review: Admin receives fraud alert -> open company/user profile -> add notes and update verification status

## Admin & institution capabilities

- View lists of pending verifications and filter by risk or date
- Inspect uploaded documents and user-submitted metadata
- Trigger manual verification decisions and add audit notes
- Manage institutions, API keys, and billing-related data in the institution dashboard

## Integrations & extensibility

This frontend is intended to plug into a verification ecosystem. Common integration points:

- Document verification engines (OCR / liveness / biometric checks)
- Fraud scoring services and risk engines
- Email/SMS providers for OTP and notifications
- Analytics (e.g., Vercel/Segment) and observability tools

## Security & compliance

- Authentication is handled by Firebase Auth (best-practice storage of credentials).
- Sensitive documents are intended to be stored in Firebase Storage with limited read/write rules; `firestore.rules` enforces access controls on Firestore.
- Use HTTPS for all deployments and configure CSP headers in your hosting layer.
- For production, rotate and store keys in CI/CD secrets or a secrets manager instead of `.env.local`.

## Roadmap (suggested next steps)

- Add phone OTP verification and SMS throttling
- Implement serverless document-processing pipeline (OCR + liveness checks)
- Add role-based audit export (CSV / PDF) for compliance reporting
- Add integration tests for auth flows and protected routes

## Getting started (developer)

1. Clone the repo and change into the frontend folder:

   git clone https://github.com/samyakraka/kycryptai.git
   cd Frontend

2. Install dependencies (pnpm is recommended because this repo has a `pnpm-lock.yaml`). npm/yarn also work:

   # using pnpm

   pnpm install

   # or npm

   npm install

3. Create environment variables. See `FIREBASE_README.md` for Firebase setup. Create a `.env.local` file at the project root containing the Firebase keys (do NOT commit your secrets). Required variables:

   NEXT_PUBLIC_FIREBASE_API_KEY=
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
   NEXT_PUBLIC_FIREBASE_APP_ID=
   NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=

4. Run the dev server:

   pnpm dev

5. Build for production / run production server:

   pnpm build
   pnpm start

## Available scripts

Scripts are defined in `package.json`:

- `dev` — start Next.js in development (next dev)
- `build` — production build (next build)
- `start` — run built app (next start)
- `lint` — run Next.js linting (next lint)

Use the corresponding package manager command (pnpm, npm, yarn).

## Environment & Firebase

This project relies on Firebase. There is a `FIREBASE_README.md` included in the repo explaining how to create a Firebase project, enable authentication, create Firestore, and add security rules (copy from `firestore.rules`).

Important notes:

- Never commit `.env.local` with production keys to source control. Use secrets management in CI.
- For local development a Firebase project with enabled Email/Password provider is enough. Phone OTP is planned as a future enhancement.

Files of interest:

- `lib/firebase.ts` — Firebase config and initialization
- `lib/auth.ts` — Authentication helper functions (signup, signin, signout)
- `hooks/use-auth.tsx` — React hook that exposes auth state and user data
- `firestore.rules` — Security rules to apply in Firebase Console
- `FIREBASE_README.md` — Firebase-specific setup and notes

## Project structure (high level)

Top-level directories and purpose:

- `app/` — Next.js app routes and pages (app-router). Contains feature folders such as `admin`, `user`, `institution`, `login`, `signup`, `docs`, etc.
- `components/` — Reusable React components and UI primitives (auth forms, admin panels, layout, navbar, protected route wrapper, etc.)
- `hooks/` — Custom React hooks (auth, mobile detection, toast, etc.)
- `lib/` — Business logic helpers and Firebase wrappers
- `public/` — Static assets (images and placeholders)
- `styles/` — Tailwind / global CSS

Important component examples:

- `components/protected-route.tsx` — wrapper that enforces authentication and role-based access
- `components/auth/login-form.tsx` and `components/auth/signup-form.tsx` — auth forms and validation
- `components/admin/*` — admin dashboards and tables

## Authentication & roles

The app supports multiple user types (end-user, institution, admin). Role checks and redirects are implemented in `hooks/use-auth.tsx` and `components/protected-route.tsx`.

## Testing & linting

This repo includes a `lint` script. Add tests or expand CI as needed. There are currently no unit tests committed in the repository root.

## Development notes and conventions

- Prefer `pnpm` to keep lockfile consistency.
- App uses the Next.js app directory with server and client components. Check `app/layout.tsx` and per-route `page.tsx` files for usage patterns.
- Keep Firebase helper logic in `lib/` and avoid direct Firebase calls in components — use hooks to keep components small and testable.

## Troubleshooting

- If Firebase features don't work locally, verify `.env.local` values and that the Firebase project has Authentication + Firestore enabled.
- If you see runtime errors related to Next.js versions, ensure you have Node.js version compatible with Next.js 14 and TypeScript 5.

## Contribution

1. Create a topic branch from `master`.
2. Make changes, run the app locally and test flows you modified.
3. Commit and open a PR with a short description of changes and any manual test steps.

If you plan to change the Firebase schema or security rules, open a design discussion first.

## Useful references

- `FIREBASE_README.md` — firebase integration notes
- `firestore.rules` — Firestore security rules
- `components/` and `lib/` — where to add new features

## License

Specify your project's license here (e.g. MIT) or add a `LICENSE` file.

---

If you'd like, I can also:

- Add a short `CONTRIBUTING.md` that describes branching, commit message style, and PR checklist.
- Add a minimal GitHub Actions CI workflow that installs dependencies and runs the lint script.
- Add basic unit-test scaffolding (Vitest/Jest) and a couple of smoke tests for critical hooks/components.
- Add README badges (build, lint) and a short changelog template.

If you want any of the above, tell me which and I will create the files and tests for you.
