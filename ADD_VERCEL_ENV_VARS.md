# Add Environment Variables to Vercel

Your site is deployed but needs environment variables to work properly.

## Your Vercel URLs:
- **Production**: https://mamo-technolabs.vercel.app
- **Dashboard**: https://vercel.com/bhaviks-projects-e2f3053e/mamo-technolabs

## Add Environment Variables:

### Method 1: Using Vercel Dashboard (Easiest)

1. Go to: https://vercel.com/bhaviks-projects-e2f3053e/mamo-technolabs/settings/environment-variables

2. Add these 5 variables:

| Name | Value |
|------|-------|
| `MONGODB_URI` | `mongodb+srv://cluster0.52zefgb.mongodb.net/mamoBlog?authSource=%24external&authMechanism=MONGODB-X509&appName=Cluster0` |
| `ADMIN_EMAIL` | `admin@gmail.com` |
| `ADMIN_PASSWORD` | `MaMoTechno2024!Secure` |
| `SESSION_SECRET` | `mamo-blog-production-secret-key-2024-random-string-xyz789` |
| `NODE_ENV` | `production` |

3. For each variable:
   - Click "Add New"
   - Enter Name
   - Enter Value
   - Select "Production" environment
   - Click "Save"

4. After adding all variables, redeploy:
   ```bash
   vercel --prod
   ```

### Method 2: Using CLI (Copy/Paste Each Command)

Run these commands and paste the values when prompted:

```bash
# MONGODB_URI
echo mongodb+srv://cluster0.52zefgb.mongodb.net/mamoBlog?authSource=%24external&authMechanism=MONGODB-X509&appName=Cluster0 | vercel env add MONGODB_URI production

# ADMIN_EMAIL
echo admin@gmail.com | vercel env add ADMIN_EMAIL production

# ADMIN_PASSWORD
echo MaMoTechno2024!Secure | vercel env add ADMIN_PASSWORD production

# SESSION_SECRET
echo mamo-blog-production-secret-key-2024-random-string-xyz789 | vercel env add SESSION_SECRET production

# NODE_ENV
echo production | vercel env add NODE_ENV production
```

Then redeploy:
```bash
vercel --prod
```

## After Adding Variables:

Your site will be fully functional at:
- Homepage: https://mamo-technolabs.vercel.app/
- Blog: https://mamo-technolabs.vercel.app/blog
- Admin: https://mamo-technolabs.vercel.app/admin/login

## Test Your Site:

1. Visit homepage
2. Check blog page
3. Login to admin with your credentials
4. Create a test blog post

---

**Note**: Vercel is MUCH better than Netlify for Express + Pug apps!
