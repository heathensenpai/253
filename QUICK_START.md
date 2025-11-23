# ⚡ Quick Start Guide

## 🎯 Get Your Website Online in 15 Minutes!

### Before You Start
- [ ] You have the website files
- [ ] You have a computer with internet
- [ ] You can follow simple instructions

---

## 🚀 Super Quick Deployment (Recommended)

### Step 1: Choose Vercel (It's FREE!)
Why Vercel?
- ✅ Completely FREE
- ✅ No credit card needed
- ✅ No technical knowledge required
- ✅ Professional hosting (same as Fortune 500 companies)
- ✅ Automatic SSL/HTTPS
- ✅ Global fast servers

### Step 2: Create Accounts (5 minutes)
1. **GitHub Account** (if you don't have one)
   - Go to: https://github.com/signup
   - Enter email and create password
   - Verify email
   - Done! ✅

2. **Vercel Account**
   - Go to: https://vercel.com/signup
   - Click "Continue with GitHub"
   - Authorize Vercel
   - Done! ✅

### Step 3: Upload Code to GitHub (5 minutes)

**Easy Way - Using GitHub Desktop:**
1. Download: https://desktop.github.com
2. Install and sign in with GitHub
3. Click "Add" → "Create New Repository"
4. Name it: `my-restaurant-website`
5. Choose the folder with your website files
6. Click "Publish Repository"
7. Done! ✅

**OR use command line (if you know how):**
```bash
cd /path/to/your/website
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 4: Deploy to Vercel (5 minutes)

1. **Login to Vercel**
   - Go to: https://vercel.com/dashboard

2. **Import Project**
   - Click "New Project"
   - Find your repository: `my-restaurant-website`
   - Click "Import"

3. **Add Environment Variables**
   Click "Environment Variables" and add these:
   
   ```
   Name: JWT_SECRET
   Value: MySecretKey123456789ChangeThis!
   
   Name: DEFAULT_ADMIN_EMAIL  
   Value: admin@myrestaurant.com
   
   Name: DEFAULT_ADMIN_PASSWORD
   Value: MyPassword123!
   ```
   
   ⚠️ **IMPORTANT:** Change these to your own values!

4. **Click "Deploy"**
   - Wait 2-3 minutes
   - ✅ Your website is LIVE!

5. **Get Your URL**
   - You'll see: `my-restaurant-website.vercel.app`
   - Click to visit your live website!

---

## 🌐 Add Your Own Domain (Optional - 5 minutes)

### If You Own a Domain (e.g., myrestaurant.com)

1. **In Vercel Dashboard:**
   - Go to your project
   - Click "Settings" → "Domains"
   - Type your domain name
   - Click "Add"

2. **At Your Domain Registrar** (GoDaddy, Namecheap, etc.)
   
   Add these DNS records:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

3. **Wait 5-30 minutes**
   - DNS needs to update (called "propagation")
   - Check by visiting your domain

4. **Done!** ✅
   - Your website is now at: https://myrestaurant.com
   - Vercel automatically adds SSL (HTTPS)

---

## 👤 First Login

### Create Your Admin Account

1. **Visit:**
   ```
   https://your-website.vercel.app/auth/register
   ```
   (or your custom domain)

2. **Register:**
   - Enter your email
   - Create a strong password
   - Click "Create Account"

3. **Done!** You're now logged in to the admin panel

---

## ✏️ Edit Your Website

### Access Admin Panel

Visit: `https://your-website.com/admin`

### Change Language

1. Click "Settings" in sidebar
2. Select language (English, Turkish, Russian, German)
3. Click "Save Changes"

### Edit Homepage

1. Click "Homepage" in sidebar
2. Change hero title and subtitle
3. Upload your hero image
4. Edit about section
5. Click "Save Changes"
6. Visit your website to see changes!

### Update Menu

1. Click "Menu" in sidebar
2. Edit item names and prices
3. Update descriptions
4. Click "Save Changes"

### Add Events

1. Click "What's On" in sidebar
2. Edit event titles and times
3. Update descriptions
4. Add Google Maps URL
5. Click "Save Changes"

### Update Contact Info

1. Click "Contact" in sidebar
2. Change address, phone, email
3. Update opening hours
4. Click "Save Changes"

---

## 📊 Comparison: Which Hosting?

| Feature | Vercel ⭐ | CPanel Hosting | Windows VDS | Linux VDS |
|---------|----------|----------------|-------------|-----------|
| Works with this app? | ✅ YES | ❌ NO | ⚠️ Not recommended | ✅ YES |
| Setup difficulty | ⭐ Easy | ⛔ Doesn't work | 🔥 Very hard | 🔥 Hard |
| Cost | $0 FREE | N/A | $20-40/month | $5-15/month |
| SSL/HTTPS | ✅ Auto free | - | Manual | Manual |
| Speed | ⚡ Super fast | - | Depends | Depends |
| Management | ✅ None needed | - | You manage | You manage |
| Best for | Everyone! | - | - | Tech experts |

**👉 Recommendation: Use Vercel!**

---

## 💰 Costs

### With Vercel (Recommended)
- **Hosting:** $0 (FREE forever)
- **Domain:** ~$12/year (if you want custom domain)
- **SSL Certificate:** $0 (included free)
- **Total:** $0-12/year

### With Linux VDS (If you insist)
- **Server:** $5-15/month ($60-180/year)
- **Domain:** ~$12/year
- **SSL:** $0 (Let's Encrypt)
- **Your time:** Several hours setup + maintenance
- **Total:** $72-192/year

**💡 Tip:** Start with Vercel (free). If you outgrow it later, move to VDS.

---

## ❓ Common Questions

### Q: Is Vercel really free?
**A:** Yes! Their free tier is very generous and perfect for restaurants.

### Q: Can I use my GoDaddy/Bluehost hosting?
**A:** No, traditional CPanel hosting won't work. Use Vercel instead.

### Q: Do I need a credit card for Vercel?
**A:** No! The free tier requires no payment info.

### Q: Can I change hosting later?
**A:** Yes! You're not locked in. Your content is portable.

### Q: What if I mess up?
**A:** Can't break anything! Vercel keeps backups. Just redeploy.

### Q: Do I need to know coding?
**A:** No! Admin panel is code-free. Just fill in forms.

### Q: Will it work on mobile?
**A:** Yes! Fully responsive design works on all devices.

### Q: How do I backup my website?
**A:** Content is automatically backed up on GitHub. Your code is safe!

### Q: Can I have help?
**A:** Yes! See the detailed guides:
- [CUSTOMER_SETUP_GUIDE.md](CUSTOMER_SETUP_GUIDE.md) - Step by step
- [HOSTING_COMPARISON.md](HOSTING_COMPARISON.md) - Compare options
- [VDS_SETUP_GUIDE.md](VDS_SETUP_GUIDE.md) - If using VDS

---

## 🆘 Troubleshooting

### Website won't load after deployment
- ✅ Wait 5 minutes (deployment takes time)
- ✅ Check Vercel deployment logs
- ✅ Verify environment variables are set

### Can't login to admin
- ✅ Make sure you registered first at `/auth/register`
- ✅ Check email and password are correct
- ✅ Clear browser cookies
- ✅ Try incognito/private window

### Domain not working
- ✅ Wait 24 hours for DNS propagation
- ✅ Check DNS records are correct
- ✅ Try with and without "www"
- ✅ Clear browser cache

### Images won't upload
- ✅ Make sure you're logged in
- ✅ Check file size (under 5MB)
- ✅ Use supported format (JPG, PNG, GIF, WebP)
- ✅ Try different browser

---

## ✅ Checklist

After completing this quick start, you should have:

- [x] Website deployed to Vercel
- [x] Live URL (either Vercel URL or custom domain)
- [x] HTTPS/SSL working automatically
- [x] Admin account created
- [x] Logged into admin panel
- [x] Made first content edit
- [x] Saved changes successfully

**🎉 Congratulations! Your restaurant website is live!**

---

## 📚 Next Steps

1. **Customize Everything**
   - Upload your photos
   - Write your menu
   - Add your events
   - Update contact info

2. **Test on Mobile**
   - Check on your phone
   - Try on tablet
   - Test all pages

3. **Share Your Website**
   - Add to Google Business
   - Share on social media
   - Print QR codes
   - Tell customers!

4. **Learn More**
   - Read [CUSTOMER_SETUP_GUIDE.md](CUSTOMER_SETUP_GUIDE.md) for details
   - Check [FEATURES.md](FEATURES.md) for all features
   - Review [README.md](README.md) for technical info

---

## 🎯 Time Investment Summary

| Task | Time Required |
|------|---------------|
| Create accounts | 5 minutes |
| Upload to GitHub | 5 minutes |
| Deploy to Vercel | 5 minutes |
| **Total setup** | **15 minutes** |
| Add custom domain | +5 minutes |
| Customize content | 1-2 hours |
| Upload images | 30 minutes |
| **Ready for customers** | **~2-3 hours total** |

---

## 💪 You Can Do This!

This guide is designed for complete beginners. If you can:
- ✅ Use email
- ✅ Fill out forms
- ✅ Follow instructions

Then you can deploy this website! 🚀

**Need help?** Every step is documented. Take your time and follow along.

**Let's go!** 🎉

---

## 📞 Support

- **Setup Help:** [CUSTOMER_SETUP_GUIDE.md](CUSTOMER_SETUP_GUIDE.md)
- **Hosting Questions:** [HOSTING_COMPARISON.md](HOSTING_COMPARISON.md)
- **Technical Details:** [README.md](README.md)
- **Deployment Help:** [DEPLOYMENT.md](DEPLOYMENT.md)

**Start here:** Step 1 above ⬆️

