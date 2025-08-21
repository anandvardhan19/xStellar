# 🚀 Solar System Streamlit App Deployment Guide

## Local Development

### Prerequisites
- Python 3.7+
- pip or conda

### Setup Instructions

1. **Clone/Download the project**
   ```bash
   git clone <repository-url>
   cd xStellar
   ```

2. **Create virtual environment**
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the Streamlit app**
   ```bash
   streamlit run streamlit_app.py
   ```

5. **Open in browser**
   - Go to `http://localhost:8501`
   - The app should load with the interactive solar system

## Cloud Deployment Options

### 1. Streamlit Cloud (Recommended)

1. **Push code to GitHub**
   - Create a GitHub repository
   - Push all files including `requirements.txt`

2. **Deploy on Streamlit Cloud**
   - Go to [share.streamlit.io](https://share.streamlit.io)
   - Connect your GitHub account
   - Select your repository
   - Set main file as `streamlit_app.py`
   - Click "Deploy"

### 2. Heroku Deployment

1. **Create Procfile**
   ```
   web: streamlit run streamlit_app.py --server.port=$PORT --server.address=0.0.0.0
   ```

2. **Deploy**
   ```bash
   heroku create your-app-name
   git push heroku main
   ```

### 3. Docker Deployment

1. **Create Dockerfile**
   ```dockerfile
   FROM python:3.9-slim

   WORKDIR /app
   COPY requirements.txt .
   RUN pip install -r requirements.txt

   COPY . .

   EXPOSE 8501

   HEALTHCHECK CMD curl --fail http://localhost:8501/_stcore/health

   ENTRYPOINT ["streamlit", "run", "streamlit_app.py", "--server.port=8501", "--server.address=0.0.0.0"]
   ```

2. **Build and run**
   ```bash
   docker build -t solar-system-app .
   docker run -p 8501:8501 solar-system-app
   ```

### 4. Railway Deployment

1. **Connect GitHub repository to Railway**
2. **Set environment variables if needed**
3. **Deploy automatically on push**

## Environment Configuration

### Streamlit Secrets (if needed)
Create `.streamlit/secrets.toml`:
```toml
# Add any API keys or secrets here
# api_key = "your-key-here"
```

### Environment Variables
- `PORT`: Server port (default: 8501)
- `STREAMLIT_SERVER_HEADLESS`: Set to `true` for production

## Performance Optimization

### For Production Deployment
1. **Enable caching**
   - The app already uses `@st.cache_data` where appropriate

2. **Optimize resources**
   - Three.js files are loaded from CDN
   - Minimal dependencies in requirements.txt

3. **Memory management**
   - Streamlit handles memory efficiently
   - 3D rendering is client-side via WebGL

## Troubleshooting

### Common Issues

1. **"Module not found" errors**
   ```bash
   pip install -r requirements.txt
   ```

2. **Port already in use**
   ```bash
   streamlit run streamlit_app.py --server.port 8502
   ```

3. **Three.js not loading**
   - Check internet connection (CDN dependency)
   - Verify firewall settings

4. **Files not found errors**
   - Ensure `index.html`, `style.css`, and `script.js` are in the same directory

### Debug Mode
Run with debug information:
```bash
streamlit run streamlit_app.py --logger.level debug
```

## Features Included

✅ Interactive 3D solar system visualization
✅ Comprehensive sidebar with controls and information
✅ Educational content and fun facts
✅ Responsive design for mobile and desktop
✅ Real-time asteroid data
✅ Click interactions for celestial bodies
✅ Smooth animations and realistic physics
✅ Professional UI with custom styling

## File Structure
```
xStellar/
├── streamlit_app.py      # Main Streamlit application
├── index.html            # Original HTML visualization
├── style.css             # Styling for 3D scene
├── script.js             # Three.js solar system logic
├── requirements.txt      # Python dependencies
├── .streamlit/
│   └── config.toml      # Streamlit configuration
├── .venv/               # Python virtual environment
└── README.md           # Project documentation
```

## Next Steps

1. **Customize the app** - Add more features, planets, or educational content
2. **Deploy to cloud** - Use Streamlit Cloud for easy sharing
3. **Add user interactions** - Implement save/load functionality
4. **Enhance visualizations** - Add more detailed textures or animations
5. **Educational features** - Add quizzes, comparisons, or guided tours

Happy exploring the cosmos! 🌌✨
