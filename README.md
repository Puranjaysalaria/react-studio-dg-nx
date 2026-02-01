# 🐕 React Studio DG NX - Next-Gen 3D Interactive Portfolio

An **ultra-immersive**, mind-blowing 3D interactive portfolio website inspired by Dogstudio, featuring cutting-edge WebGL effects, custom shaders, and jaw-dropping animations.

![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react)
![Three.js](https://img.shields.io/badge/Three.js-Latest-black?style=for-the-badge&logo=three.js)
![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?style=for-the-badge&logo=vite)

## ✨ Features

### 🎨 Visual Effects
- **Post-Processing Pipeline**: Bloom, chromatic aberration, film grain, vignette
- **Glitch Effects**: Sporadic glitch transitions for cyberpunk aesthetic
- **Particle System**: 2000+ animated particles with color gradients
- **Custom Shaders**: Dynamic matcap material mixing with smooth transitions
- **Scanline Effect**: Retro CRT monitor aesthetic

### 🎮 Interactions
- **Custom Cursor**: Magnetic cursor with smooth follow and hover effects
- **Smooth Scroll**: Lenis-powered buttery smooth scrolling
- **3D Model Animation**: Animated dog model with scroll-triggered movements
- **Interactive Projects**: Hover over project titles to change model materials
- **Background Images**: Dynamic background switching on hover

### 🎵 Audio (Ready for Integration)
- **Sound Manager**: Integrated Howler.js for spatial audio
- **Event Sounds**: Hover, click, and transition sound hooks

### 🚀 Performance
- **Lazy Loading**: Suspense-based component loading
- **Optimized Rendering**: Efficient Three.js scene management
- **Memory Leak Prevention**: Proper cleanup of event listeners
- **Progressive Enhancement**: Mobile-first responsive design

### 📱 Responsive Design
- Fully responsive across all devices
- Mobile-optimized UI and interactions
- Adaptive 3D rendering

## 🛠️ Tech Stack

- **React 19.2** - Latest React with modern hooks
- **Three.js** - 3D graphics library
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for R3F
- **@react-three/postprocessing** - Post-processing effects
- **GSAP** - Animation library
- **Lenis** - Smooth scroll
- **Howler.js** - Audio management
- **Vite** - Lightning-fast build tool

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/Puranjaysalaria/react-studio-dg-nx.git

# Navigate to project directory
cd react-studio-dg-nx

# Install dependencies
npm install

# Run development server
npm run dev
```

## 🎯 Usage

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🎨 Customization

### Adding New Projects
Edit `src/App.jsx` to add new project entries:
```jsx
<div img-title="your-project" className="title">
  <small>2024 - ONGOING</small>
  <h1>Your Project Name</h1>
</div>
```

### Changing Materials
Modify matcap textures in `src/components/Dog.jsx`:
```javascript
const matcapConfig = {
  'your-project': mat1, // Change to your preferred matcap
}
```

### Adjusting Effects
Fine-tune post-processing in `src/components/Effects.jsx`:
```jsx
<Bloom intensity={0.5} /> // Adjust intensity
```

## 📁 Project Structure

```
react-studio-dg-nx/
├── public/
│   ├── models/          # 3D models
│   ├── matcap/          # Material capture textures
│   └── *.png            # Project images
├── src/
│   ├── components/
│   │   ├── Dog.jsx              # Main 3D model
│   │   ├── Loader.jsx           # Loading screen
│   │   ├── Cursor.jsx           # Custom cursor
│   │   ├── Particles.jsx        # Particle system
│   │   ├── Effects.jsx          # Post-processing
│   │   └── ScrollIndicator.jsx  # Scroll hint
│   ├── hooks/
│   │   └── useSmoothScroll.js   # Lenis integration
│   ├── utils/
│   │   └── soundManager.js      # Audio management
│   ├── App.jsx          # Main app component
│   ├── App.css          # Styling
│   └── main.jsx         # Entry point
└── package.json
```

## 🎬 Effects Breakdown

### Loader
- Glitch text effect with cyberpunk aesthetic
- Animated progress bar with glow
- Terminal-style console boot sequence
- Animated grid background

### Cursor
- Custom magnetic cursor with smooth easing
- Scale animation on hover
- Color transitions for different elements
- Mix-blend-mode for unique effect

### Particles
- 2000+ particles in spherical distribution
- Color gradient between cyan and magenta
- Rotation and pulse animations
- Additive blending for glow effect

### Post-Processing
- **Bloom**: Glowing highlights
- **Chromatic Aberration**: Color separation
- **Vignette**: Edge darkening
- **Noise**: Film grain texture
- **Glitch**: Sporadic distortion

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Credits

- Inspired by [Dogstudio](https://dogstudio.co/)
- Reference: [KPRverse](https://kprverse.com/)
- 3D Model: Custom dog model

## 🚀 What's Next?

- [ ] Add more 3D models and scenes
- [ ] Implement sound effects
- [ ] Add video textures
- [ ] Create portal transitions between sections
- [ ] Add more shader effects
- [ ] Implement WebXR for VR support

---

Made with ❤️ and lots of ☕ | **Push the boundaries of web design**
