# GitHub Digest

A full-stack application that provides curated GitHub activity updates via email subscriptions. Built with Next.js, Supabase, and email automation.

## 🚀 Features

- **Apple-inspired UI**: Clean, minimalistic signup page
- **Email Subscriptions**: Store subscriber emails in Supabase
- **GitHub Integration**: Fetch and parse GitHub timeline data
- **Email Automation**: Welcome emails and digest notifications
- **Scheduled Updates**: Daily/weekly automated digests via cron jobs
- **Full-stack Deployment**: Frontend on Vercel, Backend on Render

## 🏗️ Architecture

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Frontend  │────│   Backend   │────│  Supabase   │
│  (Vercel)   │    │  (Render)   │    │ (Database)  │
└─────────────┘    └─────────────┘    └─────────────┘
                          │
                   ┌─────────────┐
                   │   GitHub    │
                   │ Timeline API│
                   └─────────────┘
                          │
                   ┌─────────────┐
                   │    Email    │
                   │  Service    │
                   └─────────────┘
```

## 📁 Project Structure

```
gh-digest/
├── frontend/           # Next.js frontend (Vercel)
│   ├── app/
│   │   ├── page.tsx   # Apple-inspired signup page
│   │   ├── layout.tsx
│   │   └── globals.css
│   └── package.json
├── backend/            # Next.js API backend (Render)
│   ├── app/
│   │   └── api/
│   │       ├── subscribe/
│   │       ├── github/
│   │       ├── digest/
│   │       └── unsubscribe/
│   ├── lib/
│   │   ├── database.ts    # Supabase integration
│   │   ├── email.ts       # Email service
│   │   ├── github.ts      # GitHub API client
│   │   └── cron.ts        # Scheduled jobs
│   └── package.json
└── render.yaml         # Render deployment config
```

## 🛠️ Setup Instructions

### Prerequisites

1. **Supabase Account**: Create a project at [supabase.com](https://supabase.com)
2. **Gmail Account**: For SMTP email service (or use Resend)
3. **Vercel Account**: For frontend deployment
4. **Render Account**: For backend deployment

### Database Setup (Supabase)

1. Create a new Supabase project
2. Run this SQL in the Supabase SQL editor:

```sql
CREATE TABLE subscribers (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true
);

-- Add index for faster queries
CREATE INDEX idx_subscribers_email ON subscribers(email);
CREATE INDEX idx_subscribers_active ON subscribers(is_active);
```

### Environment Variables

#### Backend (.env.local)
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password

NODE_ENV=development
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NODE_ENV=development
```

### Local Development

1. **Install Dependencies**:
   ```bash
   # Backend
   cd backend && npm install
   
   # Frontend
   cd frontend && npm install
   ```

2. **Start Development Servers**:
   ```bash
   # Terminal 1 - Backend (runs on port 3001)
   cd backend && npm run dev
   
   # Terminal 2 - Frontend (runs on port 3000)
   cd frontend && npm run dev
   ```

3. **Test the Application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

## 🚀 Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_API_URL`: Your Render backend URL

### Backend (Render)

1. Use the included `render.yaml` for automatic deployment
2. Set environment variables in Render dashboard:
   - All Supabase credentials
   - Email service credentials

## 📧 Email Configuration

### Option 1: Gmail SMTP
1. Enable 2-factor authentication
2. Generate an App Password
3. Use your Gmail address and App Password

### Option 2: Resend (Alternative)
1. Sign up at [resend.com](https://resend.com)
2. Get API key
3. Update email service in `lib/email.ts`

## 🔄 API Endpoints

- `POST /api/subscribe` - Subscribe email
- `GET /api/github/timeline` - Fetch GitHub events
- `POST /api/digest` - Trigger manual digest
- `POST /api/unsubscribe` - Unsubscribe email

## ⏰ Automated Scheduling

- **Daily Digest**: Every day at 9:00 AM
- **Weekly Digest**: Every Monday at 9:00 AM

## 🔧 Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, TypeScript
- **Database**: Supabase (PostgreSQL)
- **Email**: Nodemailer (Gmail SMTP)
- **Scheduling**: node-cron
- **Deployment**: Vercel (Frontend) + Render (Backend)

## 🎨 Design Features

- Apple-inspired minimalistic design
- Responsive layout
- Smooth animations and transitions
- Clean typography (SF Pro Display/Inter)
- Subtle shadows and rounded corners

## 📝 License

MIT License - feel free to use this project as a foundation for your own applications.
