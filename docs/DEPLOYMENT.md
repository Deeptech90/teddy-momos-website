# 🚀 Deployment Guide

Complete deployment guide for Teddy Momos website using **100% FREE** hosting.

## Quick Summary

- **Frontend + API**: Vercel (free)
- **Database**: Supabase (free tier - 500MB)
- **Image Storage**: Cloudinary (free tier - 25GB)
- **Total Cost**: $0/month 🎉

---

## Prerequisites

1. GitHub account
2. Vercel account (sign up with GitHub)
3. Supabase account (free)

---

## Step 1: Push Code to GitHub

```bash
# In your project directory
cd "c:/Users/jhade/OneDrive/Attachments/Teddy Momos"

# Add all files
git add .

# Commit
git commit -m "Initial commit: Teddy Momos website"

# Create GitHub repository (replace YOUR-USERNAME)
# Option 1: Create via GitHub website, then:
git remote add origin https://github.com/YOUR-USERNAME/teddy-momos-website.git
git branch -M main
git push -u origin main
```

---

## Step 2: Setup Database (Supabase - FREE)

### 2.1 Create Supabase Project

1. Go to https://supabase.com
2. Click "Start your project"
3. Sign in with GitHub
4. Click "New Project"
5. Fill in:
   - Name: `teddy-momos`
   - Database Password: (generate strong password - save it!)
   - Region: Choose closest to you
6. Wait 2-3 minutes for database to be ready

### 2.2 Get Database URL

1. In Supabase dashboard, go to **Settings** → **Database**
2. Scroll to **Connection string** → **URI**
3. Copy the connection string (looks like):
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.xxxxx.supabase.co:5432/postgres
   ```
4. Replace `[YOUR-PASSWORD]` with your actual password

### 2.3 Run Database Migrations

You'll do this after deploying to Vercel (see Step 3.5)

---

## Step 3: Deploy to Vercel (FREE)

### 3.1 Import Repository

1. Go to https://vercel.com
2. Click "Add New" → "Project"
3. Import your GitHub repository: `teddy-momos-website`
4. Select the repository

### 3.2 Configure Project

**Framework Preset**: Next.js
**Root Directory**: `frontend`
**Build Command**: `npm run build`
**Output Directory**: `.next`

### 3.3 Environment Variables

Click "Environment Variables" and add:

| Name | Value |
|------|-------|
| `DATABASE_URL` | (Paste Supabase connection string from Step 2.2) |
| `JWT_SECRET` | (Generate random string: `openssl rand -base64 32`) |
| `NODE_ENV` | `production` |

### 3.4 Deploy

Click "Deploy" and wait 2-3 minutes.

### 3.5 Run Database Setup

Once deployed, you need to initialize the database:

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Functions"
3. Scroll to "Deploy Hooks" (we'll use terminal instead)

**Option A: Use Vercel CLI** (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Link project
cd frontend
vercel link

# Run migrations
vercel  env pull .env.local
npx prisma migrate deploy
npx prisma db seed
```

