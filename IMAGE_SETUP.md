# Image Ring Setup Instructions

The ImageRing component is now configured to display images in the 3D carousel. To complete the setup:

## Step 1: Save Images to Assets Folder
Save the following images to `src/assets/` with these exact filenames:

1. **mohanlal.jpg** - The Mohanlal portrait photo
   - Save to: `src/assets/mohanlal.jpg`

2. **alkor-media.jpg** - The Alkor Media School poster
   - Save to: `src/assets/alkor-media.jpg`

3. **titanic.jpg** - The Titanic scene
   - Save to: `src/assets/titanic.jpg`

## File Structure
After saving, your assets folder should look like:
```
src/assets/
├── hero.png
├── react.svg
├── vite.svg
├── mohanlal.jpg
├── alkor-media.jpg
└── titanic.jpg
```

## Step 2: Customize Network Links (Optional)
Edit `src/ImageRing.jsx` and update the URLs in the `images` array:
- LinkedIn, GitHub, Twitter, Email, Portfolio, Instagram, YouTube links

Once images are saved, reload your browser and the carousel will display all images in 3D!

## Features
- ✅ 3D rotating carousel with 10 items
- ✅ Drag to rotate left/right
- ✅ Image preview with smooth animations
- ✅ Social network links (emoji + icons)
- ✅ Glassmorphism design with your color scheme
