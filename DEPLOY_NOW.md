# 🚀 Deploy to Netlify NOW - Quick Commands

## Step-by-Step Commands (Copy and Run)

### 1. Login to Netlify
```bash
netlify login
```
This will open your browser. Click "Authorize" and return to terminal.

---

### 2. Initialize Your Site
```bash
netlify init
```

**Answer the questions:**
- What would you like to do? → **Create & configure a new site**
- Team: → **Select your team**
- Site name: → **mamo-technolabs** (or press Enter)
- Build command: → **npm install**
- Directory to deploy: → **public**
- Netlify functions folder: → **netlify/functions**

---

### 3. Set Environment Variables (Run each command)

```bash
netlify env:set MONGODB_URI "mongodb+srv://cluster0.52zefgb.mongodb.net/mamoBlog?authSource=%24external&authMechanism=MONGODB-X509&appName=Cluster0"
```

```bash
netlify env:set ADMIN_EMAIL "admin@gmail.com"
```

```bash
netlify env:set ADMIN_PASSWORD "ChangeThisSecurePassword123!"
```

```bash
netlify env:set SESSION_SECRET "change-this-to-a-very-long-random-string-for-production"
```

```bash
netlify env:set NODE_ENV "production"
```

---

### 4. Deploy (Draft - Test First)
```bash
netlify deploy
```

This gives you a draft URL to test. Check if everything works!

---

### 5. Deploy to Production (Go Live!)
```bash
netlify deploy --prod
```

Your site is now LIVE! 🎉

---

## Quick Commands Reference

```bash
# Check status
netlify status

# Open site in browser
netlify open:site

# Open admin dashboard
netlify open:admin

# View environment variables
netlify env:list

# View logs
netlify logs

# Redeploy
netlify deploy --prod
```

---

## Your Site URLs

After deployment, you'll get:
- **Homepage**: https://your-site.netlify.app/
- **Blog**: https://your-site.netlify.app/blog
- **Admin**: https://your-site.netlify.app/admin/login

---

## Need Help?

Check **MANUAL_NETLIFY_DEPLOYMENT.md** for detailed instructions and troubleshooting.
