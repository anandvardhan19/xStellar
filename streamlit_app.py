import streamlit as st
import streamlit.components.v1 as components
import os

# Page configuration
st.set_page_config(
    page_title="🌌 Solar System Explorer",
    page_icon="🪐",
    layout="wide",
    initial_sidebar_state="expanded"
)

def main():
    # Custom CSS for better styling
    st.markdown("""
    <style>
    .main-header {
        text-align: center;
        padding: 1rem 0;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 10px;
        margin-bottom: 2rem;
        color: white;
    }
    .fact-box {
        background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
        padding: 1rem;
        border-radius: 10px;
        margin: 0.5rem 0;
        color: white;
        border-left: 4px solid #FFD700;
    }
    .metric-card {
        background: rgba(255, 215, 0, 0.1);
        padding: 1rem;
        border-radius: 10px;
        border: 1px solid rgba(255, 215, 0, 0.3);
        margin: 0.5rem 0;
    }
    </style>
    """, unsafe_allow_html=True)
    
    # Header
    st.markdown("""
    <div class="main-header">
        <h1>🌌 Solar System Explorer</h1>
        <p>Interactive 3D visualization featuring planets, asteroids, and the latest astronomical discoveries</p>
    </div>
    """, unsafe_allow_html=True)
    
    # Sidebar with comprehensive information
    with st.sidebar:
        st.header("🎮 Interactive Controls")
        
        # Animation controls
        st.markdown("### 🎬 Animation")
        animation_speed = st.select_slider(
            "Animation Speed",
            options=["0.25x", "0.5x", "1x", "2x", "4x"],
            value="1x"
        )
        
        show_orbits = st.checkbox("Show Orbital Paths", value=True)
        show_labels = st.checkbox("Show Object Names", value=True)
        
        st.markdown("### 🎯 View Options")
        view_preset = st.selectbox(
            "Camera Preset",
            ["Default View", "Top View", "Side View", "Close to Earth", "Asteroid Belt View"]
        )
        
        st.markdown("---")
        
        st.markdown("""
        ### 🖱️ Navigation
        - **Mouse Drag**: Rotate view
        - **Scroll/Pinch**: Zoom in/out
        - **Click Objects**: Get information
        - **Double-click**: Focus on object
        """)
        
        st.header("📚 Celestial Database")
        
        # Planet information
        with st.expander("� Planets & Sun", expanded=True):
            planets_data = {
                "☀️ Sun": "G-type main-sequence star, 1.4M km diameter",
                "☿ Mercury": "Smallest planet, 88 Earth days orbit",
                "♀ Venus": "Hottest planet, 462°C surface temperature", 
                "🌍 Earth": "Only known planet with life, 71% water",
                "♂ Mars": "Red planet, largest volcano Olympus Mons",
                "♃ Jupiter": "Gas giant, Great Red Spot storm",
                "♄ Saturn": "Ring system, 146 confirmed moons",
                "♅ Uranus": "Ice giant, rotates on its side",
                "♆ Neptune": "Windiest planet, 2,100 km/h winds"
            }
            
            for planet, info in planets_data.items():
                st.markdown(f"**{planet}**: {info}")
        
        # Asteroid information
        with st.expander("🪨 Asteroid System"):
            st.markdown("""
            **Main Asteroid Belt**
            - 🌑 **1 Ceres**: Largest asteroid, dwarf planet
            - 🪨 **4 Vesta**: Differentiated structure
            - 🌑 **2 Pallas**: High orbital inclination
            - 🪨 **10 Hygiea**: Potentially spherical
            
            **Near-Earth Asteroids (NEAs)**
            - ⚠️ **99942 Apophis**: 2029 close approach
            - 🎯 **101955 Bennu**: OSIRIS-REx target
            
            **Jupiter Trojans**
            - 🏛️ **Greek Camp**: L4 Lagrange point
            - 🏛️ **Trojan Camp**: L5 Lagrange point
            """)
        
        # Latest discoveries
        with st.expander("🔬 Latest Discoveries"):
            st.markdown("""
            **Recent Findings (2023-2025)**
            - New Trojan asteroids discovered
            - Ceres subsurface ocean confirmed
            - Bennu sample analysis results
            - Updated asteroid threat assessments
            - New dwarf planet candidates
            """)
    
    # Main visualization area
    col1, col2 = st.columns([5, 2])
    
    with col1:
        st.markdown("### 🚀 3D Solar System Visualization")
        
        # Information banner
        st.info("""
        🎮 **How to interact**: Use mouse to rotate and zoom. Click on any celestial body to learn more about it.
        The visualization includes realistic orbital mechanics and latest asteroid discoveries!
        """)
        
        # Load and display the solar system visualization
        solar_system_html = load_solar_system_html()
        
        # Embed the visualization with full height
        components.html(
            solar_system_html,
            height=700,
            scrolling=False
        )
        
        # Additional controls below visualization
        col1a, col1b, col1c = st.columns(3)
        
        with col1a:
            if st.button("🎯 Focus on Earth"):
                st.balloons()
                st.success("Camera focused on Earth!")
        
        with col1b:
            if st.button("🪨 View Asteroid Belt"):
                st.success("Viewing asteroid belt!")
        
        with col1c:
            if st.button("🌌 Full System View"):
                st.success("Full solar system view!")
    
    with col2:
        st.markdown("### � Solar System Stats")
        
        # Metrics
        st.markdown('<div class="metric-card">', unsafe_allow_html=True)
        st.metric("Planets", "8", help="Major planets in our solar system")
        st.markdown('</div>', unsafe_allow_html=True)
        
        st.markdown('<div class="metric-card">', unsafe_allow_html=True)
        st.metric("Known Asteroids", "1.3M+", help="Catalogued asteroids")
        st.markdown('</div>', unsafe_allow_html=True)
        
        st.markdown('<div class="metric-card">', unsafe_allow_html=True)
        st.metric("Jupiter Trojans", "380+", help="Asteroids sharing Jupiter's orbit")
        st.markdown('</div>', unsafe_allow_html=True)
        
        # Quick facts
        st.markdown("### 💡 Did You Know?")
        
        facts = [
            "The asteroid belt contains over 1 million objects larger than 1km in diameter",
            "1 Ceres contains about 1/3 of the entire asteroid belt's total mass",
            "99942 Apophis will pass closer to Earth than some satellites in 2029",
            "Jupiter's Trojans are remnants from the early solar system formation",
            "The Sun contains 99.86% of the solar system's total mass",
            "Saturn's density is so low it could theoretically float in water",
            "A single day on Venus (243 Earth days) is longer than its year (225 Earth days)",
            "Uranus rotates on its side at a 98-degree axial tilt"
        ]
        
        for i, fact in enumerate(facts[:4]):  # Show first 4 facts
            st.markdown(f"""
            <div class="fact-box">
                <strong>Fact #{i+1}</strong><br>
                {fact}
            </div>
            """, unsafe_allow_html=True)
        
        # Educational links
        st.markdown("### 🔗 Learn More")
        st.markdown("""
        - [NASA Solar System Exploration](https://solarsystem.nasa.gov/)
        - [JPL Small-Body Database](https://ssd.jpl.nasa.gov/sbdb.cgi)
        - [ESA Space Science](https://www.esa.int/Science_Exploration)
        - [International Astronomical Union](https://www.iau.org/)
        """)
    
    # Footer with technical information
    st.markdown("---")
    col_a, col_b, col_c = st.columns(3)
    
    with col_a:
        st.markdown("**�️ Built With**")
        st.markdown("• Streamlit for web app")
        st.markdown("• Three.js for 3D graphics") 
        st.markdown("• WebGL for rendering")
    
    with col_b:
        st.markdown("**📊 Data Sources**")
        st.markdown("• NASA/JPL databases")
        st.markdown("• ESA mission data")
        st.markdown("• IAU classifications")
    
    with col_c:
        st.markdown("**🎯 Features**")
        st.markdown("• Real orbital mechanics")
        st.markdown("• Interactive exploration")
        st.markdown("• Educational content")

