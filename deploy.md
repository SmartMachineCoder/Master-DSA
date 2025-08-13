# 🚀 Deployment Guide

## 📦 Static Hosting (Frontend Only)

### **GitHub Pages**
1. Push to GitHub repository
2. Go to Settings → Pages
3. Select source branch (main)
4. Access at: `https://username.github.io/dsa-interview-app`

### **Netlify**
1. Connect GitHub repository
2. Build command: (leave empty)
3. Publish directory: `/`
4. Deploy automatically on push

### **Vercel**
1. Import GitHub repository
2. Framework preset: Other
3. Deploy with zero configuration

## 🗄️ Full Stack Deployment

### **Heroku (JSON Server)**
1. Create `Procfile`:
   ```
   web: npm start
   ```
2. Update `package.json`:
   ```json
   {
     "scripts": {
       "start": "json-server --watch db.json --port $PORT --host 0.0.0.0"
     }
   }
   ```
3. Deploy to Heroku
4. Update frontend API URL

### **Railway**
1. Connect GitHub repository
2. Add environment variables if needed
3. Deploy automatically

## 🔄 Database Migration

### **Supabase (Recommended)**
```sql
-- Create questions table
CREATE TABLE questions (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  topic TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  companies TEXT[],
  frequency TEXT,
  text TEXT NOT NULL,
  examples TEXT,
  correct_answer TEXT NOT NULL,
  keywords TEXT[],
  explanation TEXT NOT NULL,
  correct_code JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### **Firebase**
```javascript
// Initialize Firebase
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  // Your config
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
```

## 🌐 Environment Variables

Create `.env` file:
```
DATABASE_URL=your_database_url
API_BASE_URL=your_api_url
NODE_ENV=production
```

## 📊 Performance Optimization

### **Frontend**
- Minify CSS/JS files
- Compress images
- Enable gzip compression
- Use CDN for static assets

### **Database**
- Add database indexes
- Implement pagination
- Cache frequently accessed data
- Use connection pooling

## 🔒 Security

- Enable HTTPS
- Add CORS headers
- Validate all inputs
- Rate limit API endpoints
- Sanitize user data

## 📈 Monitoring

- Set up error tracking (Sentry)
- Monitor API performance
- Track user analytics
- Set up uptime monitoring

## 🔧 CI/CD Pipeline

### **GitHub Actions**
```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: npm install
      - run: npm test
      - name: Deploy to production
        run: npm run deploy
```

## 📱 Mobile Optimization

- Responsive design testing
- Touch-friendly interfaces
- Optimize for mobile performance
- Progressive Web App features

Choose the deployment option that best fits your needs and scale! 🚀