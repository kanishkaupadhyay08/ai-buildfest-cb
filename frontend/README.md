# YojanaSetu AI — Regional Language Government Scheme Frontend

A responsive, citizen-centric React + TypeScript + Tailwind CSS frontend for discovering Indian government schemes, eligibility criteria, benefits, required documents, and application steps in **English**, **हिन्दी (Hindi)**, and **मराठी (Marathi)**.

## Features Implemented

- **Multilingual UI (English, Hindi, Marathi):** Rendered with `Noto Sans` and `Noto Sans Devanagari` for clean Devanagari script legibility.
- **Official Public-Service Design System:** Authority navy (`#0B2545`), warm off-white surfaces (`#F7F8FA`), subtle saffron/green accents, clean borders, and accessible contrast.
- **Landing Page & Scheme Directory:** Hero section, 3-step How It Works, What You Can Discover, Language Accessibility cards, Why This Platform, Explore Schemes categories, and About page with live backend status.
- **AI Assistant Interface:**
  - Language-synchronized example question chips (`en`, `hi`, `mr`).
  - Modular voice input via Web Speech API (`src/services/speechRecognition.ts`) supporting `en-IN`, `hi-IN`, and `mr-IN`, with editable recognized text and clear permission/browser-support error handling.
  - Structured Scheme Answer Cards (`src/components/SchemeAnswerCard.tsx`) displaying Scheme Name, Overview, Eligibility, Benefits, Required Documents, Application Process, Where to Apply, Official Source Links, and Last Updated date when provided by the backend.
  - Translated verification disclaimer and Helpful / Not Helpful feedback submission (`POST /api/v1/feedback`).
- **FastAPI Backend Integration (`src/services/apiClient.ts`):**
  - Connects to `GET /health`, `GET /api/v1/config`, `POST /api/v1/query`, and `POST /api/v1/feedback`.
  - Clearly distinguishes live AI output, backend placeholder mode (`is_mock: true`), and clearly labelled temporary UI demonstration mode when the backend is offline.
- **Mobile-First & PWA Support:** Touch-friendly controls, mobile drawer, `manifest.webmanifest`, and service worker (`public/sw.js`).

## Environment Variables

Copy `.env.example` to `.env`:

```env
VITE_API_BASE_URL=http://localhost:8000
VITE_API_V1_PREFIX=/api/v1
```

## Running Locally

```powershell
cd frontend
npm install
npm run dev
```

For production build:

```powershell
npm run build
npm run preview
```
