# VPPRE - Virtual Power Plant Platform

A comprehensive virtual power plant and renewable energy trading platform built with Next.js 14, TypeScript, Prisma, and Stripe.

## Features

- 🌱 **Virtual Power Plant Management** - Aggregate and optimize distributed energy resources
- ⚡ **Energy Market Trading** - Access spot markets, balancing markets, and grid services
- 🔐 **Secure Authentication** - NextAuth with bcrypt password hashing
- 👥 **User Roles** - User and Admin dashboards with role-based access control
- 💳 **Stripe Subscriptions** - Three-tier pricing with integrated payment system
- 🌍 **20 Languages** - Multi-language support with next-intl
- 📊 **Analytics Dashboard** - Real-time monitoring and performance metrics
- 🎨 **Modern UI** - Responsive design with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, TailwindCSS
- **Backend**: Next.js API Routes, Server Actions
- **Database**: SQLite with Prisma ORM
- **Authentication**: NextAuth with JWT
- **Payments**: Stripe
- **Internationalization**: next-intl (20 languages)

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm 11.x or higher

### Installation

1. Install dependencies
```bash
npm install
```

2. The database is already set up with migrations and seeded with:
   - Admin account: `admin@vppre.com` / `@Abc123456`
   - Sample user: `user@example.com` / `password123`

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Default Credentials

### Admin Account
- Email: `admin@vppre.com`
- Password: `@Abc123456`

### Sample User Account
- Email: `user@example.com`
- Password: `password123`

## Available Pages

- `/` - Home page with hero section
- `/vpp` - Virtual Power Plant information
- `/producers` - Energy Producers
- `/markets` - Energy Markets
- `/technology` - Technology Platform
- `/insights` - Insights & Research
- `/pricing` - Pricing Plans with Stripe integration
- `/contact` - Contact form
- `/about` - About page
- `/login` - User login
- `/signup` - User registration
- `/dashboard` - User dashboard (protected)
- `/admin/login` - Admin login
- `/admin/dashboard` - Admin dashboard (protected)

## Pricing Plans

1. **Starter Plan** - $19/month
   - Basic renewable energy platform access
   - Limited analytics

2. **Professional Plan** - $49/month
   - Advanced energy analytics
   - Energy trading tools

3. **Enterprise Plan** - $99/month
   - Full virtual power plant features
   - Energy market automation tools
   - Priority support

## Supported Languages

English, Spanish, French, German, Italian, Portuguese, Dutch, Russian, Chinese, Japanese, Korean, Arabic, Hindi, Urdu, Turkish, Indonesian, Thai, Vietnamese, Polish, Swedish

## Environment Variables

The `.env` file is configured with:
- Database URL (SQLite)
- NextAuth configuration
- Stripe test API keys

## Security Features

- ✅ bcrypt password hashing
- ✅ JWT authentication
- ✅ Role-based access control
- ✅ Protected API routes
- ✅ Stripe webhook validation

## Database Schema

### Users
- Stores user accounts with role-based access

### Subscriptions
- Manages Stripe subscriptions and plans

### Payments
- Tracks payment history

### EnergyAssets
- User's registered energy resources

### AdminLogs
- Activity logs for admin actions

---

Built with ❤️ for a sustainable energy future
