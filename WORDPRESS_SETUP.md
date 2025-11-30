# WordPress CMS Integration Setup Guide

This guide will help you set up WordPress as a CMS for your React application and configure the backend to handle form submissions.

## Prerequisites

- WordPress website (self-hosted or WordPress.com)
- WordPress admin access
- Application Password capability

## 1. WordPress Setup

### Enable REST API
WordPress REST API is enabled by default in WordPress 4.7+. If you're using an older version, you may need to install the REST API plugin.

### Create Application Password
1. Go to your WordPress admin dashboard
2. Navigate to **Users** → **Profile** (or **Users** → **All Users** → select your user)
3. Scroll down to **Application Passwords** section
4. Enter an application name (e.g., "3QS Technologies API")
5. Click **Add New Application Password**
6. Copy the generated password (you'll need this for your environment variables)

### Install Recommended Plugins (Optional)
- **Custom Post Type UI**: For creating custom post types (services, industries, etc.)
- **Advanced Custom Fields**: For custom fields
- **WP REST API Controller**: For better API control

## 2. Environment Configuration

Create a `.env` file in your project root with the following variables:

```env
# WordPress CMS Configuration
WORDPRESS_URL=https://your-wordpress-site.com
WORDPRESS_API_URL=https://your-wordpress-site.com/wp-json/wp/v2
WORDPRESS_USERNAME=your-wp-username
WORDPRESS_APPLICATION_PASSWORD=your-wp-application-password

# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/3qs_technologies

# Server Configuration
NODE_ENV=development
PORT=5000
```

## 3. Database Setup

Run the database migration to create the new tables:

```bash
npm run db:push
```

This will create the following tables:
- `form_submissions` - For storing all form submissions
- `newsletter_subscriptions` - For newsletter signups
- `contacts` - For contact form submissions
- `services` - For your services
- `industries` - For industry focus areas
- `blogs` - For blog posts

## 4. WordPress Custom Post Types (Optional)

If you want to manage services and industries through WordPress, create custom post types:

### Services Custom Post Type
1. Install **Custom Post Type UI** plugin
2. Go to **CPT UI** → **Add/Edit Post Types**
3. Create a new post type called "Services"
4. Set slug to "services"
5. Enable REST API support

### Industries Custom Post Type
1. Create another post type called "Industries"
2. Set slug to "industries"
3. Enable REST API support

## 5. API Endpoints

Your application now has the following WordPress-related endpoints:

### WordPress Content
- `GET /api/wordpress/posts` - Get blog posts
- `GET /api/wordpress/posts/:id` - Get specific post
- `GET /api/wordpress/pages` - Get pages
- `GET /api/wordpress/categories` - Get categories
- `GET /api/wordpress/media` - Get media files

### Form Submissions
- `POST /api/forms/contact` - Submit contact form
- `POST /api/forms/newsletter` - Subscribe to newsletter
- `POST /api/forms/submission` - Generic form submission

### Admin Management
- `GET /api/admin/submissions` - Get all form submissions
- `GET /api/admin/submissions/:id` - Get specific submission
- `PUT /api/admin/submissions/:id/status` - Update submission status
- `GET /api/admin/analytics/submissions` - Get submission statistics
- `GET /api/admin/analytics/newsletter` - Get newsletter statistics

## 6. Frontend Integration

### Using WordPress Content
```tsx
import { WordPressContent } from './components/wordpress/WordPressContent';

// Display latest blog posts
<WordPressContent 
  contentType="posts" 
  limit={6} 
  showExcerpt={true}
  showDate={true}
  showCategories={true}
/>
```

### Using Forms
```tsx
import { ContactForm } from './components/forms/ContactForm';
import { NewsletterForm } from './components/forms/NewsletterForm';

// Contact form
<ContactForm 
  title="Get in Touch"
  description="We'd love to hear from you"
  showCompanyFields={true}
/>

// Newsletter signup
<NewsletterForm 
  showNameFields={false}
  placeholder="Enter your email"
  buttonText="Subscribe"
/>
```

## 7. Testing the Integration

### Test WordPress Connection
```bash
curl -X GET "http://localhost:5000/api/wordpress/posts" \
  -H "Authorization: Basic $(echo -n 'username:password' | base64)"
```

### Test Form Submission
```bash
curl -X POST "http://localhost:5000/api/forms/contact" \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "email": "john@example.com",
    "message": "Test message"
  }'
```

## 8. Security Considerations

1. **Application Passwords**: Use WordPress Application Passwords instead of regular passwords
2. **HTTPS**: Always use HTTPS for WordPress API calls
3. **Rate Limiting**: Consider implementing rate limiting for form submissions
4. **Input Validation**: All form inputs are validated using Zod schemas
5. **CORS**: Configure CORS properly for your domain

## 9. Troubleshooting

### Common Issues

1. **401 Unauthorized**: Check your WordPress credentials and application password
2. **CORS Errors**: Ensure your WordPress site allows requests from your domain
3. **Database Connection**: Verify your DATABASE_URL is correct
4. **WordPress REST API Disabled**: Check if REST API is enabled in WordPress

### Debug Mode
Set `NODE_ENV=development` to see detailed error messages in the console.

## 10. Production Deployment

1. Update environment variables for production
2. Use a production database (PostgreSQL recommended)
3. Enable HTTPS for both WordPress and your application
4. Set up proper error monitoring
5. Configure backup strategies for both WordPress and your database

## Support

If you encounter any issues, check the console logs and ensure all environment variables are properly set. The integration includes comprehensive error handling and logging to help diagnose problems.
