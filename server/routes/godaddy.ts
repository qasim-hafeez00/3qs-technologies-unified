import { Router } from 'express';
import { z } from 'zod';

const router = Router();

// Validation schemas
const appointmentBookingSchema = z.object({
  serviceId: z.string().min(1, 'Service ID is required'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  time: z.string().min(1, 'Time is required'),
  customer: z.object({
    fullName: z.string().min(2, 'Full name is required'),
    email: z.string().email('Valid email is required'),
    phone: z.string().optional(),
    company: z.string().optional(),
    message: z.string().optional()
  })
});

// GoDaddy Blog Routes
router.get('/blog/posts', async (req, res) => {
  try {
    const { limit = 6, page = 1 } = req.query;
    
    // In a real implementation, you would call GoDaddy's API
    // For now, we'll simulate the response
    const mockPosts = [
      {
        id: '1',
        title: 'How to Choose the Right POS System for Your Business',
        excerpt: 'Learn the key factors to consider when selecting a POS system that fits your business needs and budget.',
        content: 'Full blog post content...',
        author: '3QS Technologies Team',
        publishedAt: '2024-01-15T10:00:00Z',
        featuredImage: '/placeholder-image.png',
        categories: ['POS Systems', 'Business Technology'],
        readTime: '5 min read',
        slug: 'choose-right-pos-system'
      },
      {
        id: '2',
        title: 'Digital Marketing Trends for 2024',
        excerpt: 'Discover the latest digital marketing trends that will shape the industry in 2024.',
        content: 'Full blog post content...',
        author: 'Marketing Team',
        publishedAt: '2024-01-10T14:30:00Z',
        featuredImage: '/placeholder-image-2.png',
        categories: ['Digital Marketing', 'Trends'],
        readTime: '7 min read',
        slug: 'digital-marketing-trends-2024'
      },
      {
        id: '3',
        title: 'Software Development Best Practices',
        excerpt: 'Essential best practices for modern software development projects.',
        content: 'Full blog post content...',
        author: 'Development Team',
        publishedAt: '2024-01-05T09:15:00Z',
        featuredImage: '/placeholder-image-3.png',
        categories: ['Software Development', 'Best Practices'],
        readTime: '6 min read',
        slug: 'software-development-best-practices'
      }
    ];

    // Simulate pagination
    const startIndex = (Number(page) - 1) * Number(limit);
    const endIndex = startIndex + Number(limit);
    const paginatedPosts = mockPosts.slice(startIndex, endIndex);

    res.json({
      success: true,
      posts: paginatedPosts,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(mockPosts.length / Number(limit)),
        totalPosts: mockPosts.length,
        hasNextPage: endIndex < mockPosts.length,
        hasPrevPage: Number(page) > 1
      }
    });
  } catch (error) {
    console.error('Error fetching GoDaddy blog posts:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch blog posts'
    });
  }
});

router.get('/blog/posts/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    
    // In a real implementation, you would fetch the specific post from GoDaddy
    const mockPost = {
      id: '1',
      title: 'How to Choose the Right POS System for Your Business',
      content: `
        <h2>Introduction</h2>
        <p>Choosing the right Point of Sale (POS) system is crucial for your business success...</p>
        
        <h2>Key Factors to Consider</h2>
        <h3>1. Business Size and Type</h3>
        <p>Your business size and industry will significantly impact your POS system requirements...</p>
        
        <h3>2. Features and Functionality</h3>
        <p>Different businesses need different features. Consider what's essential for your operations...</p>
        
        <h3>3. Budget Considerations</h3>
        <p>POS systems come in various price ranges. Balance your budget with your needs...</p>
        
        <h2>Conclusion</h2>
        <p>Taking the time to research and choose the right POS system will pay dividends in the long run...</p>
      `,
      author: '3QS Technologies Team',
      publishedAt: '2024-01-15T10:00:00Z',
      featuredImage: '/placeholder-image.png',
      categories: ['POS Systems', 'Business Technology'],
      readTime: '5 min read',
      slug: 'choose-right-pos-system'
    };

    res.json({
      success: true,
      post: mockPost
    });
  } catch (error) {
    console.error('Error fetching GoDaddy blog post:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch blog post'
    });
  }
});

