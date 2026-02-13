# Setting Up Computers WITHOUT Internet

## 🏪 Mini Mart Setup - No Internet Required

This guide shows you how to set up the system on computers that **don't have internet access**.

---

## 📋 Setup Overview

### Two Scenarios:

**Scenario A: One computer has internet (for initial setup)**
- Use that computer to download everything
- Transfer files to offline computers
- Works completely offline after setup

**Scenario B: NO computers have internet**
- Use a USB drive to transfer files from another computer
- Install everything from USB
- Works completely offline

---

## 🖥️ Computer 1: Server Computer Setup

### Step 1: Get Node.js (Without Internet)

**Option A: If you have internet on another computer:**
1. Go to: https://nodejs.org/
2. Download: **Node.js LTS Windows Installer** (`.msi` file)
3. Save to USB drive
4. Transfer to server computer
5. Install from USB drive

**Option B: If no internet at all:**
- Get Node.js installer from a friend/another location
- Copy to USB drive
- Install on server computer

### Step 2: Install Node.js

1. **Run the installer** from USB drive
2. **Click Next, Next, Next** (default settings)
3. **Important:** Check "Add to PATH" during installation
4. **Restart computer** after installation

### Step 3: Copy Project Files

**If you have the project on USB:**
1. Copy entire `supermarket system` folder to server computer
2. Place in: `C:\supermarket system` (or any location)

**If project is already on computer:**
- Skip this step

### Step 4: Install Dependencies (Offline Method)

**Problem:** `npm install` needs internet to download packages

**Solution: Use offline installation:**

#### Method 1: Pre-download Dependencies (Recommended)

**On a computer WITH internet:**
1. Create a folder: `C:\npm-offline`
2. Open Command Prompt there
3. Run these commands:
   ```bash
   npm install express@4.18.2
   npm install cors@2.8.5
   npm install sqlite3@5.1.6
   ```
4. Copy entire `node_modules` folder to USB
5. Copy `package.json` and `package-lock.json` to USB

**On server computer (OFFLINE):**
1. Copy `node_modules` folder to project directory
2. Copy `package.json` and `package-lock.json` to project directory
3. Done! Dependencies installed offline

#### Method 2: Use Complete Package Bundle

**Create offline package bundle:**
```bash
# On computer WITH internet
npm pack express cors sqlite3
# This creates .tgz files
# Copy all .tgz files to USB
```

**Install from bundle (OFFLINE):**
```bash
# On server computer
npm install express-4.18.2.tgz
npm install cors-2.8.5.tgz
npm install sqlite3-5.1.6.tgz
```

### Step 5: Start Server (Offline)

1. **Open Command Prompt** in project folder
2. **Run:** `node server.js`
3. **Note the IP address** shown (e.g., `192.168.1.100`)
4. **Keep window open!**

**Server now running - no internet needed!** ✅

---

## 🖥️ Computer 2: Client Computer Setup

### This is EASY - No Installation Needed!

**Computer 2 doesn't need:**
- ❌ Node.js
- ❌ npm
- ❌ Any installation
- ❌ Internet

**Computer 2 only needs:**
- ✅ Web browser (Chrome, Firefox, Edge - already installed)
- ✅ Connection to same WiFi/LAN network

### Setup Steps:

1. **Connect to Same Network**
   - Connect to same WiFi as Computer 1
   - OR connect via LAN cable to same router
   - **No internet needed!**

2. **Open Web Browser**
   - Any browser works (Chrome, Firefox, Edge)

3. **Enter Server Address**
   - Type: `http://[COMPUTER-1-IP]:3000/app.html`
   - Example: `http://192.168.1.100:3000/app.html`
   - Press Enter

4. **Login**
   - Username: `admin` / Password: `admin123`

5. **Done!** ✅

**That's it! No installation, no internet, just a browser!**

---

## 🔧 Complete Offline Setup Guide

### Preparation (On Computer WITH Internet):

