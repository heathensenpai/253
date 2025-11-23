# Multi-Language Restaurant Website

A fully editable, multi-language website built for bars, restaurants, and cafes. This modern, production-ready application features a powerful admin panel that allows clients to manage all content without writing any code.

## 🌟 Features

### Frontend
- **Multi-Language Support**: English, Turkish, Russian, German
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Modern UI**: Built with Tailwind CSS
- **Smooth Animations**: Lightweight fade-in and hover effects
- **Four Main Pages**:
  - Homepage (Hero, About, Features, Gallery)
  - What's On? (Events with Google Maps)
  - Menu (Categorized items with prices)
  - Contact (Form and business information)

### Admin Panel
- **Code-Free Content Editing**: Edit all text, images, and settings through forms
- **Language Management**: Switch website language instantly
- **Image Upload**: Easy image management with drag-and-drop
- **Live Preview**: See changes before publishing
- **Secure Authentication**: JWT-based login/register system

### Technical Features
- **Next.js 14**: Server-side rendering and API routes
- **TypeScript**: Type-safe code
- **JSON-Based Content**: Easy content management
- **File Upload**: Image upload functionality
- **Modular Components**: Reusable, maintainable code

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Configure Environment Variables**
Copy `.env.local` and update the values (especially JWT_SECRET for production):
```bash
JWT_SECRET=your-super-secret-key-here
DEFAULT_ADMIN_EMAIL=admin@restaurant.com
DEFAULT_ADMIN_PASSWORD=Admin123!
NEXT_PUBLIC_API_URL=http://localhost:3000
```

3. **Run Development Server**
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

4. **Create Admin Account**
- Visit `http://localhost:3000/auth/register`
- Create your admin account
- Login at `http://localhost:3000/auth/login`
- Access admin panel at `http://localhost:3000/admin`

## 📁 Project Structure

```
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── page.tsx           # Homepage
│   │   ├── whats-on/          # What's On page
│   │   ├── menu/              # Menu page
│   │   ├── contact/           # Contact page
│   │   ├── admin/             # Admin panel
│   │   ├── auth/              # Authentication pages
│   │   └── api/               # API routes
│   ├── components/            # Reusable components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── Hero.tsx
│   ├── contexts/              # React contexts
│   │   ├── LanguageContext.tsx
│   │   └── AuthContext.tsx
│   ├── lib/                   # Utility functions
│   │   ├── auth.ts           # Authentication utilities
│   │   ├── content.ts        # Content management
│   │   └── storage.ts        # User storage
│   └── styles/               # Global styles
│       └── globals.css
├── public/
│   └── uploads/              # Uploaded images
├── content.json              # Editable content
├── users.json               # User credentials
├── package.json             # Dependencies
└── README.md               # Documentation
```

## 🎨 Customization

### Editing Content
1. Login to admin panel at `/admin`
2. Select the section you want to edit
3. Modify text, upload images, change settings
4. Click "Save Changes"
5. View your changes on the live site

### Changing Language
1. Go to Admin Panel → Settings
2. Select your desired language
3. The website will display in the selected language
4. Edit content for each language separately

