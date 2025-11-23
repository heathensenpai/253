# Vercel Deployment Troubleshooting Guide

## ✅ Understanding npm Warnings vs Errors

### What You're Seeing Are WARNINGS (Not Errors)

If you see messages like:
```
npm warn deprecated inflight@1.0.6
npm warn deprecated rimraf@3.0.2
npm warn deprecated multer@1.4.5-lts.2
npm warn deprecated glob@7.2.3
npm warn deprecated eslint@8.57.1
```

**These are just warnings!** Your deployment will still work. ✅

### The Difference

**❌ ERROR** = Deployment fails, website won't work
```
Error: Cannot find module 'xyz'
Error: Build failed
Error: Syntax error
```

**⚠️ WARNING** = Just informational, website works fine
```
npm warn deprecated package@version
npm warn deprecated module is not supported
```

---

## 🎉 Your Deployment is Working!

If you see warnings but the build completes, your website is live and working perfectly!

### How to Check if Deployment Succeeded

1. **Look for Success Message**
   - Vercel will show "Build Completed" or "Deployment Ready"
   - You'll get a URL like: `your-site.vercel.app`

2. **Visit Your Website**
   - Click the URL provided by Vercel
   - Your website should load

3. **Test the Admin Panel**
   - Go to: `your-site.vercel.app/auth/register`
   - Create your account
   - Login and test the admin panel

---

## 🔧 Common Vercel Deployment Issues

### Issue 1: Build Fails with "Module Not Found"

**Error looks like:**
```
Error: Cannot find module '@/lib/auth'
Error: Module not found: Can't resolve 'xyz'
```

**Solution:**
1. Check that all files are committed to Git
2. Make sure all imports use correct paths
3. Verify tsconfig.json paths are correct
4. Push changes and redeploy

### Issue 2: Environment Variables Not Set

**Error looks like:**
```
TypeError: Cannot read property 'JWT_SECRET' of undefined
```

**Solution:**
1. Go to Vercel Dashboard → Your Project → Settings
2. Click "Environment Variables"
3. Add these required variables:
   ```
   JWT_SECRET = your-super-secret-key-change-this
   DEFAULT_ADMIN_EMAIL = admin@yourdomain.com
   DEFAULT_ADMIN_PASSWORD = YourPassword123!
   NEXT_PUBLIC_API_URL = https://your-site.vercel.app
   ```
4. Redeploy the project

### Issue 3: Pages Return 404 Errors

**Symptom:** Website loads but pages show 404

**Solution:**
1. Check that all page files are in correct locations:
   - `src/app/page.tsx` = homepage
   - `src/app/menu/page.tsx` = menu page
   - etc.
2. Verify files are committed to Git
3. Clear Vercel cache and redeploy

### Issue 4: Images Not Displaying

**Symptom:** Placeholder images show instead of real images

**Solution:**
1. Upload images through admin panel after deployment
2. Or add images to `public/uploads/` folder and commit
3. Make sure image paths in content.json are correct
4. Example: `/uploads/hero-bg.jpg`

### Issue 5: Admin Panel Shows "Unauthorized"

**Symptom:** Can't login to admin panel

**Solution:**
1. Make sure you registered first at `/auth/register`
2. Check environment variables are set correctly
3. Clear browser cookies and try again
4. Use incognito/private window to test

---

## 🚀 How to Redeploy After Fixing Issues

### Method 1: Automatic (Recommended)
```bash
git add .
git commit -m "Fix deployment issues"
git push
```
Vercel automatically redeploys when you push to Git!

### Method 2: Manual via Vercel Dashboard
1. Go to Vercel Dashboard
2. Find your project
3. Click "Deployments" tab
4. Click "Redeploy" on latest deployment
5. Choose "Use existing Build Cache" or not
6. Click "Redeploy"

### Method 3: Using Vercel CLI
```bash
vercel --prod
```

---

## 📊 Reading Vercel Build Logs

### Where to Find Logs
1. Go to Vercel Dashboard
2. Click on your project
3. Click "Deployments"
4. Click on the deployment
5. Click "Building" to see logs

### What to Look For

**✅ Good Signs:**
```
✓ Collecting page data
✓ Generating static pages
✓ Build Completed
✓ Deployment Ready
```

**⚠️ Warnings (OK):**
```
npm warn deprecated...
Warning: ...
```

**❌ Errors (Need Fixing):**
```
Error: ...
Failed to compile
Build failed
```

---

## 🔍 Debugging Checklist

If deployment fails, check these:

