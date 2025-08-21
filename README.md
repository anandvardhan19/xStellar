# 🌌 Solar System Visualization

[![Streamlit App](https://static.streamlit.io/badges/streamlit_badge_black_white.svg)](https://share.streamlit.io)
[![Python 3.7+](https://img.shields.io/badge/python-3.7+-blue.svg)](https://www.python.org/downloads/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Made with Three.js](https://img.shields.io/badge/Made%20with-Three.js-blue.svg)](https://threejs.org/)

An interactive 3D solar system visualization available both as a standalone web application and a **Streamlit app**. Features Earth, other planets, and asteroids orbiting around the Sun with the latest astronomical discoveries. Built with Three.js and Python/Streamlit for educational and scientific exploration.

## 🚀 Try It Now!

### 📱 Streamlit Web App
[![Open in Streamlit](https://static.streamlit.io/badges/streamlit_badge_black_white.svg)](https://share.streamlit.io)

### 🌐 Live Demo
[**🔗 View Live Demo**](https://your-github-username.github.io/xStellar/) *(GitHub Pages)*

## 🚀 Two Ways to Experience

### 1. 📱 Streamlit Web App (Recommended)
**Professional web application with enhanced UI and educational features**

```bash
# Install dependencies
pip install -r requirements.txt

# Launch Streamlit app
streamlit run streamlit_app.py
```
Open `http://localhost:8501` for the full experience!

### 2. 🌐 Standalone HTML Version
**Direct 3D visualization for developers and embed use**

```bash
# Start local server
python3 -m http.server 8000
```
Open `http://localhost:8000` for the pure 3D experience!

## ✨ Features

### 🎯 Streamlit App Features
- **Rich Educational Interface**: Comprehensive sidebar with celestial body database
- **Interactive Controls**: Animation speed, view presets, and display options
- **Professional UI**: Modern design with metrics, facts, and learning resources
- **Responsive Layout**: Optimized for desktop and mobile viewing
- **Easy Deployment**: One-click deployment to Streamlit Cloud

### 🌌 3D Visualization Features
- **Realistic 3D Visualization**: All planets with accurate relative sizes and orbital distances
- **Comprehensive Asteroid System**: Main asteroid belt, Near-Earth asteroids, and Jupiter Trojans
- **Interactive Controls**: Click planets and asteroids to learn about them, control animation speed, and navigate in 3D space
- **Educational Content**: Detailed information about each celestial body when selected
- **Smooth Animations**: Realistic orbital speeds, planet rotations, and asteroid tumbling
- **Beautiful UI**: Modern glassmorphism design with space theme

## 🪐 Celestial Bodies Included

### Planets
- **Sun** - The center star of our solar system with realistic glow and pulsing
- **Mercury** - Closest to the Sun, small and fast
- **Venus** - Hottest planet with thick atmosphere
- **Earth** - Our home planet with life
- **Mars** - The red planet with the largest volcano
- **Jupiter** - Largest planet, gas giant with Great Red Spot
- **Saturn** - Famous for its ring system
- **Uranus** - Tilted planet with methane atmosphere
- **Neptune** - Windiest planet in the solar system

### Asteroids (Based on Latest Discoveries)

#### Main Belt Asteroids
- **1 Ceres** - Largest asteroid, classified as dwarf planet with possible subsurface ocean
- **4 Vesta** - Differentiated asteroid with metallic core
- **2 Pallas** - High inclination orbit, possible protoplanet remnant
- **10 Hygiea** - Fourth-largest, potentially qualifies as dwarf planet

#### Near-Earth Asteroids (NEAs)
- **99942 Apophis** - Potentially hazardous, close approach in 2029
- **101955 Bennu** - Visited by NASA's OSIRIS-REx mission

#### Asteroid Belt
- **800+ Small Asteroids** - Realistic distribution between Mars and Jupiter

#### Jupiter Trojans
- **Greek Trojans** - 200 asteroids at L4 Lagrange point (60° ahead of Jupiter)
- **Trojan Camp** - 180 asteroids at L5 Lagrange point (60° behind Jupiter)

## 🚀 Getting Started

### 🐍 Streamlit App (Recommended)

#### Prerequisites
- Python 3.7+ 
- pip package manager

#### Quick Start
```bash
# 1. Install dependencies
pip install streamlit streamlit-components-template

# 2. Launch the app
streamlit run streamlit_app.py

# 3. Open browser to http://localhost:8501
```

#### Advanced Setup
```bash
# Create virtual environment (recommended)
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install from requirements file
pip install -r requirements.txt

# Run with custom port
streamlit run streamlit_app.py --server.port 8502
```

### 🌐 Standalone HTML Version

#### Prerequisites
- Modern web browser with WebGL support
- Python 3 (for local server) or any HTTP server

#### Installation
```bash
# Start local server
python3 -m http.server 8000

# Alternative with Node.js
npx serve .

# Open browser to http://localhost:8000
```

## 🎮 Controls

- **Mouse**: Click and drag to rotate the camera view
- **Mouse Wheel**: Zoom in and out
- **Celestial Body Click**: Click on any planet or asteroid to see information
- **Play/Pause**: Toggle animation
- **Speed Controls**: Increase or decrease orbital speed
- **Reset View**: Return to default camera position

## 🔧 Technical Details

### Built With

#### Streamlit App Stack
- **Streamlit** - Web app framework for Python
- **streamlit.components.v1** - Custom HTML component integration
- **Python 3.7+** - Backend logic and app structure

#### 3D Visualization Stack  
- **Three.js** - 3D graphics library
- **WebGL** - Hardware-accelerated 3D rendering
- **HTML5 Canvas** - Graphics rendering surface
- **Vanilla JavaScript** - No frameworks, pure performance
- **CSS3** - Modern styling with animations

### Architecture

#### Streamlit App Structure
```
streamlit_app.py         # Main Streamlit application
├── UI Components        # Sidebar, metrics, educational content
├── HTML Integration     # Embedded 3D visualization
├── Configuration        # Theme, layout, responsive design
└── Educational Content  # Facts, data, learning resources
```

#### Core Visualization
```
├── index.html          # Main HTML file
├── style.css           # Styles and responsive design  
├── script.js           # Main application logic
├── requirements.txt    # Python dependencies
└── .streamlit/         # Streamlit configuration
    └── config.toml
```

### Key Components

1. **Scene Setup**: Three.js scene with camera, lighting, and controls
2. **Planet Generation**: Dynamic creation of planets with realistic data
3. **Asteroid Systems**: Main belt, NEAs, and Trojan asteroids with realistic distributions
4. **Orbit System**: Mathematical calculation of planetary and asteroid orbits
5. **User Interaction**: Mouse controls and UI event handling for all celestial bodies
6. **Animation Loop**: Smooth rendering with requestAnimationFrame including asteroid tumbling

## 📊 Planetary Data

The visualization uses scaled astronomical data:

| Planet  | Radius | Distance | Orbital Speed | Color |
|---------|---------|----------|---------------|-------|
| Sun     | 15.0    | 0        | 0             | Yellow |
| Mercury | 0.8     | 25       | 4.74          | Gray-Brown |
| Venus   | 1.2     | 35       | 3.50          | Yellow-Orange |
| Earth   | 1.3     | 45       | 2.98          | Blue |
| Mars    | 1.0     | 55       | 2.41          | Red |
| Jupiter | 4.5     | 75       | 1.31          | Tan |
| Saturn  | 4.0     | 95       | 0.97          | Pale Yellow |
| Uranus  | 2.5     | 115      | 0.68          | Cyan |
| Neptune | 2.4     | 135      | 0.54          | Blue |

*Note: Values are scaled for visualization purposes while maintaining relative proportions*

## � Deployment Options

### ☁️ Streamlit Cloud (Easiest)
1. Push code to GitHub
2. Go to [share.streamlit.io](https://share.streamlit.io)
3. Connect repository and deploy
4. Share your public URL!

### 🐳 Docker
```bash
# Build container
docker build -t solar-system-app .

# Run locally  
docker run -p 8501:8501 solar-system-app
```

### 🚀 Other Platforms
- **Heroku**: Deploy with included Procfile
- **Railway**: Connect GitHub for auto-deploy
- **Render**: One-click deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

## �🌟 Features in Detail

### 3D Visualization
- Hardware-accelerated WebGL rendering
- Smooth orbital mechanics
- Realistic lighting from the Sun
- Beautiful starfield background

### Educational Interface
- Detailed planet descriptions
- Real astronomical facts
- Interactive learning experience
- Visual size and distance comparisons

### Performance Optimized
- Efficient rendering pipeline
- Optimized geometry and materials
- Smooth 60fps animations
- Responsive across devices

## 🚧 Future Enhancements

- [ ] Add more asteroid families (Hungaria, Cybele, Hilda groups)
- [ ] Include Kuiper Belt objects (Pluto, Eris, Makemake)
- [ ] Add Centaur asteroids between Jupiter and Neptune
- [ ] Include major moons (Luna, Europa, Titan, etc.)
- [ ] Time controls (speed up years/decades)
- [ ] Planet textures and surface details
- [ ] Spacecraft and probe trajectories
- [ ] Real-time asteroid tracking data
- [ ] VR/AR support

## 🤝 Contributing

Feel free to contribute to this project:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the package.json file for details.

## 🙏 Acknowledgments

- NASA for astronomical data and imagery references
- Three.js community for excellent documentation
- The open-source community for inspiration and tools

---

**Explore the cosmos right from your browser! 🚀🌌**
