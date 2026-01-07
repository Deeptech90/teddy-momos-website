# 🚀 Setup Instructions

## Prerequisites Installation

### 1. Install Node.js (Required)

**Download Node.js 20 LTS:**
- Visit: https://nodejs.org/
- Download the "LTS" version (20.x)
- Run the installer
- Check "Automatically install necessary tools" during installation
- Restart your terminal after installation

**Verify installation:**
```bash
node --version  # Should show v20.x.x
npm --version   # Should show 10.x.x
```

### 2. Install PostgreSQL (Required for backend)

**Option A: Local Installation**
- Download from: https://www.postgresql.org/download/windows/
- Install with default settings
- Remember your postgres password

**Option B: Use Cloud Database (Easier)**
- Sign up for free at: https://www.render.com or https://supabase.com
- Create a PostgreSQL database
- Copy the connection URL

### 3. Install Git (Already Done ✅)

You already have Git initialized!

---

## Quick Start After Installing Node.js

Once you've installed Node.js, run these commands:

```bash
# Navigate to project directory
cd "c:/Users/jhade/OneDrive/Attachments/Teddy Momos"

# Initialize frontend (Next.js)
npx create-next-app@latest frontend --typescript --tailwind --app --no-src-dir --import-alias "@/*"

# Initialize backend
mkdir backend
cd backend
npm init -y
npm install express prisma @prisma/client bcryptjs jsonwebtoken zod cors helmet express-rate-limit multer sharp
npm install -D typescript @types/node @types/express @types/bcryptjs @types/jsonwebtoken @types/multer ts-node nodemon

# Go back to root
cd ..
```

---

## GitHub Repository Setup

### 1. Create GitHub Repository

**Option A: Via GitHub Website**
1. Go to: https://github.com/new
2. Repository name: `teddy-momos-website`
3. Keep it Private (or Public if you prefer)
4. **DO NOT** initialize with README (we already have one)
5. Click "Create repository"

**Option B: Via GitHub CLI (if installed)**
```bash
gh repo create teddy-momos-website --private --source=. --remote=origin
```

### 2. Connect Local Repository to GitHub

After creating the repo on GitHub, you'll see a URL like:
`https://github.com/YOUR-USERNAME/teddy-momos-website.git`

Run these commands (replace YOUR-USERNAME with your actual GitHub username):

```bash
cd "c:/Users/jhade/OneDrive/Attachments/Teddy Momos"
git remote add origin https://github.com/YOUR-USERNAME/teddy-momos-website.git
git add .
git commit -m "Initial commit: Project structure"
git branch -M main
git push -u origin main
```

---

## What I Need From You

Please provide:

1. **Your GitHub username** - so I can give you the exact commands
2. **Your email for Git commits** - (e.g., `your.email@example.com`)

Then I'll:
- Create the complete project structure
- Set up frontend with Next.js
- Set up backend with Express + TypeScript
- Configure database with Prisma
- Add all components and features
- Prepare for Vercel (frontend) + Render (backend) deployment

---

## Deployment Strategy (Free Tier)

### Frontend → Vercel
- Free hosting for Next.js
- Automatic deployments from GitHub
- SSL certificate included
- Global CDN

### Backend → Render
- Free tier: 750 hours/month
- PostgreSQL database included (free tier: 90 days, then $7/month)
- Automatic deployments from GitHub
- SSL certificate included

### Alternative: Railway
- $5/month free credit
- Includes database
- Simpler than Render

---

## Next Steps

1. Install Node.js from the link above
2. Restart your terminal
3. Provide your GitHub username & email
4. I'll create the complete application structure
5. You'll push to GitHub
6. We'll deploy to Vercel + Render

**Estimated time after Node.js is installed: 2-3 hours for me to build the complete application**