**Option B: Use Supabase SQL Editor**
1. Go to Supabase Dashboard → SQL Editor
2. Run the Prisma migration SQL (you'll find this in `prisma/migrations` folder)
3. Then run the seed script manually

---

## Step 4: Verify Deployment

### 4.1 Test Public Website

Visit your Vercel URL (e.g., `https://teddy-momos.vercel.app`)

- ✅ Homepage loads
- ✅ Menu displays (fallback demo data)
- ✅ Gallery works
- ✅ Contact form submits
- ✅ Reservation form works

### 4.2 Test Admin Panel

1. Go to `https://your-site.vercel.app/admin/login`
2. Login with:
   - Email: `admin@teddymomos.com`
   - Password: `admin123`
3. ⚠️ **IMPORTANT**: Change password immediately after first login!

---

## Step 5: Custom Domain (Optional)

### 5.1 Buy Domain

Options:
- Namecheap (~$10/year)
- Google Domains (~$12/year)
- Freenom (free .tk/.ml domains)

### 5.2 Connect to Vercel

1. In Vercel project, go to "Settings" → "Domains"
2. Add your domain (e.g., `teddymomos.com`)
3. Follow instructions to add DNS records:
   - Type: `A`
   - Name: `@`
   - Value: `76.76.21.21`
   
   - Type: `CNAME`
   - Name: `www`
   - Value: `cname.vercel-dns.com`

4. Wait 24-48 hours for DNS propagation
5. Vercel automatically provisions SSL certificate (HTTPS)

---

## Step 6: Image Storage Setup (Optional)

If you want admin to upload real images:

### 6.1 Cloudinary (Free 25GB)

1. Sign up at https://cloudinary.com
2. Get your credentials:
   - Cloud Name
   - API Key
   - API Secret
3. Add to Vercel environment variables:
   ```
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```
4. Update image upload code to use Cloudinary SDK

---

## Step 7: Post-Deployment Tasks

### 7.1 Update Restaurant Info

1. Login to admin panel
2. Go to "Content" section
3. Update:
   - Restaurant address
   - Phone number
   - Hours
   - Social media links

### 7.2 Upload Real Assets

1. **Logo**: Upload via Content → Logo
2. **Hero Banner**: Upload via Content → Hero Image
3. **Menu Photos**: Upload via Menu → Edit Item → Upload Image
4. **Gallery**: Upload via Gallery → Bulk Upload

### 7.3 Security Checklist

- [ ] Change default admin password
- [ ] Update JWT_SECRET to strong random value
- [ ] Review user permissions
- [ ] Enable 2FA for Vercel account
- [ ] Enable 2FA for Supabase account

---

## Step 8: Setup Google Services (FREE)

### 8.1 Google Analytics (Optional)

1. Create GA4 property: https://analytics.google.com
2. Get Measurement ID (G-XXXXXXXXX)
3. Add to Vercel env: `NEXT_PUBLIC_GA_ID=G-XXXXXXXXX`
4. Redeploy

### 8.2 Google Search Console

1. Go to https://search.google.com/search-console
2. Add property (your domain)
3. Verify ownership (use DNS or HTML file)
4. Submit sitemap: `https://your-site.com/sitemap.xml`

### 8.3 Google Maps

Your map is already embedded! To customize:
1. In `components/MapEmbed.tsx`, update the address
2. Optionally get Google Maps API key for advanced features

---

## Troubleshooting

### Database Connection Fails
- Check DATABASE_URL is correct
- Ensure Supabase project is running
- Verify password in connection string

### Build Fails
- Check all environment variables are set
- Review build logs in Vercel
- Try building locally: `npm run build`

### Images Not Loading
- Check image paths are correct
- Verify Next.js Image domains in `next.config.js`
- For placeholder images, they'll show broken until you upload real ones

### Admin Login Not Working
- Verify database is seeded
- Check JWT_SECRET is set
- Clear browser cookies and try again

---

## Maintenance

### Backups

**Database** (Automatic):
- Supabase free tier includes automated backups

**Manual Backup**:
```bash
# Export database
npx prisma db pull
```

### Updates

When you make code changes:
```bash
git add .
git commit -m "Your change description"
git push
```

Vercel automatically redeploys on push to `main` branch.

---

## Cost Breakdown

| Service | Plan | Cost |
|---------|------|------|
| Vercel (Hosting) | Hobby | **$0/month** |
| Supabase (Database) | Free tier | **$0/month** |
| Cloudinary (Images) | Free tier | **$0/month** |
| **TOTAL** | | **$0/month** 🎉 |

**Upgrades** (when you grow):
- Supabase Pro: $25/month (8GB DB, daily backups)
- Vercel Pro: $20/month (analytics, better support)
- Custom domain: ~$10/year

---

## Support

For issues:
1. Check Vercel deployment logs
2. Check Supabase logs
3. Review browser console for errors
4. Check this guide's troubleshooting section

---

**Congratulations! Your restaurant website is now live! 🎉**

Share your URL and start taking orders!