// GoDaddy Appointments Routes
router.get('/appointments/services', async (req, res) => {
  try {
    // In a real implementation, you would call GoDaddy's appointments API
    const mockServices = [
      {
        id: 'consultation',
        name: 'Free Business Consultation',
        description: 'Get expert advice on your business technology needs',
        duration: 60,
        type: 'appointment' as const,
        price: 0
      },
      {
        id: 'pos-demo',
        name: 'POS System Demo',
        description: 'See our POS systems in action with a personalized demo',
        duration: 45,
        type: 'appointment' as const,
        price: 0
      },
      {
        id: 'software-review',
        name: 'Software Development Review',
        description: 'Review your current software and get recommendations',
        duration: 90,
        type: 'appointment' as const,
        price: 150
      },
      {
        id: 'marketing-audit',
        name: 'Digital Marketing Audit',
        description: 'Comprehensive analysis of your digital marketing strategy',
        duration: 120,
        type: 'appointment' as const,
        price: 200
      }
    ];

    res.json({
      success: true,
      services: mockServices
    });
  } catch (error) {
    console.error('Error fetching GoDaddy services:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch services'
    });
  }
});

router.get('/appointments/availability', async (req, res) => {
  try {
    const { service, date } = req.query;
    
    if (!service || !date) {
      return res.status(400).json({
        success: false,
        message: 'Service and date are required'
      });
    }

    // In a real implementation, you would check GoDaddy's availability API
    // For now, we'll simulate available time slots
    const availableTimes = [
      { time: '9:00 AM', available: true, duration: 60 },
      { time: '10:00 AM', available: true, duration: 60 },
      { time: '11:00 AM', available: false, duration: 60 },
      { time: '1:00 PM', available: true, duration: 60 },
      { time: '2:00 PM', available: true, duration: 60 },
      { time: '3:00 PM', available: true, duration: 60 },
      { time: '4:00 PM', available: false, duration: 60 },
      { time: '5:00 PM', available: true, duration: 60 }
    ];

    res.json({
      success: true,
      timeSlots: availableTimes
    });
  } catch (error) {
    console.error('Error fetching GoDaddy availability:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch availability'
    });
  }
});

router.post('/appointments/book', async (req, res) => {
  try {
    const validatedData = appointmentBookingSchema.parse(req.body);
    
    // In a real implementation, you would call GoDaddy's booking API
    console.log('Booking appointment with GoDaddy:', validatedData);
    
    // Simulate booking process
    const bookingId = `GD-${Date.now()}`;
    
    // Here you would integrate with GoDaddy's actual booking system
    // const godaddyResponse = await fetch('https://api.godaddy.com/v1/appointments/book', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.GODADDY_API_KEY}`,
    //     'Content-Type': 'application/json'
    //   },
    //   body: JSON.stringify(validatedData)
    // });

    res.json({
      success: true,
      bookingId,
      message: 'Appointment booked successfully',
      appointment: {
        id: bookingId,
        serviceId: validatedData.serviceId,
        date: validatedData.date,
        time: validatedData.time,
        customer: validatedData.customer,
        status: 'confirmed',
        createdAt: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Error booking GoDaddy appointment:', error);
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Invalid appointment data',
        errors: error.errors
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to book appointment'
    });
  }
});

// GoDaddy Integration Status
router.get('/status', async (req, res) => {
  try {
    const base = process.env.GODADDY_API_BASE || (process.env.GODADDY_ENVIRONMENT === 'Production' ? 'https://api.godaddy.com' : 'https://api.ote-godaddy.com');
    const apiKey = process.env.GODADDY_API_KEY;
    const apiSecret = process.env.GODADDY_API_SECRET;

    if (!apiKey || !apiSecret) {
      return res.status(400).json({ success: false, status: 'missing_credentials', message: 'GODADDY_API_KEY/SECRET not set' });
    }

    // Lightweight ping: check a domain availability (harmless read)
    const testDomain = 'example.com';
    const url = `${base}/v1/domains/available?domain=${encodeURIComponent(testDomain)}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `sso-key ${apiKey}:${apiSecret}`,
      },
    });

    if (!response.ok) {
      const text = await response.text().catch(() => undefined);
      return res.status(response.status).json({
        success: false,
        status: 'error',
        message: 'GoDaddy API responded with non-OK status',
        details: text,
      });
    }

    const data = await response.json();

    res.json({
      success: true,
      status: 'connected',
      environment: process.env.GODADDY_ENVIRONMENT || 'OTE',
      base,
      probe: {
        endpoint: '/v1/domains/available',
        domain: testDomain,
        result: data,
      },
      lastChecked: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error checking GoDaddy status:', error);
    res.status(500).json({
      success: false,
      status: 'disconnected',
      message: 'Failed to connect to GoDaddy services'
    });
  }
});

export default router;
