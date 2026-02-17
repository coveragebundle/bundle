# 📸 Image Integration Guide

## Overview
Your website now includes real imagery from Unsplash (a free stock photo service) related to cable, internet, WiFi, routers, and tech support.

---

## 🎨 Images Added to Website

### **Hero Section (Homepage)**
- **Background**: Network/technology visualization
- **URL**: `https://images.unsplash.com/photo-1451187580459-43490279c0fa`
- **Theme**: Digital network, connectivity, data visualization

### **Story/Why Independent Section**
Three editorial-style images:
1. **Image 1** - Business analytics/dashboard
   - URL: `https://images.unsplash.com/photo-1460925895917-afdab827c52f`
2. **Image 2** - Person working on laptop
   - URL: `https://images.unsplash.com/photo-1573164713714-d95e436ab8d6`
3. **Image 3** - Team collaboration
   - URL: `https://images.unsplash.com/photo-1551434678-e076c223a692`

### **How It Works Page - Process Steps**
Three circular illustrations:
1. **Step 1 (Reach Out)** - Customer support/headset
   - URL: `https://images.unsplash.com/photo-1516321318423-f06f85e504b3`
2. **Step 2 (Explain)** - Communication/conversation
   - URL: `https://images.unsplash.com/photo-1544197150-b99a580bb7a8`
3. **Step 3 (Guidance)** - Tech support/assistance
   - URL: `https://images.unsplash.com/photo-1556155092-8707de31f9c4`

### **Problem Cards Background Images**
Subtle background images for each issue type:
1. **Slow WiFi** - WiFi/connectivity
2. **Internet Outage** - Network problems
3. **Router Setup** - Router/modem equipment
4. **Cable TV** - Television/streaming
5. **Streaming Issues** - Video streaming

### **What Makes Us Different - Feature Icons**
Six icon images representing core values:
1. **Independent** - Business leadership
2. **Human Support** - Personal interaction
3. **Fast Response** - Speed/efficiency
4. **Transparent** - Clarity/honesty
5. **Flexible** - Adaptability
6. **Ongoing** - Continuous support

### **About Page - Values Section**
Six value icons with real photos:
1. **Independence** - Individual strength
2. **Transparency** - Clear communication
3. **Accessibility** - Team collaboration
4. **Reliability** - Dependability
5. **Empathy** - Human connection
6. **Excellence** - Achievement

### **Page Headers/Hero Sections**
All internal pages use network/tech backgrounds:
- URL: `https://images.unsplash.com/photo-1451187580459-43490279c0fa`

### **Conversion Footer**
- **Background**: Team collaboration workspace
- **URL**: `https://images.unsplash.com/photo-1519389950473-47ba0277781c`

### **Contact Section**
- **Background**: Professional workspace
- **URL**: `https://images.unsplash.com/photo-1557804506-669a67965ba0`

### **Mission Section (About Page)**
- **Background**: Team meeting/collaboration
- **URL**: `https://images.unsplash.com/photo-1522071820081-009f0129c71c`

### **Transparency Section**
- **Background**: Business professionals
- **URL**: `https://images.unsplash.com/photo-1557804506-669a67965ba0`

### **Issues Section**
- **Background**: Network/connectivity
- **URL**: `https://images.unsplash.com/photo-1558618666-fcd25c85cd64`

---

## 🔄 How to Replace Images

### **Method 1: Use Different Unsplash Images**
Replace the image URLs in `styles.css` with Unsplash search queries:

```css
/* Example: Search for "internet router" */
background-image: url('https://images.unsplash.com/photo-[ID]?w=1920&q=80');

/* Or use random images by search term */
background-image: url('https://source.unsplash.com/1920x1080/?internet,wifi');
```

**Popular search terms for this website:**
- `internet`, `wifi`, `router`, `modem`
- `network`, `connectivity`, `cable`
- `tech support`, `customer service`, `help desk`
- `team collaboration`, `business meeting`
- `technology`, `digital`, `data`

### **Method 2: Use Your Own Images**
1. Create an `images` folder in your website directory
2. Add your photos to this folder
3. Update URLs in `styles.css`:

```css
/* Change from: */
background-image: url('https://images.unsplash.com/...');

/* To: */
background-image: url('images/your-photo.jpg');
```

### **Method 3: Use Other Stock Photo Services**
- **Pexels**: `https://www.pexels.com`
- **Pixabay**: `https://www.pixabay.com`
- **Burst by Shopify**: `https://burst.shopify.com`
- **Unsplash**: `https://unsplash.com` (search for specific images)

