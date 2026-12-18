# 🚀 TechBasics Pro - Quick Setup Guide

## Get Started in 3 Minutes!

---

## ⚡ Quick Start

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Run the Platform
```bash
npm run dev
```

### 3️⃣ Open Browser
Click the link shown in terminal (usually http://localhost:5173)

### 4️⃣ Login
Use demo credentials:
- **Email:** student@techbasics.pro
- **Password:** student123

**That's it! You're ready to learn! 🎉**

---

## 📝 First Time Setup

### Prerequisites
- Node.js installed (v14 or higher)
- npm or yarn package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation Steps

```bash
# 1. Navigate to project folder
cd techbasics-pro

# 2. Install all dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open browser to the URL shown
# Usually: http://localhost:5173
```

---

## 🔐 Login Information

### Demo Account (Pre-configured)
```
Email: student@techbasics.pro
Password: student123
```

### Create Your Own Account
Use any email format and password (minimum 6 characters):
```
Email: yourname@example.com
Password: yourpassword123
```

> **Note:** This is a client-side demo. All credentials work for testing purposes.

---

## 🎯 What's Included

### ✅ 12 Complete Modules
1. Computer Basics
2. Internet & Browsing
3. Typing Skills
4. File Management
5. Security & Privacy
6. Email Communication
7. Creating Documents
8. PowerPoint & Presentations
9. Advanced Keyboard Shortcuts
10. Windows Tips & Tricks
11. Troubleshooting & Maintenance
12. Cloud Computing & Storage
13. MS Paint & Digital Art

### ✅ Learning Resources
- 60+ Video Tutorials
- 30+ Practice Websites
- 10+ Interactive Tools
- 120+ Exercises
- Progress Tracking

---

## 📂 Project Structure

```
techbasics-pro/
├── components/         # React components
│   ├── Login.tsx      # Login page
│   ├── Hero.tsx       # Home page
│   ├── ModuleGrid.tsx # Module selection
│   └── ...
├── data/              # Content & resources
│   ├── modules.ts     # All lessons
│   └── module-resources.ts # Videos & websites
├── styles/            # CSS styles
├── App.tsx            # Main application
└── ...
```

---

## 🛠️ Common Commands

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Testing
```bash
# Just open in browser and test manually
# No automated tests configured (yet!)
```

---

## 🎨 Customization

### Change Branding
Edit these files:
- `/components/Login.tsx` - Login page
- `/components/Hero.tsx` - Home page
- `/components/ModuleGrid.tsx` - Module page

### Add Content
Edit these files:
- `/data/modules.ts` - Add/edit lessons
- `/data/module-resources.ts` - Add videos/resources

### Modify Styles
Edit:
- `/styles/globals.css` - Global styles
- Tailwind classes in components

---

## 🌐 Deployment

### Build for Production
```bash
npm run build
```

This creates a `dist` folder with optimized files.

### Deploy To:

**Vercel (Recommended)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

**Netlify**
1. Drag & drop `dist` folder to Netlify
2. Or connect GitHub repo

**GitHub Pages**
1. Build project: `npm run build`
2. Push `dist` folder to gh-pages branch
3. Enable in repository settings

---

## 📱 Browser Requirements

### Supported Browsers:
- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile Safari (iOS)
- ✅ Chrome Mobile (Android)

### Not Supported:
- ❌ Internet Explorer (outdated)

---

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173 (or use different port)
npx kill-port 5173
npm run dev
```

### Dependencies Not Installing
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Login Not Working
- Check browser console for errors
- Clear browser local storage
- Try different browser
- Verify email format and password length

### Videos Not Playing
- Check internet connection
- Try different video link
- Ensure YouTube not blocked
- Use alternative video platform

---

## 💾 Data Storage

### Where is data stored?
- **Local Storage** - Browser storage
- **Key Names:**
  - `techbasics_auth` - Login status
  - `techbasics_email` - User email
  - `computerSkillsProgress` - Learning progress

### Clear All Data
Open browser console and run:
```javascript
localStorage.clear()
```
Then refresh the page.

---

## 📖 Documentation

### User Guides:
- `WELCOME.md` - Platform overview
- `QUICK_START_GUIDE.md` - How to use
- `LOGIN_FEATURE.md` - Login details

### Technical Docs:
- `README.md` - Complete documentation
- `IMPLEMENTATION_SUMMARY.md` - Technical details
- `FINAL_SUMMARY.md` - Project completion summary

---

## 🎓 Using the Platform

### For Students:
1. Login with credentials
2. Click "Start Learning"
3. Choose a module
4. Complete lessons
5. Watch videos
6. Do exercises
7. Track progress

### For Teachers:
1. Login to explore
2. Review all modules
3. Test exercises
4. Share login credentials
5. Monitor student progress
6. Provide guidance

---

## 🆘 Getting Help

### Check These First:
1. Read `README.md` for full documentation
2. Check browser console for errors
3. Verify all dependencies installed
4. Try clearing browser cache
5. Test in different browser

### Common Issues:

**Issue:** Can't see login page
**Fix:** Check URL, clear cache, restart server

**Issue:** Videos not loading
**Fix:** Check internet, try different video

**Issue:** Progress not saving
**Fix:** Check local storage, try different browser

**Issue:** Styles look broken
**Fix:** Rebuild project: `npm run build`

---

## ✨ Tips for Best Experience

### For Development:
- Use Chrome DevTools for debugging
- Test on mobile devices
- Check console for errors
- Use React DevTools extension

### For Users:
- Use latest browser version
- Good internet connection for videos
- Enable JavaScript
- Allow local storage

---

## 🎯 Next Steps

After setup is complete:

1. **Explore** - Try all features
2. **Customize** - Add your branding
3. **Test** - Verify everything works
4. **Deploy** - Put it online
5. **Share** - Invite students

---

## 📊 Quick Stats

**Setup Time:** 3 minutes
**Modules:** 12
**Lessons:** 40+
**Videos:** 60+
**Exercises:** 120+
**Status:** ✅ Ready

---

## 🎉 You're All Set!

**TechBasics Pro is ready to use!**

Commands to remember:
```bash
npm install       # First time only
npm run dev      # Every time you develop
npm run build    # When ready to deploy
```

Login and start learning:
```
Email: student@techbasics.pro
Password: student123
```

---

## 📞 Support

For issues or questions:
- Check documentation files
- Review code comments
- Search for error messages
- Test in different browser

---

**© 2025 TechBasics Pro**
**Empowering Digital Literacy for All**

**Happy Learning! 🚀📚💻**
