# Image Assets Guide

This folder contains all images and visual assets for the NIRMAVORA 2K26 website.

## 📁 Required Images

### 1. QR Code (IMPORTANT)
**Filename:** `qr-code.png`
**Size:** 200x200px (minimum)
**Format:** PNG with transparent background

#### How to Generate:
1. Go to https://www.qr-code-generator.com/
2. Select "URL" type
3. Enter your Google Form link
4. Download as PNG
5. Save here as `qr-code.png`

---

### 2. College Logo (Optional)
**Filename:** `logo.png`
**Size:** 150x50px (recommended)
**Format:** PNG with transparent background

Place your college logo here and update the HTML to display it in the navigation.

---

### 3. Event Banner (Optional)
**Filename:** `banner.jpg` or `banner.png`
**Size:** 1920x600px (recommended)
**Format:** JPG (for photos) or PNG (for graphics)

You can add this as a background for the hero section.

---

### 4. Team Photos (Optional)
**Filename:** `team-member-1.jpg`, `team-member-2.jpg`, etc.
**Size:** 400x400px (square)
**Format:** JPG

Replace the icon placeholders with actual photos of office bearers and coordinators.

---

### 5. SDG Icons (Optional but Recommended)
Download official SDG icons from: https://www.un.org/sustainabledevelopment/news/communications-material/

**Filenames:**
- `sdg-2.png` - Zero Hunger
- `sdg-3.png` - Good Health
- `sdg-4.png` - Quality Education
- `sdg-6.png` - Clean Water
- `sdg-7.png` - Clean Energy
- `sdg-8.png` - Economic Growth
- `sdg-9.png` - Industry & Innovation
- `sdg-11.png` - Sustainable Cities
- `sdg-12.png` - Responsible Consumption
- `sdg-13.png` - Climate Action
- `sdg-16.png` - Peace & Justice

---

## 🎨 Image Optimization Tips

### Before Adding Images:

1. **Compress Images**
   - Use https://tinypng.com/ or https://squoosh.app/
   - Reduce file size by 50-70% without quality loss

2. **Correct Dimensions**
   - Don't upload 4000px images if you only need 400px
   - Resize before adding to website

3. **Correct Format**
   - Photos → JPG
   - Graphics/Logos → PNG
   - Icons → SVG (if possible)

4. **File Naming**
   - Use lowercase
   - Use hyphens, not spaces
   - Be descriptive: `event-banner.jpg` not `IMG_1234.jpg`

---

## 📋 Current Status

### Present in this folder:
- ❌ qr-code.png (TO BE ADDED - IMPORTANT)
- ❌ logo.png (Optional)
- ❌ banner.jpg (Optional)

### How to Add Images:

1. Save your image file in this folder
2. Update the HTML reference in `index.html`
3. Test that the image displays correctly

---

## 🔗 Updating HTML References

### Example 1: QR Code
**File:** `index.html` (around line 860)

```html
<!-- Replace this placeholder: -->
<div class="qr-placeholder">
    <i class="fas fa-qrcode"></i>
    <p>QR Code</p>
</div>

<!-- With this: -->
<img src="assets/images/qr-code.png" alt="Registration QR Code" width="200">
```

### Example 2: Logo
**File:** `index.html` (around line 30)

```html
<div class="logo">
    <img src="assets/images/logo.png" alt="College Logo" height="40">
    <span class="logo-text">NIRMAVORA</span>
    <span class="logo-year">2K26</span>
</div>
```

### Example 3: Team Photos
**File:** `index.html` (around line 750)

```html
<div class="bearer-image">
    <!-- Replace the icon -->
    <i class="fas fa-user-tie"></i>
    
    <!-- With an image -->
    <img src="assets/images/team-principal.jpg" alt="Principal Name">
</div>
```

---

## 🎯 Priority

1. **HIGH PRIORITY** - QR Code (needed for registration)
2. **MEDIUM PRIORITY** - College Logo (branding)
3. **LOW PRIORITY** - Team Photos, Banners (enhancement)

---

## ✅ Checklist

Before launching the website:

- [ ] QR Code image added and tested
- [ ] Images are compressed and optimized
- [ ] All images display correctly on mobile
- [ ] No broken image links
- [ ] Alt text added for accessibility
- [ ] Images load fast (< 2 seconds)

---

Need help? Contact the web development team.
