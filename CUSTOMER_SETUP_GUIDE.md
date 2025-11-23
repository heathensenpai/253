# Website Setup Guide for Customers

## Easy Deployment to Vercel (Recommended - FREE)

This guide will help you get your restaurant website online in under 10 minutes, without any technical knowledge!

### What You'll Need
- [ ] A GitHub account (free - we'll help you create one)
- [ ] A Vercel account (free)
- [ ] Your domain name (optional - you can use a free Vercel domain)

---

## Step 1: Create GitHub Account (5 minutes)

1. Go to [github.com](https://github.com)
2. Click "Sign Up"
3. Enter your email, create a password
4. Verify your email
5. Done! ✅

---

## Step 2: Upload Your Website to GitHub

### Option A: Let Your Developer Do This
Ask your developer to:
1. Create a GitHub repository
2. Push the website code
3. Share the repository link with you
4. Add you as a collaborator (so you can redeploy later)

### Option B: Do It Yourself (Simple)
1. Download GitHub Desktop from [desktop.github.com](https://desktop.github.com)
2. Install and sign in with your GitHub account
3. Click "Add" → "Create New Repository"
4. Name it "my-restaurant-website"
5. Choose the folder where your website files are
6. Click "Publish Repository"
7. Done! ✅

---

## Step 3: Deploy to Vercel (5 minutes)

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Click "Sign Up"
   - Choose "Continue with GitHub"
   - Authorize Vercel

2. **Import Your Project**
   - Click "New Project"
   - Select your repository "my-restaurant-website"
   - Click "Import"

3. **Configure Settings**
   Vercel will automatically detect Next.js. You need to add these environment variables:
   
   Click "Environment Variables" and add:
   ```
   JWT_SECRET = your-super-secret-random-key-123456789
   DEFAULT_ADMIN_EMAIL = your-email@example.com
   DEFAULT_ADMIN_PASSWORD = YourSecurePassword123!
   ```
   
   **Important:** Change these to your own secure values!

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your website is LIVE! 🎉

5. **Your Website URL**
   - You'll get a free URL like: `my-restaurant-website.vercel.app`
   - Click "Visit" to see your live website

---

## Step 4: Add Your Custom Domain (Optional)

### If You Already Own a Domain (e.g., myrestaurant.com)

1. **In Vercel Dashboard**
   - Go to your project
   - Click "Settings" → "Domains"
   - Enter your domain name
   - Click "Add"

2. **Configure Your Domain DNS**
   
   Vercel will show you what to add. You need to add these records at your domain registrar (GoDaddy, Namecheap, etc.):

   **Option A: Using A Record (Recommended)**
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

   **Option B: Using CNAME (Alternative)**
   ```
   Type: CNAME
   Name: @
   Value: cname.vercel-dns.com
   ```

3. **Wait for DNS Propagation**
   - Usually takes 5-10 minutes
   - Can take up to 24 hours in rare cases
   - Vercel will automatically issue SSL certificate (HTTPS)

4. **Done!** Your website is now at `www.myrestaurant.com` ✅

---

## Step 5: Create Your Admin Account

1. Visit your website: `https://yourdomain.com/auth/register`
2. Enter your email and password
3. Click "Create Account"
4. You're now logged into the admin panel!

---

## Step 6: Customize Your Website

1. **Access Admin Panel**
   - Go to `https://yourdomain.com/admin`
   - Login with your credentials

2. **Change Language**
   - Click "Settings" in sidebar
   - Select your language (English, Turkish, Russian, or German)
   - Click "Save Changes"

3. **Edit Homepage**
   - Click "Homepage" in sidebar
   - Change title, subtitle, description
   - Upload your images
   - Click "Save Changes"

4. **Update Menu**
   - Click "Menu" in sidebar
   - Edit item names, prices, descriptions
   - Click "Save Changes"

5. **Add Events**
   - Click "What's On" in sidebar
   - Edit event details
   - Add your Google Maps location
   - Click "Save Changes"

6. **Update Contact Info**
   - Click "Contact" in sidebar
   - Add your phone, email, address
   - Update opening hours
   - Click "Save Changes"

---

## Common Domain Registrars DNS Setup

### GoDaddy
1. Login to GoDaddy
2. Go to "My Products" → "Domains"
3. Click "DNS" next to your domain
4. Click "Add" to add new records
5. Add the A and CNAME records from Vercel
6. Save

### Namecheap
1. Login to Namecheap
2. Go to "Domain List"
3. Click "Manage" next to your domain
4. Go to "Advanced DNS"
5. Add new records
6. Add the A and CNAME records from Vercel
7. Save

### Cloudflare
1. Login to Cloudflare
2. Select your domain
3. Go to "DNS"
4. Add the A and CNAME records from Vercel
5. Make sure "Proxy status" is OFF (gray cloud)
6. Save

---

## Updating Your Website Content

### To Update Content (No Deployment Needed!)
1. Login to admin panel
2. Make your changes
3. Click "Save Changes"
4. Refresh your website - changes are live!

### To Update Code/Features (Requires Redeployment)
If your developer makes changes to the code:
1. They push changes to GitHub
2. Vercel automatically redeploys (2-3 minutes)
3. Your website updates automatically

---

## Costs Breakdown

### Free Option (Perfect for Most Restaurants)
- **Vercel Hosting**: FREE
- **SSL Certificate**: FREE (automatic)
- **Bandwidth**: FREE (unlimited)
- **Deployments**: FREE (unlimited)
- **Custom Domain DNS**: FREE
- **Total**: $0/month + domain name cost (~$12/year)

### Paid Option (For High Traffic)
- **Vercel Pro**: $20/month
  - More bandwidth
  - Advanced analytics
  - Priority support
  - Better performance
- **Domain Name**: ~$12/year
- **Total**: ~$20/month

### Domain Name Costs (Annual)
- .com: $12-15/year
- .net: $12-15/year
- .restaurant: $30-40/year
- .cafe: $30-40/year
- .bar: $30-40/year

---

## Troubleshooting

### Website Not Showing After Deployment
- Wait 5 minutes for initial deployment
- Check Vercel deployment logs for errors
- Ensure environment variables are set correctly

### Domain Not Working
- Wait up to 24 hours for DNS propagation
- Double-check DNS records match Vercel's requirements
- Try accessing with and without "www"
- Clear your browser cache

### Can't Login to Admin Panel
- Make sure you registered an account first
- Check that you're using the correct email/password
- Clear browser cookies
- Try incognito/private browsing mode

### Images Not Uploading
- Check file size (should be under 5MB)
- Use supported formats: JPEG, PNG, GIF, WebP
- Make sure you're logged in
- Try a different browser

### Changes Not Appearing
- Click "Save Changes" in admin panel
- Refresh the page (Ctrl+F5 or Cmd+Shift+R)
- Clear browser cache
- Wait a few seconds

---

## Support Contacts

### For Website Content/Admin Panel Issues
Contact your website developer/support team

### For Vercel/Hosting Issues
- Vercel Support: support@vercel.com
- Vercel Documentation: vercel.com/docs

### For Domain Issues
Contact your domain registrar (GoDaddy, Namecheap, etc.)

---

## Important Security Tips

1. **Change Default Password**
   - After first login, go to Settings
   - Create a strong password (12+ characters)
   - Use mix of letters, numbers, symbols

2. **Keep Credentials Safe**
   - Don't share admin login
   - Use password manager (LastPass, 1Password)
   - Never use admin password elsewhere

3. **Regular Backups**
   - Your content is automatically backed up on GitHub
   - Download content.json monthly as backup
   - Keep copy of original files

4. **Update Regularly**
   - Check for updates from your developer
   - Keep content fresh and current
   - Update menu prices regularly

---

## Next Steps

✅ Website deployed and live  
✅ Custom domain connected  
✅ Admin account created  
✅ Content customized  
✅ Images uploaded  

**Congratulations! Your restaurant website is ready!** 🎉

### Marketing Your New Website

1. **Add to Google Business Profile**
   - Add website URL to your Google listing

2. **Social Media**
   - Share website link on Instagram, Facebook
   - Add to Instagram bio

3. **Print Materials**
   - Add website to menus
   - Include on business cards
   - Add to signage

4. **QR Code**
   - Generate QR code for your website
   - Place on tables, receipts, windows

---

**Need help?** Contact your website developer or support team.

**Enjoy your new website!** 🚀

