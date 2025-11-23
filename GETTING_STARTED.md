# Getting Started Guide

## Welcome to Your New Restaurant Website! 🎉

This guide will help you set up and start using your new website in minutes.

## Step 1: Installation

Open your terminal/command prompt and run:

```bash
npm install
```

This will install all necessary dependencies.

## Step 2: Start the Development Server

```bash
npm run dev
```

Your website will be available at: `http://localhost:3000`

## Step 3: Create Your Admin Account

1. Open your browser and go to: `http://localhost:3000/auth/register`
2. Enter your email and password
3. Click "Create Account"
4. You'll be automatically redirected to the admin panel

## Step 4: Customize Your Website

### Change the Language
1. In the admin panel, click "Settings" in the sidebar
2. Select your preferred language from the dropdown
3. The website will immediately switch to that language
4. Click "Save Changes"

### Edit Homepage Content
1. Click "Homepage" in the sidebar
2. Edit the hero title, subtitle, and other text
3. Upload your own images using the "Upload Image" buttons
4. Click "Save Changes" when done

### Update What's On (Events)
1. Click "What's On" in the sidebar
2. Edit event titles, descriptions, and times
3. Add your Google Maps embed URL for location
4. Click "Save Changes"

### Manage Your Menu
1. Click "Menu" in the sidebar
2. Edit item names, descriptions, and prices
3. Update for all languages if needed
4. Click "Save Changes"

### Update Contact Information
1. Click "Contact" in the sidebar
2. Edit address, phone, email, and opening hours
3. Update social media links in `content.json` (for now)
4. Click "Save Changes"

## Step 5: Add Your Images

### Supported Image Formats
- JPEG/JPG
- PNG
- GIF
- WebP

### Recommended Image Sizes
- **Hero Background**: 1920x1080px or larger
- **Gallery Images**: 800x600px
- **Menu Items**: 400x300px
- **Event Images**: 1200x800px
- **About Section**: 800x600px

### How to Upload Images
1. Go to the section you want to edit in the admin panel
2. Click the "Upload Image" button
3. Select your image file
4. Wait for the upload to complete
5. Click "Save Changes"

## Step 6: Preview Your Changes

- After making changes, view them by:
  1. Opening a new browser tab
  2. Going to `http://localhost:3000`
  3. Navigating to the page you edited
  4. Refreshing to see your changes

## Common Tasks

### Change Business Name
1. Admin Panel → Settings
2. Edit "Business Name" field for each language
3. Save Changes

### Change Colors
1. Admin Panel → Settings
2. Click the color pickers for Primary, Secondary, and Background colors
3. Select your colors
4. Save Changes

### Add or Edit Menu Items
Currently, menu items are edited through the admin panel. To add new items:
1. Edit `content.json` file manually
2. Copy an existing menu item structure
3. Update the ID, name, description, and price
4. Restart the dev server

### Change Navigation Links
Navigation is automatically generated from your pages. Links are stored in `content.json` under the `navbar` section.

## Troubleshooting

### Port Already in Use
If you see an error that port 3000 is already in use:
```bash
# Kill the process using port 3000
# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

### Cannot Login
- Make sure you registered an account first
- Check that your email and password are correct
- Clear browser cache and cookies
- Try registering a new account

### Images Not Uploading
- Check file size (keep under 5MB)
- Ensure image format is supported (JPEG, PNG, GIF, WebP)
- Check that you're logged in
- Verify the `/public/uploads` folder exists

### Changes Not Appearing
- Make sure you clicked "Save Changes"
- Refresh your browser (Ctrl+F5 or Cmd+Shift+R)
- Check browser console for errors (F12)
- Restart the development server

## Important Files

- **content.json**: All your website content and translations
- **users.json**: Admin user accounts (keep secure!)
- **.env.local**: Configuration settings (never commit to git)
- **public/uploads/**: Your uploaded images

## Tips for Success

✅ **Do:**
- Save changes regularly
- Test on mobile, tablet, and desktop
- Keep content concise and engaging
- Use high-quality images
- Update content regularly
- Back up your content.json file

❌ **Don't:**
- Share your admin credentials
- Upload very large images (optimize first)
- Edit files directly unless you know what you're doing
- Delete the content.json file without backup

## Multi-Language Tips

- Edit content for all languages you want to support
- Some users prefer seeing content in their native language
- Keep translations consistent across all pages
- Test each language to ensure nothing is missing

## Next Steps

1. ✅ Complete initial setup
2. ✅ Add your branding (logo, colors, business name)
3. ✅ Upload all images
4. ✅ Write your content for all pages
5. ✅ Test all features
6. ✅ Review on mobile devices
7. ✅ Deploy to production (see README.md)

## Need Help?

- Check the main README.md for detailed documentation
- Review code comments in source files
- Contact your development team

---

**Enjoy your new website!** 🚀

Remember: No coding required - everything can be managed through the admin panel!

