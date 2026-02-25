// Load environment variables first
require('dotenv').config();

const Blog = require('./models/Blog');
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 5000;
const multer = require('multer');

// Simple in-memory session store for serverless
const activeSessions = new Map();

// View engine setup
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Static files middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Cookie parser middleware
app.use((req, res, next) => {
  const cookies = {};
  const cookieHeader = req.headers.cookie;
  if (cookieHeader) {
    cookieHeader.split(';').forEach(cookie => {
      const parts = cookie.split('=');
      cookies[parts[0].trim()] = parts[1];
    });
  }
  req.cookies = cookies;
  next();
});

// Session middleware
app.use(session({
  secret: process.env.SESSION_SECRET?.trim() || 'mamo-blog-secret-key-2024',
  resave: true,
  saveUninitialized: true,
  cookie: { 
    maxAge: 24 * 60 * 60 * 1000,
    secure: false,
    httpOnly: true,
    sameSite: 'lax'
  }
}));

// Multer configuration
const storage = multer.diskStorage({
  destination: function (_req, _file, cb) {
    cb(null, 'public/uploads');
  },
  filename: function (_req, file, cb) {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({ storage: storage });

// MongoDB Connection
let isConnected = false;

const connectDB = async () => {
  if (isConnected) {
    console.log('Using existing MongoDB connection');
    return;
  }

  try {
    // Use MongoDB Atlas connection string from environment variable
    const mongoURI = process.env.MONGODB_URI;
    
    if (!mongoURI) {
      console.error('MONGODB_URI environment variable is not set!');
      console.log('Please check your .env file');
      if (process.env.NODE_ENV !== 'production') {
        console.log('Continuing without database connection for development...');
        return;
      }
      throw new Error('MongoDB connection string not configured');
    }
    
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
      minPoolSize: 1,
    });
    
    isConnected = true;
    console.log('MongoDB Connected Successfully');
  } catch (err) {
    console.error('MongoDB Connection Error:', err.message);
    isConnected = false;
    
    if (process.env.NODE_ENV === 'production') {
      throw err;
    } else {
      console.log('Continuing without database connection for development...');
    }
  }
};

// Connect to MongoDB for non-serverless environments
if (process.env.NODE_ENV !== 'production') {
  connectDB().catch(err => console.error('Initial DB connection failed:', err.message));
}

// Admin credentials (in production, use environment variables and hashed passwords)
const ADMIN_EMAIL = process.env.ADMIN_EMAIL?.trim() || 'admin@gmail.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD?.trim() || 'admin@123';

// Authentication middleware
const isAuthenticated = (req, res, next) => {
  console.log('Auth check - Session:', req.session);
  console.log('Auth check - isAdmin:', req.session?.isAdmin);
  
  if (req.session && req.session.isAdmin) {
    return next();
  }
  
  console.log('Not authenticated, redirecting to login');
  res.redirect('/admin/login');
};

// Routes
app.get('/', async (_req, res) => {
  try {
    await connectDB();
    // Fetch latest 3 blogs for homepage
    const latestBlogs = await Blog.find().sort({ createdAt: -1 }).limit(3);
    res.render('index', { 
      title: 'Home',
      blogs: latestBlogs
    });
  } catch (error) {
    console.error('Error fetching blogs for homepage:', error);
    res.render('index', { 
      title: 'Home',
      blogs: []
    });
  }
});

app.get('/about-us', (_req, res) => {
  res.render('about-us', { title: 'About Us' });
});

app.get('/contact', (_req, res) => {
  res.render('contact', { title: 'Contact' });
});

app.get('/blog', async (req, res) => {
  try {
    await connectDB();
    const blogs = await Blog.find().sort({ createdAt: -1 }).maxTimeMS(10000);
    console.log('Blogs found:', blogs.length);
    console.log('Blog titles:', blogs.map(b => b.title));

    res.render('Blog', {
      blogs: blogs || [],
      title: 'Blog'
    });
  } catch (error) {
    console.error('Error fetching blogs:', error);
    
    // Show helpful error message
    if (error.message.includes('buffering timed out')) {
      return res.status(500).send(`
        <h1>Database Connection Error</h1>
        <p>Unable to connect to MongoDB. Please check:</p>
        <ul>
          <li>MongoDB Atlas connection string is correct</li>
          <li>Network access allows connections from anywhere (0.0.0.0/0)</li>
          <li>Database user has proper permissions</li>
          <li>Using username/password authentication (X.509 may not work in serverless)</li>
        </ul>
        <p>Error: ${error.message}</p>
        <p><a href="/">Go to Homepage</a></p>
      `);
    }
    
    res.status(500).send('Error loading blogs: ' + error.message);
  }
});

app.get('/blog/:slug', async (req, res) => {
  try {
    await connectDB();
    const blog = await Blog.findOne({ slug: req.params.slug });

    if (!blog) {
      return res.status(404).send('Blog not found');
    }

    res.render('blogdetails', {
      blog,
      title: blog.metaTitle || blog.title,
      metaTitle: blog.metaTitle || blog.title,
      metaDescription: blog.metaDescription,
      focusKeywords: blog.focusKeywords || [],
      canonicalUrl: blog.canonicalUrl || `${req.protocol}://${req.get('host')}/blog/${blog.slug}`
    });
  } catch (error) {
    console.error('Error fetching blog:', error);
    res.status(500).send('Error loading blog');
  }
});

app.get('/custom-app', (_req, res) => {
  res.render('customapp', { title: 'Custom App' });
});

// Admin login page
app.get('/admin/login', (req, res) => {
  if (req.session && req.session.isAdmin) {
    return res.redirect('/admin/dashboard');
  }
  res.render('admin-login', { title: 'Admin Login', error: null });
});

// Admin login POST
app.post('/admin/login', (req, res) => {
  const { email, password } = req.body;
  
  console.log('Login attempt:', { email, hasPassword: !!password });
  console.log('Expected:', { email: ADMIN_EMAIL, password: ADMIN_PASSWORD });

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    req.session.adminEmail = email;
    console.log('Login successful, session:', req.session);
    
    // Save session before redirect
    req.session.save((err) => {
      if (err) {
        console.error('Session save error:', err);
        return res.status(500).send('Session error');
      }
      return res.redirect('/admin/dashboard');
    });
  } else {
    console.log('Login failed');
    res.render('admin-login', { 
      title: 'Admin Login', 
      error: 'Invalid email or password' 
    });
  }
});

