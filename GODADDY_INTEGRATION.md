# GoDaddy Integration Setup Guide

This guide will help you integrate your React application with GoDaddy's built-in Blog and Online Appointments features.

## Overview

Your application now includes:
- **GoDaddy Blog Integration**: Replace WordPress with GoDaddy's native blog system
- **GoDaddy Appointments Integration**: Replace Calendly with GoDaddy's appointment booking system
- **Unified Components**: Easy-to-use React components for both features

## Prerequisites

- GoDaddy Website Builder account
- Access to GoDaddy's Website Builder admin panel
- Your website deployed on GoDaddy

## 1. GoDaddy Blog Setup

### Enable Blog Feature in GoDaddy Website Builder

1. **Access Your Website Builder:**
   - Log in to your GoDaddy account
   - Navigate to your product page
   - Under "Websites + Marketing," select "Manage" next to your website
   - Click on "Edit Website" to open the website builder

2. **Add Blog Section:**
   - Navigate to the page where you want to add the blog
   - Click on "Add Section" and search for "Blog" under the "Blog & Newsletter" category
   - Choose a layout and click "Add"

3. **Configure Blog Settings:**
   - Edit the blog section title, layout, and styling
   - Set up categories and tags for your blog posts
   - Configure SEO settings for better search visibility

4. **Create Blog Posts:**
   - Go to the "Blog" section in your website builder
   - Click on "Create Post" to add new content
   - Add titles, content, images, and assign categories
   - Publish your posts to make them live

### API Configuration

The blog integration uses GoDaddy's REST API. You'll need to:

1. **Enable API Access:**
   - Go to your GoDaddy account settings
   - Navigate to "API Keys" section
   - Generate a new API key for your website
   - Note down the API key for your environment variables

2. **Update Environment Variables:**
   ```env
   # Add to your .env file
   GODADDY_API_KEY=your_godaddy_api_key_here
   GODADDY_BLOG_API_URL=https://api.godaddy.com/v1/blog
   GODADDY_WEBSITE_ID=your_website_id_here
   ```

## 2. GoDaddy Appointments Setup

### Enable Online Appointments Feature

1. **Add Appointments Section:**
   - In your GoDaddy website builder, navigate to your contact page
   - Click on "Add Section" and search for "Online Appointments"
   - Choose a layout and click "Add"

2. **Configure Appointment Services:**
   - Click on "Manage Appointments" in the new section
   - In the appointments dashboard, select "Services" and then "Add Service"
   - Choose the type of appointment:
     - **Appointments:** General time slots based on your calendar
     - **One-Time Event:** Special events occurring once or multiple times
     - **Repeating Events:** Regularly scheduled classes or events

3. **Set Up Your Services:**
   - **Free Business Consultation** (60 minutes)
   - **POS System Demo** (45 minutes)
   - **Software Development Review** (90 minutes, $150)
   - **Digital Marketing Audit** (120 minutes, $200)

4. **Configure Availability:**
   - Set your business hours and availability
   - Configure time zones
   - Set up payment options (full payment, deposit, or in-person payment)
   - Enable email and text notifications

### API Configuration

1. **Enable Appointments API:**
   - In your GoDaddy account, go to "API Keys"
   - Generate an API key specifically for appointments
   - Ensure it has permissions for appointment management

2. **Update Environment Variables:**
   ```env
   # Add to your .env file
   GODADDY_APPOINTMENTS_API_KEY=your_appointments_api_key_here
   GODADDY_APPOINTMENTS_API_URL=https://api.godaddy.com/v1/appointments
   ```

## 3. Frontend Integration

### Blog Component Usage

The `GoDaddyBlog` component is already integrated into your Blogs page:

```tsx
import { GoDaddyBlog } from "@/components/godaddy/GoDaddyBlog";

<GoDaddyBlog 
  limit={12}
  showExcerpt={true}
  showDate={true}
  showCategories={true}
  showAuthor={true}
  showReadTime={true}
/>
```

### Appointments Component Usage

The `GoDaddyAppointments` component is integrated into your Contact page:

```tsx
import { GoDaddyAppointments } from "@/components/godaddy/GoDaddyAppointments";

<GoDaddyAppointments 
  title="Book Your Free Consultation"
  description="Schedule a personalized consultation with our experts"
  onBookingSuccess={() => {
    console.log('Appointment booked successfully!');
  }}
/>
```

## 4. Backend API Endpoints

Your application now includes these GoDaddy API endpoints:

### Blog Endpoints
- `GET /api/godaddy/blog/posts` - Get blog posts with pagination
- `GET /api/godaddy/blog/posts/:slug` - Get specific blog post

