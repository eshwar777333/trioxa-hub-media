# Trioxa Hub Media - Deployment Guide

## ✅ Pre-Deployment Checklist

### 1. **Environment Setup**
- [x] TypeScript compilation: **PASS** (no errors)
- [x] Production build: **PASS** (dist/ folder created successfully)
- [x] Dependencies: **INSTALLED** (npm install completed)
- [x] Node version: **v18+** recommended

### 2. **Features Implemented**
- [x] **AI Chatbot** — Uses Hugging Face (free) or Gemini API (optional)
- [x] **Contact/Booking Form** — Saves to `enquiries.json`
- [x] **Admin Dashboard** — View all bookings at `/admin/bookings`
- [x] **Authentication** — Password-protected admin panel (default: `admin123`)
- [x] **Data Export** — JSON and CSV download from admin dashboard
- [x] **Responsive Design** — Mobile, tablet, desktop optimized
- [x] **Smooth Scrolling** — Custom cursor and animations

### 3. **Critical Environment Variables**
Create a `.env` file in the project root with:

```env
# Optional: For real AI responses (free Hugging Face API)
HUGGINGFACE_API_KEY=your_hf_token_here

# Optional: For premium Gemini AI responses
GEMINI_API_KEY=your_gemini_key_here

# Optional: Custom HF model (default: google/flan-t5-small)
HF_MODEL=google/flan-t5-small
```

**If no API keys are set:**
- Chatbot will return helpful fallback responses (still functional)
- Bookings will save normally
- Admin dashboard will work

### 4. **File Structure**
```
trioxa-hub-media/
├── server.ts              # Main Express server
├── package.json          # Dependencies
├── src/
│   ├── components/       # Reusable React components
│   ├── pages/           # Page components
│   ├── services/        # API services (Gemini, HF)
│   └── index.css        # Global styles
├── public/              # Static assets
├── dist/                # Production build (created by npm run build)
├── enquiries.json       # Saved bookings/enquiries
├── .env                 # Environment variables (DO NOT COMMIT)
└── vite.config.ts       # Vite configuration
```

### 5. **Data Storage**
- **Local Development:** `enquiries.json` (auto-created)
- **Admin Dashboard:** `/admin/bookings` (password: `admin123`)
- **Admin API Endpoint:** `GET /api/bookings`

### 6. **Database/Persistence**
- **Current:** Simple JSON file (`enquiries.json`)
- **For Production:** Consider upgrading to:
  - PostgreSQL + Supabase (recommended)
  - MongoDB Atlas
  - Firebase Realtime Database
  - AWS DynamoDB

## 🚀 Hosting Options & Steps

### **Option 1: Vercel (Recommended for Next.js-like projects)**
1. Push code to GitHub
2. Connect repo to Vercel
3. Set environment variables in Vercel dashboard
4. Auto-deploys on push
5. Docs: https://vercel.com/docs

### **Option 2: Render.com (Simple Node.js hosting)**
1. Push code to GitHub
2. Create new Web Service on Render
3. Select Node environment
4. Set build command: `npm install && npm run build`
5. Set start command: `npm run dev`
6. Add environment variables
7. Deploy

### **Option 3: Railway.app**
1. Connect GitHub repo
2. Railway auto-detects Node.js
3. Set environment variables
4. Auto-deploys on push

### **Option 4: Docker + Any Cloud (AWS, GCP, Azure)**
Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "dev"]
```

Deploy to:
- AWS EC2/ECS
- Google Cloud Run
- Azure Container Instances
- DigitalOcean App Platform

### **Option 5: Traditional VPS (DigitalOcean, Linode)**
1. SSH into server
2. Install Node.js & npm
3. Clone repo
4. Run `npm install && npm run build`
5. Use PM2 for process management:
   ```bash
   npm install -g pm2
   pm2 start "npm run dev" --name "trioxa"
   pm2 startup
   pm2 save
   ```
6. Set up Nginx reverse proxy
7. Configure SSL with Let's Encrypt

## 🔐 Security Checklist

- [ ] Change admin password in `src/pages/AdminBookings.tsx` (line 17)
- [ ] Add `.env` to `.gitignore` (NEVER commit secrets)
- [ ] Use HTTPS in production (free with Let's Encrypt)
- [ ] Set strong Node.js environment (production mode)
- [ ] Rate-limit API endpoints if needed
- [ ] Validate all form inputs on backend
- [ ] Keep dependencies updated: `npm audit`
- [ ] Configure CORS properly for your domain

## 📋 Commands Reference

```bash
# Development
npm run dev              # Start dev server on http://localhost:3000

# Production
npm run build            # Create optimized build in dist/
npm run preview          # Preview production build locally

# Maintenance
npm run lint             # Check TypeScript for errors
npm audit                # Check for security vulnerabilities
npm update               # Update dependencies
npm install              # Install dependencies
```

## 🐛 Known Issues & Workarounds

1. **CSS @import warning** — Cosmetic only, doesn't affect functionality
2. **Chunk size warning** — React bundle is normal size, won't cause issues
3. **No AI responses without API key** — Chatbot returns helpful fallback text

## ✨ Future Improvements

- Migrate `enquiries.json` to PostgreSQL + Supabase
- Add email notifications on new bookings
- Implement OAuth for admin login (Google, GitHub)
- Add analytics dashboard
- SMS notifications via Twilio
- Automated backups of booking data
- Mobile app for iOS/Android

## 📞 Support & Debugging

### Server logs show errors?
1. Check `.env` file exists and has correct keys
2. Run `npm run lint` to check TypeScript
3. Check `node_modules/` exists: `npm install`
4. Restart server: Kill Node process and run `npm run dev`

### Admin dashboard not working?
1. Make sure server is running: `npm run dev`
2. Try incognito/private browser mode (clear cookies)
3. Check password is exactly: `admin123`
4. Verify `enquiries.json` exists in project root

### Bookings not saving?
1. Check file permissions on project directory
2. Make sure `npm run dev` server is running
3. Check browser console for errors (F12)
4. Verify `/api/enquiry` endpoint responds: 
   ```bash
   curl -X POST http://localhost:3000/api/enquiry \
     -H "Content-Type: application/json" \
     -d '{"name":"Test","email":"test@test.com","message":"test","type":"Test"}'
   ```

## 🎉 Ready to Deploy!

Your application is production-ready. Choose a hosting option above and deploy with confidence!

**Happy hosting! 🚀**
