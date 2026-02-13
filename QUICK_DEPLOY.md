# ⚡ Quick Deployment Guide

## Fastest Way to Deploy (5 minutes)

### Step 1: Push to GitHub (2 minutes)

```bash
# If you haven't initialized git yet
git init
git add .
git commit -m "Supermarket system ready for deployment"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/supermarket-system.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Render (3 minutes)

1. Go to [render.com](https://render.com) and sign up/login
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub account and select the `supermarket-system` repository
4. Fill in:
   - **Name:** `supermarket-system`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** `Free`
5. Click **"Advanced"** → **"Add Disk"**:
   - **Name:** `supermarket-db`
   - **Mount Path:** `/opt/render/project/src`
   - **Size:** `1 GB`
6. Click **"Create Web Service"**
7. Wait 5-10 minutes for deployment
8. **Done!** Your app is live at `https://supermarket-system.onrender.com`

### Step 3: Access Your System

- Open the URL provided by Render
- Login with:
  - **Admin:** `admin` / `admin123`
  - **Cashier:** `cashier` / `cashier123`

---

## Alternative: Railway (Even Faster!)

1. Go to [railway.app](https://railway.app) and sign up
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select your repository
4. Railway auto-detects everything!
5. Add a volume in **"Volumes"** tab (mount to `/app`)
6. **Done!** Your app is live

---

## Important Notes

⚠️ **Database Persistence:** Make sure you add persistent storage (disk/volume) or your data will reset on every deployment!

⚠️ **Free Tier Limitations:**
- Render: Services sleep after 15 min inactivity (first request may be slow)
- Railway: $5 free credit monthly
- Both are perfect for testing and small businesses

---

## Need More Details?

See **[DEPLOY.md](./DEPLOY.md)** for comprehensive guides for all platforms.
