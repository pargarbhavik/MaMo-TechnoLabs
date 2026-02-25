# Deployment Guide for MaMo TechnoLabs Website

This guide covers deploying your Express + Pug + MongoDB application to **Vercel** or **Netlify**.

---

## Prerequisites

Before deploying, you need:

1. **MongoDB Atlas Account** (Free tier available)
   - Sign up at: https://www.mongodb.com/cloud/atlas
   - Create a cluster and get your connection string

2. **GitHub Repository** (Your code should be pushed to GitHub)

3. **Vercel or Netlify Account** (Free tier available)

---

## Step 1: Set Up MongoDB Atlas

### 1.1 Create MongoDB Atlas Cluster

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up or log in
3. Click "Build a Database"
4. Choose "FREE" tier (M0 Sandbox)
5. Select your preferred cloud provider and region
6. Click "Create Cluster"

### 1.2 Create Database User

1. In Atlas dashboard, go to "Database Access"
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Set username and password (save these!)
5. Set user privileges to "Read and write to any database"
6. Click "Add User"

### 1.3 Whitelist IP Addresses

1. Go to "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
   - This is needed for serverless deployments
4. Click "Confirm"

### 1.4 Get Connection String

1. Go to "Database" in Atlas
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string (looks like):
   ```
   mongodb+srv://username:<password>@cluster.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<password>` with your actual password
6. Add your database name after `.net/`: `mamoBlog`
   
   Final format:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/mamoBlog?retryWrites=true&w=majority
   ```

---

## Step 2: Deploy to Vercel (Recommended)

### 2.1 Install Vercel CLI (Optional)

```bash
npm install -g vercel
```

### 2.2 Deploy via Vercel Dashboard

1. Go to https://vercel.com
2. Sign up or log in (use GitHub account)
3. Click "Add New Project"
4. Import your GitHub repository
5. Configure project:
   - **Framework Preset**: Other
   - **Build Command**: Leave empty or `npm install`
   - **Output Directory**: Leave empty
   - **Install Command**: `npm install`

### 2.3 Add Environment Variables

In Vercel project settings, add these environment variables:

```
MONGODB_URI=mongodb+srv://cluster0.52zefgb.mongodb.net/mamoBlog?authSource=%24external&authMechanism=MONGODB-X509&appName=Cluster0
ADMIN_EMAIL=admin@gmail.com
ADMIN_PASSWORD=your_secure_password
SESSION_SECRET=your-random-secret-key-change-this
NODE_ENV=production
```

**Note**: Your MongoDB connection uses X.509 certificate authentication. Make sure you have the certificate configured in MongoDB Atlas.

**Important**: Change the admin password and session secret!

### 2.4 Deploy

1. Click "Deploy"
2. Wait for deployment to complete
3. Your site will be live at: `https://your-project.vercel.app`

### 2.5 Test Your Deployment

- Visit your site URL
- Test the blog page: `/blog`
- Test admin login: `/admin/login`
- Create a test blog post

---

## Step 3: Deploy to Netlify (Alternative)

### 3.1 Install Netlify CLI (Optional)

```bash
npm install -g netlify-cli
```

### 3.2 Deploy via Netlify Dashboard

1. Go to https://www.netlify.com
2. Sign up or log in (use GitHub account)
3. Click "Add new site" → "Import an existing project"
4. Choose GitHub and select your repository
5. Configure build settings:
   - **Build command**: `npm install`
   - **Publish directory**: `public`
   - **Functions directory**: `netlify/functions`

### 3.3 Add Environment Variables

In Netlify site settings → Environment variables, add:

```
MONGODB_URI=mongodb+srv://cluster0.52zefgb.mongodb.net/mamoBlog?authSource=%24external&authMechanism=MONGODB-X509&appName=Cluster0
ADMIN_EMAIL=admin@gmail.com
ADMIN_PASSWORD=your_secure_password
SESSION_SECRET=your-random-secret-key-change-this
NODE_ENV=production
```

**Note**: Your MongoDB connection uses X.509 certificate authentication. Make sure you have the certificate configured in MongoDB Atlas.

### 3.4 Install Dependencies

Before deploying to Netlify, run locally:

```bash
npm install serverless-http
```

Commit and push the updated `package.json`.

### 3.5 Deploy

1. Click "Deploy site"
2. Wait for deployment to complete
3. Your site will be live at: `https://your-site.netlify.app`

---

## Step 4: Post-Deployment Configuration

### 4.1 Update Canonical URLs

After deployment, you may want to update the canonical URL generation in `app.js` to use your actual domain instead of the dynamic host.

### 4.2 Configure Custom Domain (Optional)

**For Vercel:**
1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

**For Netlify:**
1. Go to Site Settings → Domain management
2. Add custom domain
3. Follow DNS configuration instructions

### 4.3 File Upload Considerations

**Important**: Serverless platforms like Vercel and Netlify have read-only file systems. Your current file upload setup (saving to `/public/uploads`) won't persist between deployments.

**Solutions:**
1. **Use Cloud Storage** (Recommended):
   - AWS S3
   - Cloudinary
   - Uploadcare
   
2. **Keep current setup for testing** (files will be lost on redeployment)

---

## Step 5: Verify Deployment

### 5.1 Test All Routes

- Homepage: `/`
- Blog listing: `/blog`
- Blog details: `/blog/[slug]`
- Admin login: `/admin/login`
- Admin dashboard: `/admin/dashboard`
- All service pages

### 5.2 Test Admin Functionality

1. Log in to admin panel
2. Create a test blog post
3. Verify it appears on the blog page
4. Check if images upload (note: may not persist on serverless)

### 5.3 Check MongoDB Connection

- Monitor MongoDB Atlas dashboard for connections
- Check application logs in Vercel/Netlify dashboard

---

## Troubleshooting

### MongoDB Connection Issues

- Verify connection string is correct
- Check if IP whitelist includes 0.0.0.0/0
- Ensure database user has correct permissions

### File Upload Issues

- Remember: Serverless platforms have ephemeral file systems
- Consider migrating to cloud storage (S3, Cloudinary)

### Session Issues

- Ensure SESSION_SECRET is set in environment variables
- Sessions may not persist across serverless function instances
- Consider using a session store like MongoDB or Redis

### Build Failures

- Check build logs in dashboard
- Verify all dependencies are in `package.json`
- Ensure Node.js version compatibility

---

## Recommended: Vercel vs Netlify

**Choose Vercel if:**
- You want simpler Node.js/Express deployment
- Better serverless function support
- Easier configuration

**Choose Netlify if:**
- You prefer their UI/UX
- You want built-in form handling
- You need split testing features

**For this project, Vercel is recommended** due to better Express.js support.

---

## Security Recommendations

1. **Change default admin credentials** in environment variables
2. **Use strong SESSION_SECRET** (generate random string)
3. **Enable HTTPS** (automatic on Vercel/Netlify)
4. **Implement rate limiting** for admin login
5. **Hash admin passwords** (currently plain text)
6. **Validate and sanitize** all user inputs

---

## Next Steps

1. Set up MongoDB Atlas
2. Push code to GitHub
3. Deploy to Vercel or Netlify
4. Configure environment variables
5. Test all functionality
6. Set up custom domain (optional)
7. Implement cloud storage for uploads (recommended)

---

## Support

If you encounter issues:
- Check Vercel/Netlify deployment logs
- Review MongoDB Atlas logs
- Verify environment variables are set correctly
- Test locally first with production environment variables

Good luck with your deployment! 🚀