---

## 📐 Recommended Image Sizes

| Section | Recommended Size | Format |
|---------|-----------------|--------|
| Hero backgrounds | 1920x1080px | JPG |
| Story images | 800x600px | JPG |
| Process step icons | 400x400px | JPG/PNG |
| Card backgrounds | 600x400px | JPG |
| Feature icons | 200x200px | JPG/PNG |
| Value icons | 200x200px | JPG/PNG |

---

## 🎯 Image Guidelines for Best Results

### **Do:**
✅ Use high-quality, modern images  
✅ Choose photos with people using technology naturally  
✅ Use abstract tech/network visualizations  
✅ Include diverse, friendly-looking people  
✅ Use bright, well-lit photography  
✅ Keep images relevant to internet/cable/tech support  

### **Don't:**
❌ Use stock call-center clichés  
❌ Use old, dated equipment photos  
❌ Use images of frustrated/angry people  
❌ Use generic corporate stock photos  
❌ Use images with visible brand logos (ISP providers)  
❌ Use low-resolution or blurry images  

---

## 🔍 Finding Specific Images on Unsplash

1. Go to [unsplash.com](https://unsplash.com)
2. Search for terms like:
   - "internet router setup"
   - "wifi connection"
   - "tech support team"
   - "customer service happy"
   - "network cables"
   - "home office internet"
3. Find an image you like
4. Click "Download" (it's free!)
5. Get the photo ID from the URL
6. Use format: `https://images.unsplash.com/photo-[ID]?w=1920&q=80`

---

## 🎨 Image Overlays

All background images use gradient overlays for better text readability:
- White overlay (0.88-0.95 opacity) for light backgrounds
- Colored overlays for story sections
- These are defined in the CSS `::before` pseudo-elements

**To adjust overlay opacity:**
```css
.section-name::before {
    background: rgba(255, 255, 255, 0.95); /* Change 0.95 to 0.90 for more image visibility */
}
```

---

## 📱 Mobile Optimization

All images are optimized for mobile with:
- Responsive sizing
- `background-attachment: fixed` for parallax (disabled on mobile)
- Appropriate compression (`q=80` in Unsplash URLs)

---

## ⚡ Performance Tips

1. **Compress images** before uploading your own:
   - Use TinyPNG.com or Squoosh.app
   - Target 100-200KB for backgrounds

2. **Use WebP format** for modern browsers:
   ```css
   background-image: url('image.webp');
   ```

3. **Lazy load images** below the fold (already implemented)

4. **Use CDN** for faster loading (Unsplash images use CDN automatically)

---

## 🎯 Image Licensing

### **Unsplash Images**
- ✅ Free to use commercially
- ✅ No attribution required (but appreciated)
- ✅ Can modify and use freely
- ❌ Don't sell unmodified images
- ❌ Don't use to create competing service

### **Your Own Images**
- Ensure you have rights to use them
- No copyright restrictions
- Consider model releases if using people

---

## 🛠️ Troubleshooting

**Images not loading?**
1. Check internet connection
2. Try a different browser
3. Clear browser cache
4. Verify image URLs are correct

**Images loading slowly?**
1. Reduce image quality parameter: `?q=60` instead of `?q=80`
2. Use smaller width: `?w=1200` instead of `?w=1920`
3. Consider self-hosting frequently used images

**Images look stretched?**
1. Check `background-size: cover;` is applied
2. Verify `background-position: center;` is set
3. Ensure parent container has defined height

---

## 📞 Need Help?

All images are configured in **styles.css**. Search for:
- `background-image: url(` - to find all image declarations
- `.story-image` - for story section images
- `.icon-` - for icon-specific images
- `.hero` - for hero section backgrounds

---

## 🎨 Color Overlay Examples

Want different overlay colors? Here are some presets:

```css
/* Blue tech overlay */
background: linear-gradient(135deg, 
    rgba(138, 209, 255, 0.9) 0%,
    rgba(185, 179, 248, 0.9) 100%);

/* Mint/green overlay */
background: linear-gradient(135deg, 
    rgba(166, 240, 198, 0.9) 0%,
    rgba(138, 209, 255, 0.9) 100%);

/* Coral/warm overlay */
background: linear-gradient(135deg, 
    rgba(255, 77, 77, 0.9) 0%,
    rgba(255, 107, 107, 0.9) 100%);
```

---

**Last Updated**: February 16, 2026  
**Total Images**: 30+ across the entire website  
**Source**: Unsplash.com (Free stock photos)
