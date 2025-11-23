# Deployment Guide

This guide covers deploying your restaurant website to production.

## Pre-Deployment Checklist

Before deploying to production, ensure you have:

- [ ] Tested all features locally
- [ ] Updated all content in content.json
- [ ] Uploaded all required images
- [ ] Changed JWT_SECRET to a strong random value
- [ ] Created your admin account
- [ ] Tested on multiple devices (mobile, tablet, desktop)
- [ ] Verified all pages load correctly
- [ ] Checked all images are displaying
- [ ] Tested the contact form
- [ ] Reviewed all four languages (if using multi-language)

## Option 1: Deploy to Vercel (Recommended)

Vercel is the recommended platform for Next.js applications.

### Prerequisites
- GitHub, GitLab, or Bitbucket account
- Vercel account (free tier available)

### Steps

1. **Push Code to Git Repository**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

2. **Import Project to Vercel**
- Go to [vercel.com](https://vercel.com)
- Click "New Project"
- Import your Git repository
- Vercel will auto-detect Next.js

3. **Configure Environment Variables**
In Vercel dashboard, add these environment variables:
```
JWT_SECRET=your-super-secret-random-key-here
DEFAULT_ADMIN_EMAIL=admin@yourdomain.com
DEFAULT_ADMIN_PASSWORD=YourSecurePassword123!
NEXT_PUBLIC_API_URL=https://your-domain.vercel.app
```

4. **Deploy**
- Click "Deploy"
- Wait for build to complete
- Your site will be live at `https://your-project.vercel.app`

5. **Custom Domain (Optional)**
- Go to Project Settings → Domains
- Add your custom domain
- Update DNS records as instructed

### Vercel Deployment Commands
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

## Option 2: Deploy to Netlify

### Steps

1. **Create netlify.toml**
Create this file in your project root:
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

2. **Push to Git Repository**
```bash
git init
git add .
git commit -m "Initial commit"
git push
```

3. **Deploy on Netlify**
- Go to [netlify.com](https://netlify.com)
- Click "New site from Git"
- Choose your repository
- Build command: `npm run build`
- Publish directory: `.next`

4. **Set Environment Variables**
In Netlify dashboard → Site settings → Environment variables:
```
JWT_SECRET=your-super-secret-random-key-here
DEFAULT_ADMIN_EMAIL=admin@yourdomain.com
DEFAULT_ADMIN_PASSWORD=YourSecurePassword123!
```

5. **Deploy**
- Click "Deploy site"
- Your site will be live

## Option 3: Deploy to Traditional Server (VPS/Dedicated)

### Prerequisites
- Server with Node.js 18+ installed
- Domain name pointed to your server
- SSH access to your server

### Steps

1. **Connect to Your Server**
```bash
ssh user@your-server-ip
```

2. **Install Node.js** (if not installed)
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

3. **Install PM2** (Process Manager)
```bash
sudo npm install -g pm2
```

4. **Clone Your Repository**
```bash
cd /var/www
git clone YOUR_REPOSITORY_URL
cd your-project-name
```

5. **Install Dependencies**
```bash
npm install
```

6. **Create .env.local**
```bash
nano .env.local
```
Add your environment variables:
```
JWT_SECRET=your-super-secret-random-key-here
DEFAULT_ADMIN_EMAIL=admin@yourdomain.com
DEFAULT_ADMIN_PASSWORD=YourSecurePassword123!
NEXT_PUBLIC_API_URL=https://yourdomain.com
```

7. **Build the Application**
```bash
npm run build
```

8. **Start with PM2**
```bash
pm2 start npm --name "restaurant-website" -- start
pm2 save
pm2 startup
```

9. **Configure Nginx** (Recommended)
```bash
sudo nano /etc/nginx/sites-available/your-domain
```

Add this configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/your-domain /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

10. **Setup SSL with Let's Encrypt**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

## Post-Deployment Steps

### 1. Create Admin Account
- Visit `https://yourdomain.com/auth/register`
- Create your admin account
- Delete or disable the default admin credentials

### 2. Update Content
- Login to admin panel at `https://yourdomain.com/admin`
- Update all content with your actual business information
- Upload your images
- Configure your preferred language

### 3. Test Everything
- Test all pages
- Test admin panel functionality
- Test image uploads
- Test on mobile devices
- Test in all supported languages

### 4. Configure Backups

**For Vercel/Netlify:**
- Content is stored in Git repository
- Set up automatic commits for content changes
- Use a database for production (recommended)

**For VPS:**
```bash
# Create backup script
nano /home/user/backup-website.sh
```

Add:
```bash
#!/bin/bash
BACKUP_DIR="/home/user/backups"
PROJECT_DIR="/var/www/your-project"
DATE=$(date +%Y%m%d_%H%M%S)

mkdir -p $BACKUP_DIR
tar -czf $BACKUP_DIR/website_$DATE.tar.gz $PROJECT_DIR/content.json $PROJECT_DIR/users.json $PROJECT_DIR/public/uploads

# Keep only last 30 days of backups
find $BACKUP_DIR -type f -mtime +30 -delete
```

Make executable and schedule:
```bash
chmod +x /home/user/backup-website.sh
crontab -e
```

Add daily backup at 2 AM:
```
0 2 * * * /home/user/backup-website.sh
```

## Monitoring

### Set Up Monitoring
- Use Vercel Analytics (built-in for Vercel)
- Set up error tracking (Sentry, LogRocket)
- Monitor uptime (UptimeRobot, Pingdom)
- Set up alerts for downtime

### Performance Optimization
- Enable Vercel/Netlify CDN
- Compress images before upload
- Enable caching headers
- Use WebP format for images
- Minimize JavaScript bundle size

## Troubleshooting

### Build Fails
- Check Node.js version (must be 18+)
- Clear cache: `rm -rf .next node_modules && npm install`
- Check for TypeScript errors: `npm run lint`

### Environment Variables Not Working
- Ensure variables are set in hosting platform
- Restart deployment after adding variables
- Check variable names are correct (case-sensitive)

### Images Not Displaying
- Check image paths in content.json
- Verify uploads directory exists
- Check file permissions on server
- Ensure images were uploaded correctly

### Database Errors
- Verify content.json exists
- Check file permissions
- Ensure JSON is valid

## Security Best Practices

1. **JWT Secret**: Use a strong, random string (32+ characters)
2. **HTTPS**: Always use HTTPS in production
3. **Admin Credentials**: Change default credentials immediately
4. **Regular Updates**: Keep dependencies updated
5. **Backups**: Set up automatic backups
6. **Access Control**: Limit admin access to trusted users only
7. **Rate Limiting**: Consider adding rate limiting to API routes
8. **File Upload Limits**: Restrict file sizes and types

## Updating Your Live Site

### For Vercel/Netlify:
```bash
# Make changes locally
git add .
git commit -m "Update content"
git push

# Automatic deployment will trigger
```

### For VPS:
```bash
# Connect to server
ssh user@your-server

# Navigate to project
cd /var/www/your-project

# Pull latest changes
git pull

# Rebuild
npm run build

# Restart PM2
pm2 restart restaurant-website
```

## Support

If you encounter issues during deployment:
1. Check error logs in your hosting platform
2. Review this guide carefully
3. Check the main README.md
4. Contact your hosting provider support
5. Reach out to your development team

---

**Your website is now live!** 🎉

Remember to:
- Keep your admin credentials secure
- Regularly backup your content
- Monitor your website performance
- Update content regularly
- Keep the software updated

