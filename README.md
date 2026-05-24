# شركة قلعة العرب التجارية (Arab Fortress Trading Company)

### 🏆 Premium Lexus Spare Parts & Cooling Systems E-commerce Demo Website

A state-of-the-art, high-fidelity, and fully responsive bilingual **Single Page Application (SPA)** designed for **Arab Fortress Trading Company** (Riyadh, Saudi Arabia). This demo showcases their premium automotive parts catalog, specializing in **Lexus components** and **extreme-efficiency cooling grids** (Radiators & Condensers) with integrated warranty protections, a dynamic cart, and simulated checkout pipelines.

---

## 🎨 Premium Riyadh Luxury Design System

*   **Primary (Deep Obsidian Night)**: `#090D1F` / `#020617` — Reflects prestige, luxury vehicle chassis, and clean workshops.
*   **Accent (Brushed Lexus Gold)**: `#D97706` / `#FBBF24` — Represents elite standards, gold-certified warranty guarantees, and high-end automotive trust.
*   **Secondary (Platinum / Steel)**: `#E2E8F0` / `#94A3B8` — Symbolizes precision engineered radiators, cooling systems, and metal alloys.
*   **Surface (Glassmorphism)**: Semi-transparent panels with thin glowing border frames, dynamic radial gradients, and backdrop blur filters.
*   **Typography**:
    *   **Arabic**: `Cairo` & `Tajawal` for elegant, highly readable Arab lettering.
    *   **English**: `Outfit` & `Inter` for sporty, high-performance luxury automotive text grids.

---

## ✨ Features & Architecture

1.  **Zero-Reload SPA Navigation**: A robust client-side vanilla router enabling smooth fade-in page transitions.
2.  **Instant Bilingual Toggle (AR / EN)**: A top-bar switch instantly flips the entire site between **Arabic (RTL)** and **English (LTR)**, adjusting alignment, text translations, and specific typography in under 5ms.
3.  **Dynamic Automotive SVG Art**: Includes code-based vector illustrations for mechanical items (Radiators, Condensers, Triple LEDs, Bumpers, V8 Blocks, and Gearboxes) to ensure absolute visual quality with zero layout shifts or broken asset links.
4.  **Lexus Search & Filters**:
    *   **Model Pills**: Instantly narrow results by Lexus models (`ES, GS, IS, LS, RX, NX, LX, GX, UX, RC`).
    *   **Part Type Sidebar**: Group search queries into `Radiators`, `Condensers`, `Body Parts`, or `Used Parts`.
    *   **Auto-Suggestions**: Live keyword parsing inside the header.
5.  **Simulated Cart & Multi-Step Checkout**:
    *   **Slide-In Cart Drawer**: Floating right/left drawer tracking active quantities, values, and sub-sums.
    *   **Checkout Pipeline**: A sleek multi-step overlay (1. Shipping details -> 2. Payment methods mock -> 3. Dynamic printable invoice receipt).
6.  **Direct WhatsApp Sales Sourcing**: Automatically compiles user contact queries or checkout receipts into pre-filled, highly detailed WhatsApp messages linking to the official Riyadh hotline (`+966 50 343 5296`).

---

## 📂 Project Structure

```
قلعة العرب التجارية/
├── index.html        # App shell, bilingual views layout, and SEO markup
├── style.css         # CSS variables, premium visual grids, and animations
├── app.js            # Mock Database, I18N translation core, and SPA states
├── vercel.json       # Vercel single page app routing configuration
└── README.md         # Deployment guides and project overview
```

---

## 🚀 Step-by-Step GitHub & Vercel Deployment

This project has been pre-configured for instant static hosting out of the box.

### 1. Uploading to GitHub

Open your terminal or PowerShell inside the project directory and execute the following commands:

```bash
# 1. Add all project files
git add .

# 2. Commit the changes
git commit -m "feat: initial commit of premium Arab Fortress e-commerce website"

# 3. Create your GitHub Repository online and link it locally
# Replace the URL below with your actual GitHub repository URL:
git remote add origin https://github.com/YOUR_USERNAME/arab-fortress-demo.git

# 4. Set branch name and push code to your repository
git branch -M main
git push -u origin main
```

---

### 2. Deploying to Vercel (Free & Instant Hosting)

Vercel detects static HTML/CSS/JS automatically and offers continuous deployment via Git.

#### Method A: Vercel Dashboard (Recommended)
1.  Go to [Vercel](https://vercel.com/) and log in (or create a free account).
2.  Click **Add New...** -> **Project**.
3.  Import the repository `arab-fortress-demo` that you just pushed to GitHub.
4.  Vercel will auto-detect the root directory. Click **Deploy**.
5.  Within **10 seconds**, your luxury website is online with a secure `https://...` link!

#### Method B: Vercel CLI
If you have Vercel CLI installed on your machine:
```bash
# Deploy instantly from your local workspace
vercel
```

*Note: The included `vercel.json` file guarantees that if a user directly reloads or navigates to sub-routes (e.g. `/shop` or `/services`), Vercel will route it to `index.html` where our Javascript SPA engine will display the correct page flawlessly.*

---

## 🔧 Local Development & Customization

To run and test the website locally:
1.  Double-click `index.html` to open it directly in any browser.
2.  Alternatively, run `npm install -g serve` and spin it up using `serve .` for local network previews.
