# Photo Gallery for TV Display

A beautiful, clean photo gallery website perfect for displaying your child's photos on a TV or any screen.

## Features

- ✨ Clean, elegant design with gradient background
- 🖼️ Responsive grid layout that adapts to any screen size
- 📺 Optimized for TV displays (4K/HD)
- 🔍 Click to view photos in fullscreen
- ⌨️ Keyboard navigation (arrow keys, ESC)
- 🎯 Touch/click navigation with arrows
- 🎨 Smooth hover animations
- 📱 Mobile-friendly

## Setup Instructions

1. **Add Your Photos:**
   - Create a folder named `photos` in the same directory as `index.html`
   - Add your photos to this folder (named `photo1.jpg`, `photo2.jpg`, etc.)
   - Supported formats: JPG, PNG, GIF

2. **Open the Gallery:**
   - Simply double-click `index.html` to open in your browser
   - Or right-click and choose "Open with" your preferred browser

3. **For TV Display:**
   - Open the website on a computer connected to your TV
   - Press F11 for fullscreen mode
   - Use a wireless keyboard/mouse or remote for navigation

## Adding More Photos

To add more photos, edit `index.html` and add more photo items in the gallery section:

```html
<div class="photo-item">
    <img src="photos/photo7.jpg" alt="Memory 7">
</div>
```

## Customization

- **Change colors:** Edit the gradient in `styles.css` (line 10)
- **Change grid size:** Adjust `minmax(300px, 1fr)` in `styles.css` (line 38)
- **Enable auto-slideshow:** Uncomment the slideshow code at the bottom of `script.js`

## Navigation

- **Click** any photo to view fullscreen
- **Arrow keys** or **click arrows** to navigate between photos
- **ESC key** or **click X** to close fullscreen view
- **Click background** to close fullscreen view

Enjoy your beautiful photo gallery! 📸
