# Certifications Setup Guide

## How to Add Your Certifications

### Step 1: Add Certificate Images
1. Save your certificate images in the `images/` folder
2. Name them clearly (e.g., `cert-ml-softron.jpg`, `cert-python.jpg`, etc.)
3. Recommended image format: JPG or PNG
4. Recommended size: 1920x1080 or similar aspect ratio

### Step 2: Update the HTML
Open `index.html` and find the `<section id="certifications">` section.

Replace the sample certification card with your actual certifications:

```html
<div class="certification-card" data-cert-image="images/your-cert-image.jpg">
    <div class="cert-image-container">
        <img src="images/your-cert-image.jpg" alt="Certification Name" class="cert-thumbnail">
        <div class="cert-overlay">
            <i class="fas fa-search-plus"></i>
            <span>Click to view</span>
        </div>
    </div>
    <div class="cert-content">
        <h3>Certification Name</h3>
        <p class="cert-issuer">Issuing Organization</p>
        <p class="cert-description">Brief description of what this certification covers</p>
        <span class="cert-date">Month Year</span>
    </div>
</div>
```

### Example Certifications to Add:

```html
<!-- Machine Learning Certification -->
<div class="certification-card" data-cert-image="images/cert-ml-softron.jpg">
    <div class="cert-image-container">
        <img src="images/cert-ml-softron.jpg" alt="ML Internship Certificate" class="cert-thumbnail">
        <div class="cert-overlay">
            <i class="fas fa-search-plus"></i>
            <span>Click to view</span>
        </div>
    </div>
    <div class="cert-content">
        <h3>Machine Learning Internship</h3>
        <p class="cert-issuer">Softron, Kolhapur</p>
        <p class="cert-description">Completed intensive training in Machine Learning, Computer Vision, and Facial Recognition systems using Python and OpenCV</p>
        <span class="cert-date">July 2022</span>
    </div>
</div>

<!-- Python Certification -->
<div class="certification-card" data-cert-image="images/cert-python.jpg">
    <div class="cert-image-container">
        <img src="images/cert-python.jpg" alt="Python Certificate" class="cert-thumbnail">
        <div class="cert-overlay">
            <i class="fas fa-search-plus"></i>
            <span>Click to view</span>
        </div>
    </div>
    <div class="cert-content">
        <h3>Python Programming</h3>
        <p class="cert-issuer">Coursera / University</p>
        <p class="cert-description">Comprehensive Python programming course covering data structures, algorithms, and application development</p>
        <span class="cert-date">Month Year</span>
    </div>
</div>
```

### Step 3: Features
- **Click to View**: Users can click on any certification card to view the full certificate image
- **Lightbox Modal**: Certificate opens in a beautiful full-screen modal
- **Close Options**: 
  - Click the X button
  - Click outside the image
  - Press ESC key
- **Responsive**: Works perfectly on mobile and desktop
- **Hover Effects**: Cards have smooth hover animations

### Step 4: Test
1. Add your certificate images to the `images/` folder
2. Update the HTML with your certification details
3. Open the portfolio in a browser
4. Click on a certification card to test the lightbox

## Tips:
- Use high-quality certificate images for best results
- Keep descriptions concise (1-2 sentences)
- Add certifications in chronological order (newest first)
- You can add as many certifications as you want - the grid will automatically adjust