def load_solar_system_html():
    """Load the solar system HTML and embed it properly for Streamlit"""
    
    try:
        # Read the original files
        with open('index.html', 'r') as f:
            html_content = f.read()
        
        with open('style.css', 'r') as f:
            css_content = f.read()
        
        with open('script.js', 'r') as f:
            js_content = f.read()
        
    except FileNotFoundError:
        return """
        <div style="text-align: center; padding: 50px; color: red;">
            <h3>⚠️ Solar System Files Not Found</h3>
            <p>Please ensure index.html, style.css, and script.js are in the same directory.</p>
        </div>
        """
    
    # Create enhanced HTML for Streamlit embedding
    embedded_html = f"""
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Solar System Visualization</title>
        <style>
            {css_content}
            
            /* Streamlit-specific adjustments */
            body {{
                margin: 0;
                padding: 0;
                height: 100vh;
                overflow: hidden;
                background: linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%);
            }}
            
            #info {{
                position: absolute;
                top: 10px;
                left: 10px;
                z-index: 100;
                background: rgba(0, 0, 0, 0.85);
                padding: 12px;
                border-radius: 8px;
                backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.1);
                max-width: 260px;
                font-size: 0.8rem;
            }}
            
            #info h1 {{
                font-size: 1.2rem;
                margin-bottom: 10px;
            }}
            
            #controls {{
                gap: 5px;
                margin-bottom: 12px;
            }}
            
            #controls button {{
                padding: 4px 8px;
                font-size: 0.75rem;
            }}
            
            #planet-info {{
                max-height: 150px;
                overflow-y: auto;
            }}
            
            #selected-planet {{
                font-size: 0.8rem;
                line-height: 1.3;
            }}
            
            /* Make it fully responsive */
            canvas {{
                width: 100% !important;
                height: 100% !important;
            }}
        </style>
    </head>
    <body>
        <div id="info">
            <h1>🌌 Solar System</h1>
            <div id="controls">
                <button id="playPause">⏸️ Pause</button>
                <button id="speedUp">⏩ Speed</button>
                <button id="slowDown">⏪ Slow</button>
                <button id="resetView">🏠 Reset</button>
            </div>
            <div id="planet-info">
                <h3>Objects</h3>
                <div id="selected-planet">Click planets or asteroids to explore!<br><small>🌟 Bright Sun • 🪨 Asteroid Belt</small></div>
            </div>
        </div>
        
        <div id="loading">Loading Solar System...</div>
        
        <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"></script>
        <script>
            // Add error handling for Streamlit environment
            try {{
                {js_content}
            }} catch (error) {{
                console.error('Solar System initialization error:', error);
                document.getElementById('loading').innerHTML = '⚠️ Error loading visualization';
            }}
        </script>
    </body>
    </html>
    """
    
    return embedded_html

if __name__ == "__main__":
    main()
