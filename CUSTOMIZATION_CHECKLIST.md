# 🚀 NIRMAVORA 2K26 - Quick Launch Checklist

Use this checklist to customize and launch your website quickly.

---

## ⚡ CRITICAL (Must Update Before Launch)

### 1. College Information
**File:** `index.html`

**Search and Replace (Ctrl + F):**
```
Find: [Your College Name]
Replace with: Your actual college name

Find: [Your College Address]
Replace with: Your actual address

Find: [City, State - PIN Code]
Replace with: Your city and pin code
```

**Location:** Lines ~900-920 (Location Section)

---

### 2. Google Form Integration
**File:** `index.html`

**Line ~850 - Button Link:**
```html
Find: https://forms.google.com/your-form-link
Replace with: YOUR_ACTUAL_GOOGLE_FORM_LINK
```

**Line ~870 - Embedded Form:**
```html
Find: https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true
Replace with: YOUR_ACTUAL_EMBEDDED_FORM_LINK
```

**How to Get Form Links:**
1. Open your Google Form
2. Click "Send" button (top right)
3. For button link: Copy the short URL
4. For embedded: Click "</>" tab → Copy iframe src URL

---

### 3. QR Code
**Required:** Generate and add QR code image

**Steps:**
1. Go to: https://www.qr-code-generator.com/
2. Enter your Google Form URL
3. Download PNG
4. Save as: `assets/images/qr-code.png`
5. Update HTML (line ~860)

**Replace:**
```html
<div class="qr-placeholder">
    <i class="fas fa-qrcode"></i>
    <p>QR Code</p>
    <small>Place QR code image in assets/images/qr-code.png</small>
</div>
```

**With:**
```html
<img src="assets/images/qr-code.png" alt="Registration QR Code" width="200" style="border-radius: 12px;">
```

---

### 4. Google Maps
**File:** `index.html` (Line ~905)

**Steps:**
1. Open Google Maps
2. Search for your college
3. Click "Share" → "Embed a map"
4. Copy the iframe code
5. Replace the src attribute in HTML

**Update:**
```html
<iframe src="PASTE_YOUR_GOOGLE_MAPS_EMBED_URL_HERE"
```

---

### 5. Contact Information
**File:** `index.html`

**Email Addresses (Multiple locations - use Find & Replace):**
```
Find: nirmavora2k26@college.edu
Replace with: your-actual-email@domain.com

Find: civil@college.edu
Replace with: civil-dept-email@domain.com
```

**Phone Numbers:**
```
Find: +91 98765 43210
Replace with: your-actual-number

Find: +91 XXXXX XXXXX
Replace with: actual coordinator numbers
```

**Locations to Update:**
- Hero section (~line 80)
- Contact section (~line 950)
- Footer (~line 1050)

---

## 🔴 HIGH PRIORITY (Should Update)

### 6. Office Bearers
**File:** `index.html` (Lines ~750-780)

**Replace placeholders:**
```html
<p class="bearer-name">[Name]</p>
```

**With actual names:**
```html
<p class="bearer-name">Dr. John Smith</p>
```

**Positions to fill:**
- Chief Patron (Principal)
- Patron (Dean)
- Convener (HoD Civil)
- Co-Convener (HoD Mechanical)

---

### 7. Event Coordinators
**File:** `index.html` (Lines ~800-850)

**Update all 12 coordinators:**
- 6 from Civil Engineering
- 6 from Mechanical Engineering

**Replace:**
```html
<h4>Coordinator 1</h4>
<p><i class="fas fa-phone"></i> +91 XXXXX XXXXX</p>
```

**With:**
```html
<h4>Rahul Kumar</h4>
<p><i class="fas fa-phone"></i> +91 98765 43210</p>
```

---

### 8. Social Media Links
**File:** `index.html` (Line ~1000)

**Update URLs:**
```html
<a href="https://instagram.com/your-handle" target="_blank">
<a href="https://linkedin.com/company/your-page" target="_blank">
<a href="https://twitter.com/your-handle" target="_blank">
<a href="https://facebook.com/your-page" target="_blank">
```

**Tips:**
- Remove links you don't use
- Add department or college handles
- Test all links work

---

## 🟡 MEDIUM PRIORITY (Recommended)

### 9. College Logo
**File:** Save as `assets/images/logo.png`

**Update HTML (Line ~30):**
```html
<div class="logo">
    <img src="assets/images/logo.png" alt="College Logo" height="40" style="margin-right: 10px;">
    <span class="logo-text">NIRMAVORA</span>
    <span class="logo-year">2K26</span>
</div>
```

---

### 10. Prizes & Awards (Optional)
If you want to add a prizes section:

**File:** `index.html` (Add after Evaluation section, line ~740)

```html
<section id="prizes" class="section prizes-section">
    <div class="container">
        <div class="section-header" data-aos="fade-up">
            <span class="section-tag">Recognition</span>
            <h2 class="section-title">Prizes & <span class="highlight">Awards</span></h2>
        </div>
        <div class="tracks-grid">
            <div class="track-card" data-aos="fade-up">
                <div class="track-icon track-1">
                    <i class="fas fa-trophy"></i>
                </div>
                <h3>Winner</h3>
                <div class="criteria-weight">₹50,000</div>
                <p>Cash prize + Certificate + Goodies</p>
            </div>
            <!-- Add more prize cards -->
        </div>
    </div>
</section>
```

---

## 🟢 LOW PRIORITY (Optional Enhancements)

### 11. Custom Favicon
**Create:** `favicon.ico` (16x16px icon)