// Admin logout
app.get('/admin/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Error destroying session:', err);
    }
    res.redirect('/admin/login');
  });
});

// Protected admin dashboard
app.get('/admin/dashboard', isAuthenticated, (req, res) => {
  res.render('admin-dashboard', { 
    title: 'Admin Dashboard',
    adminEmail: req.session.adminEmail
  });
});

// Protected blog creation
app.post('/admin/blog', isAuthenticated, upload.single('bannerImage'), async (req, res) => {
  try {
    await connectDB();
    const { title, metaTitle, metaDescription, content, focusKeywords } = req.body;

    console.log('Creating blog with title:', title);

    if (!title || !content) {
      return res.status(400).send('Title and content are required');
    }

    const slug = title.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();

    const bannerImage = req.file ? `/uploads/${req.file.filename}` : null;

    // Process focus keywords (split by comma and trim)
    const keywordsArray = focusKeywords 
      ? focusKeywords.split(',').map(k => k.trim()).filter(k => k.length > 0)
      : [];

    // Generate canonical URL
    const canonicalUrl = `${req.protocol}://${req.get('host')}/blog/${slug}`;

    const newBlog = await Blog.create({
      title,
      slug,
      bannerImage,
      metaTitle: metaTitle || title,
      metaDescription,
      content,
      focusKeywords: keywordsArray,
      canonicalUrl,
      author: 'MaMo TechnoLabs',
      publisher: {
        name: 'MaMo TechnoLabs',
        logo: '/images/logo.webp'
      },
      createdAt: new Date(),
      updatedAt: new Date()
    });

    console.log('Blog created successfully:', newBlog._id);
    res.redirect('/blog');
  } catch (error) {
    console.error('Error creating blog:', error);
    res.status(500).send('Error creating blog: ' + error.message);
  }
});


app.get('/digital-transformation', (_req, res) => {
  res.render('digitaltransformation', { title: 'Digital Transformation' });
});

app.get('/frontend-development', (_req, res) => {
  res.render('frontend', { title: 'Frontend' });
});

app.get('/itstaff-augmentation', (_req, res) => {
  res.render('itstaff', { title: 'IT Staff' });
});

app.get('/packaging-design', (_req, res) => {
  res.render('pds', { title: 'PDS' });
});

app.get('/privacy-policy', (_req, res) => {
  res.render('privacy-policy', { title: 'Privacy Policy' });
});

app.get('/qa-testing', (_req, res) => {
  res.render('qa', { title: 'QA' });
});

app.get('/software-development', (_req, res) => {
  res.render('software', { title: 'Software' });
});

app.get('/term-conditions', (_req, res) => {
  res.render('term-conditions', { title: 'Terms & Conditions' });
});

app.get('/uiuxdesign', (_req, res) => {
  res.render('uiuxdesign', { title: 'UI/UX Design' });
});

app.get('/virtual-assistant-services', (_req, res) => {
  res.render('vas', { title: 'VAS' });
});

app.get('/web-portal', (_req, res) => {
  res.render('webporttal', { title: 'Web Portal' });
});

app.get('/website-development', (_req, res) => {
  res.render('websitedevelopment', { title: 'Website Development' });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).send('Page not found');
});

// Start server
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('If you see MongoDB connection errors, make sure MongoDB is running');
  });
}

// Export for Vercel
module.exports = app;
