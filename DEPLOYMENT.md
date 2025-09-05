# Deployment Instructions

## 📋 Prerequisites

Before deploying, ensure you have:

1. **Supabase Account & Project**
   - Create account at [supabase.com](https://supabase.com)
   - Create a new project
   - Note down Project URL and API Keys

2. **Gmail Account** (for email)
   - Enable 2-factor authentication
   - Generate App Password for application use

3. **Vercel Account** (for frontend)
   - Create account at [vercel.com](https://vercel.com)
   - Connect your GitHub account

4. **Render Account** (for backend)
   - Create account at [render.com](https://render.com)
   - Connect your GitHub account

## 🗄️ Database Setup (Supabase)

1. **Open Supabase Dashboard**
   - Go to your project dashboard
   - Navigate to "SQL Editor"

2. **Run Database Schema**
   - Copy the contents of `database.sql`
   - Paste and execute in the SQL Editor
   - This creates the `subscribers` table with proper indexes and security

3. **Get Connection Details**
   - Go to Settings → API
   - Copy:
     - Project URL
     - `anon` key
     - `service_role` key (keep secret!)

## 🚀 Backend Deployment (Render)

### Method 1: Using render.yaml (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Render**
   - Go to [render.com](https://render.com)
   - Click "New +" → "Blueprint"
   - Connect your GitHub repository
   - Render will automatically detect `render.yaml`

3. **Set Environment Variables**
   - In Render dashboard, go to your service
   - Add these environment variables:
     ```
     SUPABASE_URL=your_supabase_project_url
     SUPABASE_ANON_KEY=your_supabase_anon_key
     SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
     EMAIL_USER=your_gmail_address
     EMAIL_PASS=your_gmail_app_password
     NODE_ENV=production
     ```

### Method 2: Manual Setup

1. **Create Web Service**
   - Click "New +" → "Web Service"
   - Connect GitHub repository
   - Select the `backend` folder as root directory

2. **Configure Build Settings**
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Environment: Node.js

3. **Add Environment Variables** (same as above)

## 🌐 Frontend Deployment (Vercel)

### Method 1: Vercel CLI (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy from Frontend Directory**
   ```bash
   cd frontend
   vercel
   ```

3. **Follow Prompts**
   - Login to Vercel
   - Confirm project settings
   - Set environment variables when prompted

### Method 2: GitHub Integration

1. **Connect Repository**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

2. **Configure Project**
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `.next`

3. **Set Environment Variables**
   ```
   NEXT_PUBLIC_API_URL=https://your-render-backend-url.onrender.com
   ```

## 🔧 Environment Configuration

### Backend Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `SUPABASE_URL` | Your Supabase project URL | `https://xxx.supabase.co` |
| `SUPABASE_ANON_KEY` | Supabase anonymous key | `eyJ...` |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | `eyJ...` |
| `EMAIL_USER` | Gmail address | `your-email@gmail.com` |
| `EMAIL_PASS` | Gmail app password | `abcd efgh ijkl mnop` |
| `NODE_ENV` | Environment | `production` |

### Frontend Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `https://your-app.onrender.com` |

## 📧 Email Setup (Gmail)

1. **Enable 2-Factor Authentication**
   - Go to Google Account settings
   - Security → 2-Step Verification
   - Turn on 2-factor authentication

2. **Generate App Password**
   - Security → 2-Step Verification
   - App passwords
   - Generate password for "Mail"
   - Use this password in `EMAIL_PASS`

## ✅ Testing Deployment

1. **Test Frontend**
   - Visit your Vercel URL
   - Try subscribing with a test email
   - Check browser console for errors

2. **Test Backend APIs**
   - Visit `https://your-render-url.onrender.com`
   - Test API endpoints:
     - `GET /api/github/timeline`
     - `POST /api/subscribe` (with email)

3. **Test Email Flow**
   - Subscribe with a real email
   - Check inbox for welcome email
   - Test digest trigger: `POST /api/digest`

## 🚨 Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure backend CORS is configured
   - Check `NEXT_PUBLIC_API_URL` in frontend

2. **Email Not Sending**
   - Verify Gmail app password
   - Check Gmail security settings
   - Try sending from terminal first

3. **Database Connection Issues**
   - Verify Supabase credentials
   - Check if SQL schema was applied
   - Ensure RLS policies are correct

4. **Build Failures**
   - Check Node.js version compatibility
   - Verify all dependencies are in package.json
   - Check build logs for specific errors

### Useful Commands

```bash
# Test backend locally
cd backend && npm run dev

# Test frontend locally
cd frontend && npm run dev

# Check backend API
curl https://your-render-url.onrender.com/api/github/timeline

# Test email subscription
curl -X POST https://your-render-url.onrender.com/api/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
```

## 🎯 Final Steps

1. **Update README**
   - Add your live URLs
   - Update any project-specific instructions

2. **Test Complete Flow**
   - Frontend signup → Backend API → Database → Email
   - Verify automated cron jobs are working

3. **Monitor & Maintain**
   - Check Render logs for backend health
   - Monitor Vercel deployments
   - Set up uptime monitoring if needed

🎉 **Congratulations!** Your GitHub Digest application is now live!
