#!/bin/bash
# Vercel Environment Variables Setup Script

echo "Setting up environment variables for Vercel..."

# MONGODB_URI
echo "mongodb+srv://cluster0.52zefgb.mongodb.net/mamoBlog?authSource=%24external&authMechanism=MONGODB-X509&appName=Cluster0" | vercel env add MONGODB_URI production --yes

# ADMIN_EMAIL
echo "admin@gmail.com" | vercel env add ADMIN_EMAIL production --yes

# ADMIN_PASSWORD
echo "MaMoTechno2024!Secure" | vercel env add ADMIN_PASSWORD production --yes

# SESSION_SECRET
echo "mamo-blog-production-secret-key-2024-random-string-xyz789" | vercel env add SESSION_SECRET production --yes

# NODE_ENV
echo "production" | vercel env add NODE_ENV production --yes

echo "All environment variables added successfully!"
echo "Now redeploying..."

vercel --prod