- [ ] All files committed to Git?
- [ ] package.json has no syntax errors?
- [ ] Environment variables set in Vercel?
- [ ] No TypeScript errors? (run `npm run lint`)
- [ ] All imports use correct paths?
- [ ] tsconfig.json is correct?
- [ ] No missing dependencies in package.json?
- [ ] Git repository is public or Vercel has access?

---

## ⚡ Quick Fixes for Common Errors

### Error: "Cannot find module"
**Fix:** Make sure the file exists and is committed to Git

### Error: "Build failed"
**Fix:** Run `npm run build` locally to see the error

### Error: "Out of memory"
**Fix:** Simplify build, or upgrade Vercel plan

### Error: "Timeout"
**Fix:** Build is taking too long, optimize or upgrade plan

### Error: "Permission denied"
**Fix:** Check Vercel has access to your Git repository

---

## 💡 Performance Tips

### Speed Up Deployments

1. **Enable Build Cache**
   - Vercel automatically caches builds
   - Subsequent deployments are faster

2. **Reduce Dependencies**
   - Only install packages you need
   - Remove unused imports

3. **Optimize Images**
   - Use WebP format
   - Compress before uploading
   - Use appropriate sizes

---

## 🆘 Still Having Issues?

### Upgrade Packages (If Warnings Persist)

We've already updated the packages in the latest version. If you still see warnings:

```bash
# Delete old dependencies
rm -rf node_modules package-lock.json

# Reinstall with latest versions
npm install

# Commit and push
git add .
git commit -m "Update dependencies"
git push
```

### Check Vercel Status
Visit: https://www.vercel-status.com/

If Vercel is having issues, wait and try again later.

### Contact Support

1. **Vercel Support**
   - Email: support@vercel.com
   - Discord: https://vercel.com/discord

2. **Check Documentation**
   - Vercel Docs: https://vercel.com/docs
   - Next.js Docs: https://nextjs.org/docs

3. **Ask Developer**
   - Provide full build logs
   - Share error messages
   - Include what you tried

---

## 📋 Deployment Success Checklist

After deployment, verify:

- [ ] Website loads at Vercel URL
- [ ] Can access homepage (/)
- [ ] Can access menu (/menu)
- [ ] Can access what's on (/whats-on)
- [ ] Can access contact (/contact)
- [ ] Can register new admin (/auth/register)
- [ ] Can login (/auth/login)
- [ ] Admin panel works (/admin)
- [ ] Can save content changes
- [ ] Can upload images
- [ ] All languages work
- [ ] Mobile responsive works
- [ ] Custom domain works (if configured)
- [ ] HTTPS works

---

## 🎓 Understanding the Build Process

### What Happens During Deployment

1. **Install Dependencies**
   ```
   npm install
   ```
   Downloads all packages (this is where warnings appear)

2. **Build Application**
   ```
   npm run build
   ```
   Compiles TypeScript, optimizes code

3. **Generate Static Assets**
   - Creates optimized pages
   - Generates images
   - Bundles JavaScript

4. **Deploy to CDN**
   - Uploads to global network
   - Configures routing
   - Enables SSL

5. **Success!**
   - Website is live
   - URL is ready

---

## 🔄 Rolling Back Failed Deployment

If a deployment breaks your website:

1. **Go to Vercel Dashboard**
2. Click "Deployments"
3. Find a working deployment (green checkmark)
4. Click "..." menu
5. Click "Promote to Production"
6. Your website is back to working state!

---

## 📈 Monitoring Your Website

### Enable Vercel Analytics (Optional)

1. Go to your project in Vercel
2. Click "Analytics" tab
3. Enable Real-Time Analytics
4. Monitor page views, performance, etc.

### Check Deployment Status

Vercel sends emails for:
- ✅ Successful deployments
- ❌ Failed deployments
- ⚠️ Warnings that need attention

---

## ✅ Summary

**Warnings are OK!** Your deployment is working if:
- ✅ Build completes
- ✅ Website loads
- ✅ You can register/login
- ✅ Admin panel works

**Only worry about ERRORS** that prevent deployment.

**Most common fix:** Add environment variables in Vercel Dashboard!

---

## 🎉 Your Website is Live!

If you followed this guide and your website is working:
- Share the URL with your customers
- Start customizing content in admin panel
- Enjoy your new website!

**Questions?** Check the other documentation files:
- [CUSTOMER_SETUP_GUIDE.md](CUSTOMER_SETUP_GUIDE.md)
- [HOSTING_COMPARISON.md](HOSTING_COMPARISON.md)
- [README.md](README.md)

