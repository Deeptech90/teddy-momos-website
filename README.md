# 🚀 Quick Start Guide

Get your Teddy Momos website running in 15 minutes!

## Prerequisites

✅ **Node.js 20+** installed ([Download here](https://nodejs.org/))  
✅ **Git** installed (you already have this!)  
✅ **GitHub account**  

---

## Option 1: Local Development (Recommended First)

### Step 1: Install Dependencies

```bash
cd "c:/Users/jhade/OneDrive/Attachments/Teddy Momos/frontend"
npm install
```

This will take 2-3 minutes.

### Step 2: Setup Database (Choose One)

**A) Use Supabase (Free, Easy)**

1. Go to [supabase.com](https://supabase.com)
2. Create account → New Project
3. Copy database connection string
4. Create `.env` file:
   ```bash
   cd frontend
   copy .env.example .env
   ```
5. Edit `.env` and paste your database URL

**B) Use Local PostgreSQL**

```bash
# If you have PostgreSQL installed
DATABASE_URL="postgresql://postgres:password@localhost:5432/teddy_momos"
```

### Step 3: Initialize Database

```bash
cd frontend
npx prisma generate
npx prisma db push
npx prisma db seed
```

You'll see: "✅ Database seeded successfully!"

### Step 4: Run Development Server

```bash
npm run dev
```

Open your browser: **http://localhost:3000**

🎉 **Website is running!**

### Step 5: Login to Admin

Visit: **http://localhost:3000/admin/login**

- Email: `admin@teddymomos.com`
- Password: `admin123`

---

## Option 2: Deploy to Production (FREE)

**See full guide**: [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)

**Quick Summary**:
1. Push code to GitHub
2. Connect to Vercel (free)
3. Setup Supabase database (free)
4. Add environment variables
5. Deploy! ✅

**Total time**: 15-20 minutes  
**Total cost**: $0/month

---

## What You Get

### Public Website
✅ Responsive homepage  
✅ Menu with categories (half/full pricing)  
✅ Photo gallery with lightbox  
✅ Customer reviews  
✅ Contact form  
✅ Table reservation form  
✅ Google Maps  
✅ Click-to-call & WhatsApp buttons  
✅ SEO optimized  

### Admin Panel
✅ Secure login  
✅ Dashboard with stats  
✅ Menu manager (add/edit/delete items)  
✅ Gallery manager  
✅ Reservation manager  
✅ Message inbox  
✅ Review moderation  

---

## Next Steps

1. **Upload Your Assets**:
   - Replace `/frontend/public/images/logo.png` with your logo
   - Add menu item photos
   - Upload gallery images

2. **Update Restaurant Info**:
   - Edit address, phone in `frontend/prisma/seed.ts`
   - Or update via admin panel (Content section)

3. **Customize Branding**:
   - Colors: `frontend/tailwind.config.ts`
   - Content: Admin panel

4. **Deploy**: Follow [deployment guide](./docs/DEPLOYMENT.md)

---

## Project Structure

```
teddy-momos-website/
├── frontend/
│   ├── app/                  # Next.js pages
│   │   ├── page.tsx          # Homepage
│   │   ├── admin/            # Admin panel
│   │   └── api/              # API routes
│   ├── components/           # React components
│   ├── lib/                  # Utilities
│   ├── prisma/               # Database schema
│   └── public/               # Static assets
├── docs/                     # Documentation
│   ├── DEPLOYMENT.md         # Deploy guide
│   └── ADMIN_GUIDE.md        # Admin manual
└── README.md                 # This file
```

---

## Common Commands

```bash
# Development
npm run dev                    # Start dev server

# Database
npx prisma studio              # Database GUI
npx prisma db push             # Push schema changes
npx prisma db seed             # Seed demo data

# Production
npm run build                  # Build for production
npm start                      # Start production server
```

---

## Troubleshooting

### "Command not found: npm"
➡️ Install Node.js: https://nodejs.org/

### "Database connection failed"
➡️ Check `.env` file has correct `DATABASE_URL`

### "Port 3000 already in use"
```bash
# Use different port
npm run dev -- -p 3001
```

### Build fails
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run dev
```

---

## Documentation

- 📖 **[Deployment Guide](./docs/DEPLOYMENT.md)** - Step-by-step deploy to free hosting
- 📖 **[Admin Guide](./docs/ADMIN_GUIDE.md)** - How to manage content
- 📖 **[Implementation Plan](../.gemini/antigravity/brain/.../implementation_plan.md)** - Technical architecture

---

## Support

**Issues?**
- Check documentation
- Review error messages
- Verify environment variables

**Need Node.js?**  
Download: https://nodejs.org/ (v20 LTS recommended)

---

## Tech Stack

- **Frontend**: Next.js 14 + React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL (via Prisma ORM)
- **Auth**: JWT + bcrypt
- **Hosting**: Vercel (free tier)
- **Database Hosting**: Supabase (free tier)

---

**Built with ❤️ by Antigravity AI Agent**

Ready to launch your restaurant website! 🚀