### Colors & Styling
- Edit colors in Admin Panel → Settings
- Primary Color (default: #FFD700 - Gold)
- Secondary Color (default: #333333 - Dark Gray)
- Background Color (default: #FFFFFF - White)

## 🌐 Deployment

### 📚 **IMPORTANT: Read These Deployment Guides First!**

We've created comprehensive deployment guides for different scenarios:

- **[HOSTING_COMPARISON.md](HOSTING_COMPARISON.md)** - Which hosting option should you choose?
- **[CUSTOMER_SETUP_GUIDE.md](CUSTOMER_SETUP_GUIDE.md)** - Easy setup guide for Vercel (RECOMMENDED)
- **[VDS_SETUP_GUIDE.md](VDS_SETUP_GUIDE.md)** - Complete VDS/VPS setup guide

### Quick Answer: What Hosting Do I Need?

#### ❌ **Does NOT Work With:**
- ❌ CPanel shared hosting (Bluehost, HostGator, etc.)
- ❌ Traditional PHP hosting
- ❌ WordPress hosting
- ❌ Windows Server (not recommended)

#### ✅ **Recommended Options:**

**🥇 Option 1: Vercel (BEST for 90% of users)**
- ✅ **FREE** for most use cases
- ✅ Zero configuration required
- ✅ Automatic SSL/HTTPS
- ✅ Global CDN included
- ✅ No server management
- ✅ Setup time: 10 minutes
- ✅ **[Follow CUSTOMER_SETUP_GUIDE.md](CUSTOMER_SETUP_GUIDE.md)**

**🥈 Option 2: Netlify (Alternative to Vercel)**
- ✅ Similar to Vercel
- ✅ FREE tier available
- ✅ Easy deployment

**🥉 Option 3: Linux VDS/VPS (For advanced users)**
- ⚠️ Requires technical knowledge
- ✅ Full server control
- ✅ Ubuntu 22.04 recommended (NOT Windows)
- ✅ Cost: $5-15/month
- ✅ Setup time: 1-2 hours
- ✅ **[Follow VDS_SETUP_GUIDE.md](VDS_SETUP_GUIDE.md)**

### Quick Vercel Deployment

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Deploy**
```bash
vercel
```

3. **Set Environment Variables**
In Vercel dashboard, add your environment variables:
- `JWT_SECRET`: Your secret key
- `DEFAULT_ADMIN_EMAIL`: Admin email
- `DEFAULT_ADMIN_PASSWORD`: Admin password

### Need More Help?

- **First time deploying?** → Read [CUSTOMER_SETUP_GUIDE.md](CUSTOMER_SETUP_GUIDE.md)
- **Comparing hosting options?** → Read [HOSTING_COMPARISON.md](HOSTING_COMPARISON.md)
- **Using VDS/VPS?** → Read [VDS_SETUP_GUIDE.md](VDS_SETUP_GUIDE.md)
- **Full technical details?** → Read [DEPLOYMENT.md](DEPLOYMENT.md)

## 🔒 Security

### Important Security Notes

1. **Change Default Credentials**: Always change the default admin credentials after first login
2. **JWT Secret**: Use a strong, random JWT_SECRET in production
3. **HTTPS**: Always use HTTPS in production
4. **File Upload**: Validate all uploaded files on the server
5. **Regular Updates**: Keep dependencies up to date

### Production Checklist

- [ ] Change JWT_SECRET to a strong random value
- [ ] Update default admin credentials
- [ ] Enable HTTPS
- [ ] Set up proper CORS policies
- [ ] Configure rate limiting
- [ ] Set up database backups (content.json, users.json)
- [ ] Monitor error logs
- [ ] Test all features thoroughly

## 📝 Content Management

### Content.json Structure
All website content is stored in `content.json`:
- **settings**: Business name, colors, logo
- **navbar**: Navigation links (multi-language)
- **homepage**: Hero, about, features, gallery
- **whatsOn**: Events and location
- **menu**: Categories and items with prices
- **contact**: Contact information and form labels
- **footer**: Footer content and links

### Multi-Language Support
Each text field in `content.json` contains translations:
```json
{
  "title": {
    "en": "Welcome",
    "tr": "Hoş Geldiniz",
    "ru": "Добро пожаловать",
    "de": "Willkommen"
  }
}
```

## 🛠️ Development

### Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm start           # Start production server

# Code Quality
npm run lint        # Run ESLint
```

### Adding New Languages

1. Edit `content.json` and add your language code to all text objects
2. Update `LanguageContext.tsx` type definitions
3. Add language option in Admin Panel settings

### Adding New Pages

1. Create new page in `src/app/[page-name]/page.tsx`
2. Add route to navbar in `content.json`
3. Add editing section in admin panel

## 📞 Support

For questions, issues, or feature requests:
- Check the documentation above
- Review the code comments
- Contact your development team

## 📄 License

This project is proprietary software developed for client use.

## 🙏 Credits

Built with:
- Next.js
- React
- TypeScript
- Tailwind CSS
- Lucide Icons
- JWT for authentication

---

**Version**: 1.0.0  
**Last Updated**: 2025  
**Status**: Production Ready ✅

## 🎯 Client Instructions

### First Time Setup

1. **Access Your Website**: Go to your website URL
2. **Create Admin Account**: Visit `/auth/register`
3. **Login**: Go to `/auth/login`
4. **Customize**: Edit all content in the admin panel
5. **Publish**: Save changes and view your live site

### Regular Content Updates

1. Login to admin panel
2. Click the section you want to edit (Homepage, What's On, Menu, Contact)
3. Edit text fields or upload new images
4. Click "Save Changes"
5. Your changes are live immediately!

### Tips for Best Results

- **Images**: Use high-quality images (recommended: 1920x1080 for hero)
- **Text**: Keep descriptions concise and engaging
- **Menu**: Update prices and items regularly
- **Events**: Keep the What's On page current with your events
- **Contact**: Ensure all contact information is accurate

### Getting Help

If you need assistance:
1. Check this README for common tasks
2. Contact your development team
3. All changes can be made without coding!

---

**Congratulations! Your website is ready to use.** 🎉