### Appointments Endpoints
- `GET /api/godaddy/appointments/services` - Get available services
- `GET /api/godaddy/appointments/availability` - Get available time slots
- `POST /api/godaddy/appointments/book` - Book an appointment
- `GET /api/godaddy/status` - Check integration status

## 5. Features Included

### Blog Features
- ✅ Responsive blog post display
- ✅ Category and tag support
- ✅ Author information and publish dates
- ✅ Read time estimation
- ✅ Featured images
- ✅ Pagination support
- ✅ SEO-friendly URLs

### Appointments Features
- ✅ Service selection with descriptions
- ✅ Interactive calendar for date selection
- ✅ Real-time availability checking
- ✅ Time slot selection
- ✅ Contact information collection
- ✅ Appointment confirmation
- ✅ Email notifications
- ✅ Payment integration (if configured)

## 6. Customization Options

### Blog Customization
- Adjust the number of posts displayed (`limit` prop)
- Toggle display options (excerpt, date, categories, etc.)
- Customize styling with Tailwind CSS classes
- Add custom filtering or search functionality

### Appointments Customization
- Modify service offerings
- Adjust time slot availability
- Customize form fields
- Add custom validation rules
- Integrate with external calendar systems

## 7. Testing the Integration

### Test Blog Integration
```bash
# Test blog posts endpoint
curl -X GET "http://localhost:5000/api/godaddy/blog/posts?limit=3"

# Test specific blog post
curl -X GET "http://localhost:5000/api/godaddy/blog/posts/choose-right-pos-system"
```

### Test Appointments Integration
```bash
# Test services endpoint
curl -X GET "http://localhost:5000/api/godaddy/appointments/services"

# Test availability endpoint
curl -X GET "http://localhost:5000/api/godaddy/appointments/availability?service=consultation&date=2024-02-01"

# Test booking endpoint
curl -X POST "http://localhost:5000/api/godaddy/appointments/book" \
  -H "Content-Type: application/json" \
  -d '{
    "serviceId": "consultation",
    "date": "2024-02-01",
    "time": "10:00 AM",
    "customer": {
      "fullName": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "company": "Example Corp"
    }
  }'
```

## 8. Production Deployment

### Environment Variables for Production
```env
# Production GoDaddy Configuration
GODADDY_API_KEY=your_production_api_key
GODADDY_BLOG_API_URL=https://api.godaddy.com/v1/blog
GODADDY_APPOINTMENTS_API_KEY=your_production_appointments_key
GODADDY_APPOINTMENTS_API_URL=https://api.godaddy.com/v1/appointments
GODADDY_WEBSITE_ID=your_production_website_id
NODE_ENV=production
```

### GoDaddy Hosting Configuration
1. **Upload Your Files:**
   - Build your React application: `npm run build`
   - Upload the `dist` folder to your GoDaddy hosting
   - Configure your domain to point to the uploaded files

2. **Configure API Access:**
   - Ensure your production API keys are properly configured
   - Test all endpoints in the production environment
   - Set up proper error monitoring and logging

## 9. Troubleshooting

### Common Issues

1. **Blog Posts Not Loading:**
   - Check your GoDaddy API key permissions
   - Verify the blog section is enabled in Website Builder
   - Ensure your website ID is correct

2. **Appointments Not Working:**
   - Verify the Online Appointments feature is enabled
   - Check your service configurations
   - Ensure your availability is properly set

3. **API Connection Issues:**
   - Test your API keys using GoDaddy's API documentation
   - Check network connectivity and CORS settings
   - Verify your environment variables are loaded correctly

### Debug Mode
Set `NODE_ENV=development` to see detailed error messages in the console.

## 10. Support and Resources

### GoDaddy Resources
- [GoDaddy Website Builder Help](https://www.godaddy.com/help/website-builder)
- [GoDaddy API Documentation](https://developer.godaddy.com/)
- [GoDaddy Support](https://www.godaddy.com/help)

### Application Support
- Check the console logs for detailed error messages
- Verify all environment variables are properly set
- Test individual API endpoints using the provided curl commands

## Benefits of GoDaddy Integration

1. **Unified Management:** Manage both blog and appointments from GoDaddy's interface
2. **Better Performance:** Native GoDaddy features are optimized for their hosting
3. **Simplified Setup:** No need for third-party services like WordPress or Calendly
4. **Cost Effective:** Use GoDaddy's built-in features instead of additional subscriptions
5. **Better Integration:** Seamless integration with GoDaddy's hosting and domain services

Your application is now fully integrated with GoDaddy's blog and appointment management systems, providing a seamless experience for both you and your customers!