1. **Download Node.js Installer**
   - File: `node-vXX.X.X-x64.msi`
   - Size: ~30MB
   - Save to USB

2. **Download Project Files**
   - Copy entire project folder to USB
   - All files: `server.js`, `database.js`, `app.js`, etc.

3. **Download Dependencies** (Optional but Recommended)
   - Create `node_modules` folder on USB
   - Or download `.tgz` package files

### Installation (On OFFLINE Computer):

1. **Install Node.js from USB**
   - Run the `.msi` installer
   - Restart computer

2. **Copy Project Files**
   - Copy project folder to `C:\supermarket system`

3. **Install Dependencies**
   - Copy `node_modules` folder to project directory
   - OR install from `.tgz` files

4. **Start Server**
   - Run: `node server.js`
   - Done!

---

## 📦 Creating Offline Installation Package

### Step-by-Step:

**On Computer WITH Internet:**

1. **Create folder:** `C:\supermarket-offline-package`

2. **Download Node.js:**
   - Save installer to package folder

3. **Copy Project:**
   - Copy entire `supermarket system` folder

4. **Download Dependencies:**
   ```bash
   cd supermarket-offline-package\supermarket system
   npm install
   ```
   - This downloads all packages

5. **Copy to USB:**
   - Copy entire `supermarket-offline-package` folder to USB

**On OFFLINE Computer:**

1. **Copy from USB** to computer
2. **Install Node.js** from installer
3. **Project is ready!** (dependencies already included)
4. **Start server:** `node server.js`

---

## 🌐 Network Setup (No Internet)

### Local Network Only:

**What you need:**
- WiFi router (or LAN switch)
- **No internet connection required!**

**Setup:**
1. **Connect both computers to router**
   - Via WiFi OR LAN cable
   - **Router doesn't need internet!**

2. **Find Server IP:**
   - On Computer 1, run: `ipconfig`
   - Look for: `IPv4 Address` (e.g., `192.168.1.100`)

3. **Connect from Computer 2:**
   - Use that IP address
   - `http://192.168.1.100:3000/app.html`

**Works perfectly without internet!** ✅

---

## ✅ Offline Checklist

### Server Computer (Computer 1):
- [ ] Node.js installed (from USB/offline installer)
- [ ] Project files copied
- [ ] Dependencies installed (from USB or offline)
- [ ] Server started (`node server.js`)
- [ ] IP address noted
- [ ] Firewall allows port 3000

### Client Computer (Computer 2):
- [ ] Connected to same WiFi/LAN
- [ ] Web browser installed (usually already installed)
- [ ] Can access: `http://[SERVER-IP]:3000/app.html`
- [ ] Login works

---

## 🚀 Quick Start (Offline)

### Server Computer:
```bash
# 1. Install Node.js (from USB)
# 2. Copy project files
# 3. Copy node_modules (if pre-downloaded)
# 4. Start server
node server.js
```

### Client Computer:
```
# 1. Connect to WiFi
# 2. Open browser
# 3. Go to: http://[SERVER-IP]:3000/app.html
# 4. Login: admin / admin123
```

---

## 💡 Tips for Offline Setup

1. **Pre-download everything** on a computer with internet
2. **Use USB drive** to transfer files
3. **Test on one computer first** before setting up second
4. **Keep server running** - don't close the window
5. **Backup database** - copy `supermarket.db` to USB regularly

---

## 🔒 Security (Offline Network)

**Benefits:**
- ✅ No internet = no external attacks
- ✅ Local network only
- ✅ Complete privacy
- ✅ Fast performance

**Recommendations:**
- Use strong WiFi password
- Change default admin password
- Regular backups to USB

---

## 📞 Need Help?

**If setup fails:**
1. Check Node.js is installed: `node --version`
2. Check server is running: `netstat -ano | findstr :3000`
3. Check network connection: `ping [SERVER-IP]`
4. Check firewall: Allow port 3000

**Everything works offline after initial setup!** 🎉

