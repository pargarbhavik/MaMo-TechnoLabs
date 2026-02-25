# Fix MongoDB Connection - Complete Guide

## The Problem
Your current MongoDB connection uses X.509 certificate authentication, which doesn't work in Vercel's serverless environment because certificate files aren't available.

## The Solution
Switch to username/password authentication in MongoDB Atlas.

---

## Step 1: Access MongoDB Atlas (2 minutes)

1. Go to: https://cloud.mongodb.com/
2. Log in with your account
3. Select your project (the one with cluster0.52zefgb)

---

## Step 2: Create Database User with Password (1 minute)

1. Click **"Database Access"** in the left sidebar
2. Click **"ADD NEW DATABASE USER"** button
3. Select **"Password"** authentication method
4. Fill in:
   - Username: `mamoadmin`
   - Password: `MaMo2024Secure!` (or click "Autogenerate Secure Password")
   - Database User Privileges: **"Read and write to any database"**
5. Click **"Add User"**

---

## Step 3: Verify Network Access (30 seconds)

1. Click **"Network Access"** in the left sidebar
2. Make sure there's an entry for **"0.0.0.0/0"** (Allow access from anywhere)
3. If not, click **"ADD IP ADDRESS"** → **"ALLOW ACCESS FROM ANYWHERE"** → **"Confirm"**

---

## Step 4: Get New Connection String (1 minute)

1. Click **"Database"** in the left sidebar
2. Click **"Connect"** button on your cluster
3. Choose **"Connect your application"**
4. Copy the connection string (looks like):
   ```
   mongodb+srv://mamoadmin:<password>@cluster0.52zefgb.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<password>` with your actual password: `MaMo2024Secure!`
6. Add database name `/mamoBlog` after `.net`

**Your final connection string should be:**
```
mongodb+srv://mamoadmin:MaMo2024Secure!@cluster0.52zefgb.mongodb.net/mamoBlog?retryWrites=true&w=majority
```

---

## Step 5: Update Vercel Environment Variable

### Option A: Using Vercel Dashboard (Easiest)

1. Go to: https://vercel.com/bhaviks-projects-e2f3053e/mamo-technolabs/settings/environment-variables
2. Find **MONGODB_URI** and click the **"..."** menu → **"Edit"**
3. Replace the value with your new connection string
4. Click **"Save"**

### Option B: Using CLI

Run these commands in your terminal:

```bash
# Remove old variable
vercel env rm MONGODB_URI production

# Add new variable (paste the connection string when prompted)
vercel env add MONGODB_URI production
```

When prompted, paste:
```
mongodb+srv://mamoadmin:MaMo2024Secure!@cluster0.52zefgb.mongodb.net/mamoBlog?retryWrites=true&w=majority
```

---

## Step 6: Redeploy

```bash
vercel --prod
```

---

## Step 7: Test Your Site

Visit: https://mamo-technolabs.vercel.app/blog

It should now load without timeout errors!

---

## Quick Checklist

- [ ] Logged into MongoDB Atlas
- [ ] Created database user with password authentication
- [ ] Username: `mamoadmin`
- [ ] Password: `MaMo2024Secure!`
- [ ] Verified network access allows 0.0.0.0/0
- [ ] Got new connection string
- [ ] Updated MONGODB_URI in Vercel
- [ ] Redeployed with `vercel --prod`
- [ ] Tested blog page

---

## If You Get Stuck

**Can't access MongoDB Atlas?**
- Check your email for MongoDB Atlas login link
- Reset password if needed: https://account.mongodb.com/account/login

**Don't remember which cluster?**
- Your cluster hostname is: `cluster0.52zefgb.mongodb.net`
- Look for this in your MongoDB Atlas dashboard

**Connection still timing out?**
- Double-check the connection string has no typos
- Make sure password doesn't have special characters that need URL encoding
- Verify network access is set to 0.0.0.0/0

---

## Alternative: I Can Help You Step-by-Step

If you share your screen or tell me what you see in MongoDB Atlas, I can guide you through each click!

Just let me know:
1. Are you logged into MongoDB Atlas?
2. Can you see your cluster (cluster0)?
3. Do you see "Database Access" in the left sidebar?

I'll guide you from there!
