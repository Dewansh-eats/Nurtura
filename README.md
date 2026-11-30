# 🌿 NURTURA 3.0 — AI-Powered Newborn & Infant Healthcare Platform

> **Tagline:** A Smarter Way to Care for Your Little One.  
> **Architecture:** Modern React 18, TypeScript, Vite, Tailwind CSS, Recharts, and Framer Motion.  
> **Role:** Complete Healthcare SaaS Frontend Architecture.

---

## 🌟 What is Nurtura 3.0?

Nurtura 3.0 is a specialized pediatric care platform designed to bridge the gap between newborn home routines and clinical pediatric consultations. 

It provides four full, interconnected experiences:
1. **Public Website:** Hero presentation, interactive feature catalog, WHO growth education, parent & pediatrician benefits, and FAQ knowledge base.
2. **Parent & Guardian Portal:** Daily routine tracking (feeding, sleep, diapers, growth), WHO-aligned percentile curves, medication reminders, milestone logging, and appointment booking.
3. **Pediatrician / Clinical Portal:** Structured SOAP note editor (Subjective, Objective, Assessment, Plan), prescription builder, longitudinal growth trends, patient roster, and verification status.
4. **Administrator Console:** Doctor verification review, platform audit trails, user account governance, and platform telemetry.
5. **Nurtura AI Companion:** Conversational assistant for milestone explanation, growth percentiles interpretation, and pediatrician appointment preparation.

---

## 🚀 Beginner Quick-Start Guide

### Step 1: Install Node.js
If you do not have Node.js installed on your computer:
1. Go to [https://nodejs.org/](https://nodejs.org/)
2. Download and install the **LTS (Long Term Support)** version.
3. Verify the installation in your terminal:
   ```bash
   node -v
   npm -v
   ```

### Step 2: Open the Project
Open your terminal (PowerShell, Command Prompt, or Terminal in VS Code) and navigate to the project directory:
```bash
cd "c:\Users\Intel\Desktop\Nurtura-Frontend"
```

### Step 3: Install Dependencies
Install all the required frontend libraries with:
```bash
npm install
```

### Step 4: Run the Development Server
Start the local development server:
```bash
npm run dev
```

### Step 5: View the Application in Your Browser
Open your web browser and go to:
```
http://localhost:5173
```

---

## 🛠️ Testing & Navigating Portals

At the top of the application, you will find the **Dev Demo Control Bar**:
- **Parent Portal:** Click **"Parent"** to jump into Sarah Jenkins' view (Baby: Aarav Sharma).
- **Doctor Portal:** Click **"Doctor"** to view Dr. Ananya Sharma's clinical workspace.
- **Admin Console:** Click **"Admin"** to manage doctor verifications and audit logs.
- **Language Switch:** Toggle between English (`EN`) and Hindi (`HI`).
- **Theme Switch:** Toggle between Warm Light and Dark Forest mode.

---

## 📦 Building for Production

To create an optimized, production-ready static build:
```bash
npm run build
```
This checks all TypeScript types and generates the minified production assets into the `dist/` directory.

To preview the built production app locally:
```bash
npm run preview
```

---

## 🤝 Backend Integration for Your Teammate

This frontend is completely prepared for integration with an Express / Node.js and MongoDB backend.
- Read **[API_INTEGRATION.md](./API_INTEGRATION.md)** for endpoints, request/response formats, and token handling.
- Review **[FRONTEND_FEATURES.md](./FRONTEND_FEATURES.md)** for the complete catalog of implemented screens and features.
- Set the backend URL in `.env`:
  ```env
  VITE_API_BASE_URL=http://localhost:5000/api
  ```

---

## 🎨 Color Palette & Typography

- **Primary Sage Green:** `#2E5B53`
- **Dark Forest Green:** `#244940`
- **Soft Sage:** `#E5EFE9`
- **Warm Cream:** `#FAF8F2`
- **Soft Peach:** `#F8E9DF`
- **Muted Lavender:** `#EEEAF5`
- **Soft Yellow:** `#F7F0D9`
- **Headings Font:** `Quicksand`
- **Clinical & Body Font:** `Inter`