**Add to HTML (Line ~15, in `<head>` section):**
```html
<link rel="icon" type="image/x-icon" href="favicon.ico">
```

---

### 12. Google Analytics (Track Visitors)
**Get Tracking ID:** https://analytics.google.com/

**Add to HTML (Before `</head>` tag):**
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

### 13. WhatsApp Contact Button (Optional)
**Add to HTML (before `</body>` tag):**
```html
<a href="https://wa.me/919876543210?text=Hi, I want to register for NIRMAVORA 2K26" 
   class="whatsapp-float" 
   target="_blank">
    <i class="fab fa-whatsapp"></i>
</a>
```

**Add to CSS:**
```css
.whatsapp-float {
    position: fixed;
    bottom: 100px;
    right: 30px;
    width: 60px;
    height: 60px;
    background: #25D366;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    color: white;
    box-shadow: 0 4px 15px rgba(37, 211, 102, 0.5);
    z-index: 999;
    transition: 0.3s;
}

.whatsapp-float:hover {
    transform: scale(1.1);
}
```

---

## ✅ PRE-LAUNCH TESTING

### Browser Testing
Test website on:
- [ ] Google Chrome
- [ ] Mozilla Firefox
- [ ] Microsoft Edge
- [ ] Safari (if available)

### Device Testing
- [ ] Desktop (1920x1080)
- [ ] Laptop (1366x768)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)

### Functionality Testing
- [ ] All navigation links work
- [ ] Smooth scrolling works
- [ ] Mobile menu opens and closes
- [ ] Google Form loads properly
- [ ] QR code displays correctly
- [ ] Google Maps displays
- [ ] All buttons are clickable
- [ ] Email links open mail client
- [ ] Phone links work on mobile
- [ ] Social media links open correctly
- [ ] Scroll-to-top button works
- [ ] No console errors (F12)

### Content Verification
- [ ] No spelling mistakes
- [ ] All names are correct
- [ ] All phone numbers are correct
- [ ] All email addresses are correct
- [ ] Event date is correct (19th Feb 2026)
- [ ] College address is complete
- [ ] All track descriptions are accurate

### Performance Check
- [ ] Page loads in < 3 seconds
- [ ] Images are compressed
- [ ] No broken links
- [ ] Website is responsive
- [ ] Animations are smooth

---

## 🚀 DEPLOYMENT

### Option 1: GitHub Pages (Free)
```bash
# In your project folder
git init
git add .
git commit -m "NIRMAVORA 2K26 website ready"
git branch -M main
git remote add origin https://github.com/yourusername/nirmavora2k26.git
git push -u origin main

# Go to GitHub → Settings → Pages → Deploy from main
```

### Option 2: Netlify (Easiest)
1. Go to https://app.netlify.com/drop
2. Drag your NIRMAVORA folder
3. Get instant link: `https://nirmavora2k26.netlify.app`
4. (Optional) Add custom domain

### Option 3: College Server
1. Get FTP credentials from IT department
2. Use FileZilla to connect
3. Upload all files to `public_html/nirmavora2k26/`
4. Access: `www.yourcollegedomain.edu/nirmavora2k26`

---

## 📊 POST-LAUNCH

### Share Your Website
- [ ] Share on college social media
- [ ] Email to all departments
- [ ] WhatsApp to student groups
- [ ] Post on notice boards
- [ ] Share in faculty groups

### Monitor
- [ ] Check registration form daily
- [ ] Respond to contact emails
- [ ] Track visitor count (if using analytics)
- [ ] Fix any reported issues

### Backup
- [ ] Save a copy on Google Drive
- [ ] Keep local backup
- [ ] Export registration data regularly

---

## 🆘 QUICK FIXES

### Website not loading?
- Clear browser cache (Ctrl + Shift + R)
- Check all file paths are correct
- Ensure all files are uploaded

### Forms not submitting?
- Verify Google Form is accepting responses
- Check form URL is correct
- Test form link in incognito mode

### Images not showing?
- Check file names match HTML (case-sensitive)
- Verify images are in correct folder
- Check image file formats (PNG/JPG)

### Mobile menu not working?
- Check JavaScript file is loaded
- Open browser console (F12) for errors
- Ensure main.js is in js/ folder

---

## 📞 Need Help?

**Common Issues:**
1. **Forgot to update something?** Use Ctrl+F to find placeholders
2. **Layout broken?** Check CSS file is loaded
3. **Animations not working?** Check internet (CDN libraries need connection)
4. **Form not embedding?** Use iframe code, not link

**Resources:**
- HTML/CSS Help: https://www.w3schools.com/
- Markdown Guide: https://www.markdownguide.org/
- Color Picker: https://htmlcolorcodes.com/
- Image Compression: https://tinypng.com/

---

## 🎉 COMPLETION CHECKLIST

**Before announcing the event:**
- [ ] All critical updates done (College, Form, QR, Maps, Contact)
- [ ] All high priority updates done (Team members, numbers)
- [ ] Website tested on 3+ devices
- [ ] Website deployed and accessible
- [ ] Registration form tested and working
- [ ] Contact emails tested and working
- [ ] Website link is shareable
- [ ] Backup copy saved
- [ ] Ready to share with students! 🚀

---

**Estimated Time:**
- Critical updates: 30-45 minutes
- High priority: 20-30 minutes
- Testing: 15-20 minutes
- **Total: 1-1.5 hours**

---

<div align="center">

**Good luck with NIRMAVORA 2K26!** 🎯

*Where Ideas Take Shape* ✨

</div>
