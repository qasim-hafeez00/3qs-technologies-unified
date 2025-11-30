# 3QS Technologies - Unified Application

A unified web application that combines all the separate page projects (Home, Services, Industries, About, Contact, and Blogs) into a single, navigable application.

## 🚀 Features

- **Single Page Application (SPA)** with client-side routing
- **Unified Navigation** across all pages
- **Consistent Design System** using Tailwind CSS and Radix UI
- **Responsive Design** for all devices
- **TypeScript** for type safety
- **Modern React** with hooks and functional components
- **Express.js Backend** with API endpoints
- **Database Ready** with Drizzle ORM and PostgreSQL

## 📁 Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── ui/        # shadcn/ui components
│   │   │   ├── UnifiedNavigation.tsx
│   │   │   └── UnifiedFooter.tsx
│   │   ├── pages/         # Page components
│   │   │   ├── HomeDesktop.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Industries.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Contact.tsx
│   │   │   └── Blogs.tsx
│   │   ├── sections/      # Page sections (from original projects)
│   │   ├── lib/           # Utility functions and configurations
│   │   ├── App.tsx        # Main application with routing
│   │   └── main.tsx       # Application entry point
│   ├── public/            # Static assets
│   └── index.html         # HTML template
├── server/                 # Backend Express.js server
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   └── vite.ts            # Vite development server setup
├── shared/                 # Shared code between frontend and backend
│   └── schema.ts          # Database schemas
├── package.json            # Dependencies and scripts
├── vite.config.ts          # Vite configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **Radix UI** for accessible components
- **Wouter** for client-side routing
- **React Query** for data fetching

### Backend
- **Express.js** with TypeScript
- **Drizzle ORM** for database operations
- **PostgreSQL** database
- **Passport.js** for authentication

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- PostgreSQL database (optional for development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd 3qs-technologies-unified
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Create .env file
   cp .env.example .env
   
   # Edit .env with your database credentials
   DATABASE_URL=postgresql://user:password@localhost:5432/3qs_technologies
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5000`

## 📱 Available Pages

- **Home** (`/`) - Landing page with company overview
- **Services** (`/services`) - Software development and digital marketing services
- **Industries** (`/industries`) - Industry-specific solutions
- **About** (`/about`) - Company information and statistics
- **Contact** (`/contact`) - Contact forms and consultation booking
- **Blogs** (`/blogs`) - Blog posts and content

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run check` - Type checking
- `npm run db:push` - Push database schema changes

### Adding New Pages

1. Create a new page component in `client/src/pages/`
2. Add the route in `client/src/App.tsx`
3. Update navigation in `client/src/components/UnifiedNavigation.tsx`
4. Add any new sections in `client/src/pages/sections/`

### Adding New API Endpoints

1. Add new routes in `server/routes.ts`
2. Update database schema in `shared/schema.ts` if needed
3. Run `npm run db:push` to update database

## 🎨 Design System

The application uses a consistent design system with:

- **Color Palette**: Primary blue (#0848c8), neutral grays, and white
- **Typography**: Roboto for headings, Inter for body text
- **Components**: Radix UI components with custom styling
- **Layout**: Responsive grid system with Tailwind CSS
- **Spacing**: Consistent spacing scale (8px base unit)

## 📊 Database Schema

The application includes schemas for:
- Users (authentication)
- Contacts (contact form submissions)
- Services (service offerings)
- Industries (industry solutions)
- Blogs (blog posts)

## 🚀 Deployment

### Production Build

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm run start
   ```

### Environment Variables

- `NODE_ENV=production` - Production mode
- `DATABASE_URL` - PostgreSQL connection string
- `PORT` - Server port (defaults to 5000)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Built with ❤️ by the 3QS Technologies team**
