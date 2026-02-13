# 🌐 Deployment Guide - Supermarket Management System

This guide will help you deploy your supermarket management system to the internet using various hosting platforms.

## 📋 Prerequisites

1. **GitHub Account** (recommended for most platforms)
2. **Node.js** installed locally (for testing)
3. **Git** installed locally

## 🚀 Quick Start - Choose Your Platform

### Option 1: Render.com (Recommended - Free Tier Available)

**Best for:** Easy deployment, persistent storage, free tier

#### Steps:

1. **Create a Render Account**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub (recommended)

2. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the `supermarket system` repository

3. **Configure Settings**
   - **Name:** `supermarket-system` (or your preferred name)
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free (or choose a paid plan)

4. **Add Environment Variables**
   - Click "Environment" tab
   - Add:
     ```
     NODE_ENV=production
     PORT=10000
     ```

5. **Add Persistent Disk (Important for Database)**
   - Go to "Disks" tab
   - Click "Link Persistent Disk"
   - Name: `supermarket-db`
   - Mount Path: `/opt/render/project/src`
   - Size: 1 GB (free tier allows up to 1GB)

6. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Your app will be live at: `https://supermarket-system.onrender.com`

**Note:** Free tier services spin down after 15 minutes of inactivity. First request after spin-down may take 30-60 seconds.

---

### Option 2: Railway.app (Recommended - Free Tier Available)

**Best for:** Fast deployment, automatic HTTPS, great developer experience

#### Steps:

1. **Create a Railway Account**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your `supermarket system` repository

3. **Configure Service**
   - Railway auto-detects Node.js projects
   - It will use `package.json` to install dependencies
   - Start command: `npm start` (auto-detected)

4. **Add Environment Variables** (Optional)
   - Go to "Variables" tab
   - Add:
     ```
     NODE_ENV=production
     ```

5. **Add Persistent Volume (For Database)**
   - Go to "Volumes" tab
   - Click "Add Volume"
   - Mount Path: `/app`
   - Size: 1 GB

6. **Deploy**
   - Railway automatically deploys on git push
   - Your app will be live at: `https://your-app-name.up.railway.app`
   - You can add a custom domain in "Settings" → "Networking"

**Note:** Railway free tier includes $5 credit monthly. After that, you'll need to add payment method.

---

### Option 3: Fly.io (Free Tier Available)

**Best for:** Global edge deployment, fast performance

#### Steps:

1. **Install Fly CLI**
   ```bash
   # Windows (PowerShell)
   iwr https://fly.io/install.ps1 -useb | iex
   
   # Or download from: https://fly.io/docs/getting-started/installing-flyctl/
   ```

2. **Login to Fly.io**
   ```bash
   fly auth login
   ```

3. **Initialize Fly App**
   ```bash
   cd "c:\Users\itsma\OneDrive\Desktop\supermarket system"
   fly launch
   ```
   - Follow prompts:
     - App name: `supermarket-system` (or choose your own)
     - Region: Choose closest to you
     - PostgreSQL: No (we use SQLite)
     - Redis: No

4. **Create Persistent Volume**
   ```bash
   fly volumes create supermarket_db --size 1 --region iad
   ```

5. **Deploy**
   ```bash
   fly deploy
   ```

6. **Open Your App**
   ```bash
   fly open
   ```

Your app will be live at: `https://supermarket-system.fly.dev`

---

### Option 4: Vercel (For Frontend + Serverless)

**Note:** Vercel is serverless-first. You'll need to adapt the Express server to serverless functions or use Vercel's Node.js runtime.

