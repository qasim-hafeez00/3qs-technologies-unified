# GoDaddy Hosting Deployment Guide

## 📁 Files to Upload

Your production build is ready! Here are the files you need to upload to your GoDaddy hosting:

### **Main Files to Upload:**
```
dist/public/           # Upload the entire contents of this folder
├── index.html         # Main HTML file
├── assets/            # CSS and JS files
│   ├── index-Byr5uXSs.css
│   └── index-BkeTNvOW.js
├── figmaAssets/       # All your SVG and PNG assets
├── *.jpg, *.png, *.svg # All image files
└── *.mp4              # Video files
```

## 🚀 Deployment Steps

### **Option 1: Direct File Upload (Recommended)**

1. **Access GoDaddy File Manager:**
   - Log into your GoDaddy account
   - Go to your hosting control panel
   - Open File Manager

2. **Navigate to Your Domain Directory:**
   - Go to `public_html/` (or your domain's root directory)
   - If you want the site at the root: upload to `public_html/`
   - If you want a subdirectory: create a folder like `website/` and upload there

3. **Upload Files:**
   - Upload all contents from `dist/public/` folder
   - Make sure `index.html` is in the root of your chosen directory

4. **Set Permissions:**
   - Ensure `index.html` has read permissions (644)
   - Ensure folders have execute permissions (755)

### **Option 2: FTP Upload**

1. **Get FTP Credentials:**
   - From GoDaddy hosting panel → FTP Accounts
   - Note: Host, Username, Password, Port

2. **Use FTP Client:**
   - Use FileZilla, WinSCP, or similar
   - Connect to your GoDaddy server
   - Upload all files from `dist/public/` to `public_html/`

## ⚙️ Configuration Requirements

### **1. WordPress API Configuration**
Your WordPress API URL is already configured in your environment:
```
WORDPRESS_API_URL=https://3qstechnologies.com/blogs/wp-json/wp/v2
```

### **2. Domain Configuration**
- **If deploying to root domain:** Your site will be at `https://3qstechnologies.com`
- **If deploying to subdirectory:** Your site will be at `https://3qstechnologies.com/website/`

### **3. Server Configuration**
Since this is a Single Page Application (SPA), you need to configure your server to:
- Serve `index.html` for all routes
- Handle client-side routing properly

## 🔧 GoDaddy-Specific Configuration

### **Apache Configuration (.htaccess)**
Create a `.htaccess` file in your upload directory with this content:

```apache
RewriteEngine On

# Handle client-side routing
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# Enable compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>
```

## 🧪 Testing After Deployment

1. **Test Main Pages:**
   - Home: `https://3qstechnologies.com/`
   - Services: `https://3qstechnologies.com/services`
   - About: `https://3qstechnologies.com/about`
   - Contact: `https://3qstechnologies.com/contact`
   - Blogs: `https://3qstechnologies.com/blogs`

2. **Test Blog Functionality:**
   - Category filtering
   - Individual blog posts
   - Featured images
   - Navigation between pages

3. **Test Responsive Design:**
   - Mobile navigation
   - Tablet layout
   - Desktop layout

## 🔄 WordPress Integration

Your site is already configured to work with your WordPress blog at:
- **Blog API:** `https://3qstechnologies.com/blogs/wp-json/wp/v2`
- **Categories:** Automatically fetched and displayed
- **Posts:** Dynamically loaded with featured images

## 📞 Support

If you encounter any issues:
1. Check GoDaddy hosting logs
2. Verify file permissions
3. Ensure `.htaccess` is properly configured
4. Test WordPress API connectivity

## 🎉 Success Indicators

Your deployment is successful when:
- ✅ Site loads at your domain
- ✅ All navigation works
- ✅ Blog posts display with images
- ✅ Category filtering works
- ✅ Mobile navigation functions
- ✅ All pages scroll to top on navigation
