# Images for DeepGuard Carousel (16:9)

This directory contains the images used by the 3D carousel on the home page.

## Required Images (default)

1. `sample1.jpg`
2. `sample2.jpg`
3. `sample3.jpg`
4. `sample4.jpg`

You can replace these files or add your own and update `index.html`.

## Optional Images:

5. **logo.png** - DeepGuard logo
   - Dimensions: 200x60px or similar
   - Content: DeepGuard brand logo
   - Format: PNG with transparency

## Recommended Specs

- Aspect ratio: 16:9 (e.g., 1280×720, 1600×900, 1920×1080)
- Formats: JPG, PNG, or WebP
- Subject matter: authentic/deepfake examples, dashboards, or relevant visuals
- Optimize for web (compression) to keep page light

## Image Sources

You can use placeholder images from:
- `https://picsum.photos/1280/720` (random 16:9)
- `https://via.placeholder.com/1280x720` (placeholder 16:9)
- Stock photo websites
- AI-generated images

## Notes

- The carousel displays `<img>` elements (not CSS backgrounds)
- Images are cropped with `object-fit: cover` to avoid distortion
- Rotation is CSS-only and pauses on hover; duration ~22s per revolution