#### Steps:

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Create vercel.json**
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "server.js",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/api/(.*)",
         "dest": "server.js"
       },
       {
         "src": "/(.*)",
         "dest": "/$1"
       }
     ]
   }
   ```

3. **Deploy**
   ```bash
   vercel
   ```

---

### Option 5: DigitalOcean App Platform

**Best for:** Production apps, reliable infrastructure

#### Steps:

1. **Create DigitalOcean Account**
   - Go to [digitalocean.com](https://digitalocean.com)
   - Sign up (get $200 credit with referral)

2. **Create App**
   - Go to App Platform
   - Click "Create App"
   - Connect GitHub repository

3. **Configure**
   - **Type:** Web Service
   - **Build Command:** `npm install`
   - **Run Command:** `npm start`
   - **Environment Variables:**
     ```
     NODE_ENV=production
     ```

4. **Add Database Volume**
   - Add a volume for persistent storage
   - Mount path: `/app`

5. **Deploy**
   - Click "Create Resources"
   - Your app will be live at: `https://your-app-name.ondigitalocean.app`

---

## 🔧 Important Configuration Notes

### Database Persistence

**Critical:** SQLite stores data in a file (`supermarket.db`). For data to persist across deployments:

1. **Use Persistent Storage/Volumes** (as shown in each platform above)
2. **Mount the volume** to the directory where `supermarket.db` is stored
3. **Never commit** `supermarket.db` to git (already in `.gitignore`)

### Environment Variables

The app uses these environment variables:
- `PORT`: Server port (defaults to 3000 if not set)
- `NODE_ENV`: Set to `production` for production deployments

### CORS Configuration

The server already has CORS enabled, so it will work from any domain. If you need to restrict it:

Edit `server.js`:
```javascript
app.use(cors({
  origin: 'https://your-domain.com' // Replace with your domain
}));
```

---

## 📝 Pre-Deployment Checklist

- [ ] Test locally: `npm install && npm start`
- [ ] Ensure `.gitignore` includes `*.db` and `node_modules/`
- [ ] Commit all changes to git
- [ ] Push to GitHub
- [ ] Choose hosting platform
- [ ] Set up persistent storage for database
- [ ] Configure environment variables
- [ ] Deploy and test

---

## 🐛 Troubleshooting

### Database Not Persisting

**Problem:** Data resets after deployment restart

**Solution:** 
- Ensure persistent volume/disk is mounted correctly
- Check mount path matches where `supermarket.db` is created
- Verify volume is linked to your service

### Port Issues

**Problem:** App won't start or shows port errors

**Solution:**
- Most platforms set `PORT` automatically via environment variable
- Check platform documentation for correct port variable name
- Render uses `PORT=10000` for free tier
- Railway/Fly.io use dynamic ports

### Build Failures

**Problem:** Deployment fails during build

**Solution:**
- Check Node.js version (most platforms use latest LTS)
- Ensure `package.json` has correct dependencies
- Check build logs for specific errors
- Try building locally: `npm install`

### CORS Errors

**Problem:** Frontend can't connect to API

**Solution:**
- Verify API_BASE in `app.js` uses `window.location.origin`
- Check server CORS configuration
- Ensure API routes are accessible

---

## 🔒 Security Considerations for Production

Before deploying to production, consider:

1. **Authentication:** Add real authentication (JWT tokens)
2. **HTTPS:** All platforms provide HTTPS automatically
3. **Rate Limiting:** Add rate limiting to prevent abuse
4. **Input Validation:** Validate all API inputs
5. **Error Handling:** Don't expose sensitive error details
6. **Database Backups:** Set up regular backups of `supermarket.db`
7. **Environment Variables:** Never commit secrets to git

---

## 📊 Monitoring Your Deployment

### Render
- Dashboard shows logs, metrics, and deployment history
- Set up alerts for downtime

### Railway
- Real-time logs in dashboard
- Metrics and usage statistics

### Fly.io
- `fly logs` for real-time logs
- `fly status` for app status
- `fly metrics` for performance data

---

## 🎉 Success!

Once deployed, your supermarket management system will be accessible from anywhere in the world!

**Default Login Credentials:**
- Admin: `admin` / `admin123`
- Cashier: `cashier` / `cashier123`

**Remember to change these in production!**

---

## 📞 Need Help?

- Check platform-specific documentation
- Review deployment logs
- Test locally first
- Check server logs for errors

Happy deploying! 🚀
