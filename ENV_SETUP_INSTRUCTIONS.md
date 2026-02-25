# Environment Variables Setup Instructions

## Files Created

1. **`.env`** - For local development (already configured)
2. **`.env.production`** - For production reference (DO NOT commit to Git)
3. **`.env.example`** - Template for team members
4. **`.env.vercel`** - Reference for Vercel deployment
5. **`.env.netlify`** - Reference for Netlify deployment

---

## Local Development Setup

Your `.env` file is already created and ready to use. To test locally:

```bash
npm install
npm start
```

Visit: http://localhost:5000

---

## Production Deployment

### IMPORTANT: Change These Values Before Deploying!

1. **ADMIN_PASSWORD**: Change from default to a strong password
2. **SESSION_SECRET**: Generate a random string (at least 32 characters)

### Generate Random Session Secret

Run this in your terminal:

**Windows PowerShell:**
```powershell
-join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | ForEach-Object {[char]$_})
```

**Or use online generator:**
https://randomkeygen.com/ (use "Fort Knox Passwords")

---

## Vercel Deployment

### Step 1: Add Environment Variables in Vercel Dashboard

1. Go to your project on vercel.com
2. Click "Settings" → "Environment Variables"
3. Add each variable from `.env.vercel`:

| Variable Name | Value |
|--------------|-------|
| `MONGODB_URI` | `mongodb+srv://cluster0.52zefgb.mongodb.net/mamoBlog?authSource=%24external&authMechanism=MONGODB-X509&appName=Cluster0` |
| `ADMIN_EMAIL` | `admin@gmail.com` (or your email) |
| `ADMIN_PASSWORD` | Your secure password |
| `SESSION_SECRET` | Your generated random string |
| `NODE_ENV` | `production` |

### Step 2: Deploy

```bash
# Option 1: Push to GitHub (auto-deploys if connected)
git add .
git commit -m "Add deployment configuration"
git push

# Option 2: Deploy via Vercel CLI
npm install -g vercel
vercel
```

---

## Netlify Deployment

### Step 1: Install Dependency

```bash
npm install serverless-http
git add package.json package-lock.json
git commit -m "Add serverless-http for Netlify"
git push
```

### Step 2: Add Environment Variables in Netlify Dashboard

1. Go to your site on netlify.com
2. Click "Site settings" → "Environment variables"
3. Click "Add a variable" for each from `.env.netlify`:

| Variable Name | Value |
|--------------|-------|
| `MONGODB_URI` | `mongodb+srv://cluster0.52zefgb.mongodb.net/mamoBlog?authSource=%24external&authMechanism=MONGODB-X509&appName=Cluster0` |
| `ADMIN_EMAIL` | `admin@gmail.com` (or your email) |
| `ADMIN_PASSWORD` | Your secure password |
| `SESSION_SECRET` | Your generated random string |
| `NODE_ENV` | `production` |

### Step 3: Deploy

Push to GitHub and Netlify will auto-deploy, or use Netlify CLI:

```bash
npm install -g netlify-cli
netlify deploy --prod
```

---

## Security Checklist

Before deploying to production:

- [ ] Changed `ADMIN_PASSWORD` from default
- [ ] Generated new random `SESSION_SECRET`
- [ ] Verified MongoDB connection string is correct
- [ ] Confirmed `.env` files are in `.gitignore`
- [ ] Tested admin login locally
- [ ] Tested blog creation locally

---

## Testing Your Deployment

After deployment, test these URLs:

1. **Homepage**: `https://your-site.vercel.app/`
2. **Blog Page**: `https://your-site.vercel.app/blog`
3. **Admin Login**: `https://your-site.vercel.app/admin/login`
4. **Admin Dashboard**: `https://your-site.vercel.app/admin/dashboard`

### Test Admin Functionality:

1. Log in with your admin credentials
2. Create a test blog post
3. Verify it appears on `/blog`
4. Check if you can view the blog details

---

## Troubleshooting

### MongoDB Connection Failed

- Check if your connection string is correct
- Verify MongoDB Atlas network access allows all IPs (0.0.0.0/0)
- For X.509 authentication, ensure certificate is properly configured

### Admin Login Not Working

- Verify `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables are set
- Check browser console for errors
- Review deployment logs

### Session Issues

- Ensure `SESSION_SECRET` is set in environment variables
- Note: Sessions may not persist across serverless function instances

### File Upload Issues

- Remember: Serverless platforms have ephemeral storage
- Uploaded files won't persist between deployments
- Consider using Cloudinary or AWS S3 for production

---

## Next Steps

1. ✅ Environment files created
2. ⏳ Change admin password and session secret
3. ⏳ Deploy to Vercel or Netlify
4. ⏳ Test all functionality
5. ⏳ Set up custom domain (optional)
6. ⏳ Implement cloud storage for uploads (recommended)

---

## Need Help?

- Check `DEPLOYMENT_GUIDE.md` for detailed deployment instructions
- Review Vercel docs: https://vercel.com/docs
- Review Netlify docs: https://docs.netlify.com
- MongoDB Atlas docs: https://docs.atlas.mongodb.com

Good luck! 🚀
