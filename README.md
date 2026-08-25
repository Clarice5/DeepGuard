# DeepGuard - Deepfake Video Detection System

A modern, minimal, and aesthetic frontend for a Deepfake Video Detection System built with HTML, CSS, and vanilla JavaScript.

## 🎯 Features

- **Modern Dark Theme**: Dark glassmorphism design with cool blue accents
- **User Authentication**: Login and Register modals with session management
- **Video Upload**: Drag-and-drop file upload with validation
- **Deepfake Detection**: Simulated AI analysis with animated loading
- **Results Display**: Authenticity scoring with fake frame highlights
- **3D CSS-Only Carousel**: Auto-rotating 4-image 3D carousel (no JS) that pauses on hover, sized for 16:9 images
- **Responsive Design**: Mobile-friendly interface
- **Smooth Animations**: CSS transitions and JavaScript animations

## 📁 Project Structure

```
/deepguard-frontend
│
├── index.html          # Main HTML file
├── styles.css          # CSS styles with dark theme
├── script.js           # JavaScript functionality
├── auth.sql            # Database schema for authentication
├── /assets
│   ├── README.md       # Image requirements
│   ├── logo.png        # DeepGuard logo (optional)
│   ├── sample1.jpg     # Carousel image 1
│   ├── sample2.jpg     # Carousel image 2
│   ├── sample3.jpg     # Carousel image 3
│   └── sample4.jpg     # Carousel image 4
└── /uploads            # Directory for uploaded files
```

## 🚀 Getting Started

1. **Clone or download** the project files
2. **Add sample images** to the `/assets` directory (see assets/README.md)
3. **Open `index.html`** in a web browser
4. **Test the features**:
   - Register a new account
   - Login with credentials
   - Upload a video file
   - Start analysis
   - View results

## 🎨 Design Features

### Visual Theme
- Background: `linear-gradient(135deg, #0d1117, #161b22, #21262d)`
- Accent: Gradient from `#2563eb` → `#3b82f6`
- Text: `#f0f6fc`
- Font: Inter (Google Fonts)

### Components
- **Navbar**: Fixed top bar with blur effect and glowing border
- **Home Section**: Hero content with particle animation + 3D 16:9 carousel
- **Dashboard**: Upload panel, analysis button, and results display
- **Carousel**: Revolving 4-photo display with smooth transitions
- **Modals**: Login and Register forms with slide-up animation
- **About/Contact**: Information sections with card layouts

## ⚙️ Functionality

### Authentication
- Simulated login/register system
- Session management with localStorage
- Form validation and error handling
- Smooth modal transitions

### File Upload
- Drag-and-drop support
- File type validation (MP4, AVI, MOV)
- File size validation (100MB limit)
- Preview and remove functionality

### Analysis Simulation
- Loading animation with neural scanner rings
- Random authenticity scoring (70% authentic, 30% deepfake)
- Results display with color-coded badges
- Fake frame thumbnails for deepfake detections

### Carousel
- CSS-only 3D rotateY ring, pauses on hover
- Slow, elegant rotation (~22s per revolution)
- 16:9 image frames, object-fit: cover (no distortion)
- Responsive: ~25vw desktop, ~60vw tablet, ~90vw phone; stacked on mobile

## 💾 Database Schema

The `auth.sql` file contains a comprehensive database schema including:

- **Users table**: Authentication data with security features
- **Sessions table**: Active session management
- **Analysis history**: User's video analysis records
- **Fake frame detections**: Detailed manipulation data
- **System settings**: Configuration parameters
- **Stored procedures**: Common database operations
- **Views**: Optimized queries for statistics

## 🔧 Customization

### Colors
Primary accents are blue. See usages in `styles.css` (buttons, links, glows).

### Carousel Images (Easy setup)
The carousel uses four images from `/assets` and 16:9 frames.

1) Replace files (keep names) or update `index.html` figures:
```
<figure><img src="assets/sample1.jpg" alt="..."></figure>
<figure><img src="assets/sample2.jpg" alt="..."></figure>
<figure><img src="assets/sample3.jpg" alt="..."></figure>
<figure><img src="assets/sample4.jpg" alt="..."></figure>
```

2) Recommended image sizes (16:9):
- 1280×720 (HD), 1600×900, or 1920×1080
- JPG/PNG/WebP supported

3) Aspect ratio and sizing are handled by CSS:
- `.carousel-3d-scene` controls size & speed via CSS variables:
```
.carousel-3d-scene {
  --count: 4;                   /* number of images */
  --size: clamp(220px, 25vw, 520px); /* width; desktop ~25vw */
  --radius: calc(var(--size) * 0.5); /* ring radius */
  --duration: 22s;              /* rotation period */
}
```
- Images are locked to 16:9 with `aspect-ratio: 16 / 9` and `object-fit: cover`.

4) To add/remove images:
- Adjust the number of `<figure>` blocks in `index.html`
- Update `--count` in `.carousel-3d-scene` to match

### File Upload Limits
Modify validation in `script.js`:
```javascript
const maxSize = 100 * 1024 * 1024; // 100MB
const allowedTypes = ['video/mp4', 'video/avi', 'video/quicktime'];
```

## 📱 Responsive Design

The interface adapts to different screen sizes:
- **Desktop**: ~25vw carousel centered under hero text
- **Tablet**: ~60vw carousel centered under hero text
- **Mobile**: ~90vw, stacked, horizontal scroll-snap fallback

## 🌐 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 📝 Notes

- This is a **frontend-only** implementation
- Authentication is **simulated** using localStorage
- File uploads are **not actually processed**
- Analysis results are **randomly generated**
- For production use, integrate with a backend API

## 🔒 Security Considerations

For production deployment:
- Implement proper password hashing (bcrypt, argon2)
- Add CSRF protection
- Use HTTPS for all communications
- Implement rate limiting
- Add input sanitization
- Use secure session management

## 📄 License

This project is provided as-is for educational and demonstration purposes.

---

**DeepGuard** - Protecting digital authenticity through advanced AI detection.