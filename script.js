// Solar System Data with realistic properties
const planetData = {
    sun: {
        name: "Sun",
        radius: 15,
        color: 0xffff00,
        distance: 0,
        speed: 0,
        description: "The Sun is a yellow dwarf star at the center of our solar system. It contains 99.86% of the system's mass and provides the energy that sustains life on Earth."
    },
    mercury: {
        name: "Mercury",
        radius: 0.8,
        color: 0x8c7853,
        distance: 25,
        speed: 4.74,
        description: "Mercury is the smallest planet and closest to the Sun. It has extreme temperatures and no atmosphere to retain heat."
    },
    venus: {
        name: "Venus",
        radius: 1.2,
        color: 0xffc649,
        distance: 35,
        speed: 3.50,
        description: "Venus is the hottest planet with thick, toxic atmosphere. It rotates backwards and is often called Earth's twin due to similar size."
    },
    earth: {
        name: "Earth",
        radius: 1.3,
        color: 0x6b93d6,
        distance: 45,
        speed: 2.98,
        description: "Earth is our home planet, the only known planet with life. It has liquid water, a protective atmosphere, and a magnetic field."
    },
    mars: {
        name: "Mars",
        radius: 1.0,
        color: 0xcd5c5c,
        distance: 55,
        speed: 2.41,
        description: "Mars is the 'Red Planet' due to iron oxide on its surface. It has the largest volcano and canyon in the solar system."
    },
    jupiter: {
        name: "Jupiter",
        radius: 4.5,
        color: 0xd8ca9d,
        distance: 75,
        speed: 1.31,
        description: "Jupiter is the largest planet, a gas giant with a Great Red Spot storm. It has over 80 moons and acts as a cosmic vacuum cleaner."
    },
    saturn: {
        name: "Saturn",
        radius: 4.0,
        color: 0xfad5a5,
        distance: 95,
        speed: 0.97,
        description: "Saturn is famous for its spectacular ring system. It's less dense than water and has beautiful hexagonal storms at its poles."
    },
    uranus: {
        name: "Uranus",
        radius: 2.5,
        color: 0x4fd0e7,
        distance: 115,
        speed: 0.68,
        description: "Uranus rotates on its side and has a unique blue-green color due to methane in its atmosphere. It has faint rings and 27 known moons."
    },
    neptune: {
        name: "Neptune",
        radius: 2.4,
        color: 0x4b70dd,
        distance: 135,
        speed: 0.54,
        description: "Neptune is the windiest planet with speeds up to 2,100 km/h. It's deep blue color comes from methane in its atmosphere."
    }
};

// Asteroid Data based on latest findings
const asteroidData = {
    // Notable Near-Earth Asteroids
    apophis: {
        name: "99942 Apophis",
        radius: 0.17,
        color: 0x8B4513,
        distance: 46,
        speed: 2.7,
        inclination: 0.1,
        description: "Apophis is a potentially hazardous asteroid that will make a close approach to Earth in 2029. It's about 340 meters across."
    },
    bennu: {
        name: "101955 Bennu",
        radius: 0.25,
        color: 0x2F2F2F,
        distance: 47,
        speed: 2.6,
        inclination: 0.05,
        description: "Bennu was visited by NASA's OSIRIS-REx mission. It's a carbonaceous asteroid that could contain organic compounds."
    },
    // Main Belt Asteroids
    ceres: {
        name: "1 Ceres",
        radius: 0.95,
        color: 0x8C7853,
        distance: 65,
        speed: 1.68,
        inclination: 0.08,
        description: "Ceres is the largest object in the asteroid belt and is classified as a dwarf planet. It may have a subsurface ocean."
    },
    vesta: {
        name: "4 Vesta",
        radius: 0.53,
        color: 0xB8860B,
        distance: 62,
        speed: 1.75,
        inclination: 0.06,
        description: "Vesta is one of the largest asteroids and has a differentiated structure with a metallic core, similar to terrestrial planets."
    },
    pallas: {
        name: "2 Pallas",
        radius: 0.51,
        color: 0x696969,
        distance: 64,
        speed: 1.70,
        inclination: 0.35,
        description: "Pallas has an unusually high orbital inclination and may be the remnant of a protoplanet."
    },
    hygiea: {
        name: "10 Hygiea",
        radius: 0.41,
        color: 0x556B2F,
        distance: 67,
        speed: 1.63,
        inclination: 0.05,
        description: "Hygiea is the fourth-largest asteroid and recent studies suggest it might qualify as a dwarf planet."
    }
};

// Trojan Asteroid Groups (sharing Jupiter's orbit)
const trojanData = {
    greek: {
        name: "Greek Trojans",
        count: 200,
        distance: 75, // Same as Jupiter
        speed: 1.31,
        leadAngle: 60, // 60 degrees ahead of Jupiter
        description: "Greek Trojans are asteroids that orbit 60 degrees ahead of Jupiter at the L4 Lagrange point."
    },
    trojan: {
        name: "Trojan Camp",
        count: 180,
        distance: 75,
        speed: 1.31,
        leadAngle: -60, // 60 degrees behind Jupiter
        description: "Trojan asteroids orbit 60 degrees behind Jupiter at the L5 Lagrange point."
    }
};

// Global variables
let scene, camera, renderer, controls;
let planets = {};
let orbits = {};
let planetLabels = {};
let asteroids = {};
let asteroidBelt = null;
let trojans = {};
let animationSpeed = 1;
let isAnimating = true;
let selectedPlanet = null;
let raycaster, mouse;

// Initialize the solar system
function init() {
    // Create scene
    scene = new THREE.Scene();
    
    // Create camera
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 50, 150);
    
    // Create renderer
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000011);
    document.body.appendChild(renderer.domElement);
    
    // Add orbit controls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    
    // Initialize raycaster for planet selection
    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2();
    
    // Add lighting
    setupLighting();
    
    // Create stars background
    createStarfield();
    
    // Create planets and orbits
    createSolarSystem();
    
    // Create asteroid belt and notable asteroids
    createAsteroids();
    
    // Setup event listeners
    setupEventListeners();
    
    // Hide loading screen
    document.getElementById('loading').style.display = 'none';
    
    // Start animation
    animate();
}

function setupLighting() {
    // Ambient light for general illumination
    const ambientLight = new THREE.AmbientLight(0x404040, 0.3);
    scene.add(ambientLight);
    
    // Bright point light from the sun
    const sunLight = new THREE.PointLight(0xffff88, 3, 400);
    sunLight.position.set(0, 0, 0);
    scene.add(sunLight);
    
    // Additional directional light to enhance visibility
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(50, 50, 50);
    scene.add(directionalLight);
}

function createStarfield() {
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 10000;
    const positions = new Float32Array(starsCount * 3);
    
    for (let i = 0; i < starsCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 2000;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 2000;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 2000;
    }
    
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const starsMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 1 });
    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);
}

function createSolarSystem() {
    Object.keys(planetData).forEach(planetKey => {
        const planet = planetData[planetKey];
        
        // Create planet geometry and material
        const geometry = new THREE.SphereGeometry(planet.radius, 32, 32);
        let material;
        
        // Special bright material for the Sun
        if (planetKey === 'sun') {
            material = new THREE.MeshBasicMaterial({ 
                color: planet.color,
                emissive: 0xffff00,
                emissiveIntensity: 0.8
            });
            
            // Add sun glow effect
            const glowGeometry = new THREE.SphereGeometry(planet.radius * 1.5, 32, 32);
            const glowMaterial = new THREE.MeshBasicMaterial({
                color: 0xffff00,
                transparent: true,
                opacity: 0.3
            });
            const sunGlow = new THREE.Mesh(glowGeometry, glowMaterial);
            scene.add(sunGlow);
        } else {
            material = new THREE.MeshPhongMaterial({ 
                color: planet.color,
                shininess: planetKey === 'earth' ? 50 : 30
            });
        }
        
        const planetMesh = new THREE.Mesh(geometry, material);
        
        if (planetKey === 'saturn') {
            createSaturnRings(planetMesh);
        }
        
        // Position planet
        planetMesh.position.x = planet.distance;
        planetMesh.userData = { planetKey, ...planet };
        
        // Create planet label
        createPlanetLabel(planet.name, planetMesh.position.clone(), planetKey);
        
        // Create orbit path (except for sun)
        if (planetKey !== 'sun') {
            createOrbitPath(planet.distance);
        }
        
        // Add to scene and store reference
        scene.add(planetMesh);
        planets[planetKey] = planetMesh;
    });
}

function createSaturnRings(planetMesh) {
    const ringGeometry = new THREE.RingGeometry(5, 8, 32);
    const ringMaterial = new THREE.MeshBasicMaterial({ 
        color: 0xffffff, 
        transparent: true, 
        opacity: 0.6, 
        side: THREE.DoubleSide 
    });
    const rings = new THREE.Mesh(ringGeometry, ringMaterial);
    rings.rotation.x = Math.PI / 2;
    planetMesh.add(rings);
}

function createOrbitPath(radius) {
    const points = [];
    for (let i = 0; i <= 64; i++) {
        const angle = (i / 64) * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
    }
    
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({ 
        color: 0x333333, 
        transparent: true, 
        opacity: 0.3 
    });
    const orbit = new THREE.Line(geometry, material);
    scene.add(orbit);
    orbits[radius] = orbit;
}

function createPlanetLabel(text, position, planetKey) {
    // Create canvas for text rendering
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.width = 256;
    canvas.height = 64;
    
    // Clear canvas with semi-transparent background
    context.fillStyle = 'rgba(0, 0, 0, 0.7)';
    context.fillRect(0, 0, canvas.width, canvas.height);
    
    // Style the text
    context.font = planetKey === 'sun' ? 'Bold 24px Arial' : 'Bold 18px Arial';
    context.fillStyle = planetKey === 'sun' ? '#ffff00' : '#ffffff';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    
    // Add text shadow for better visibility
    context.shadowColor = 'rgba(0,0,0,1)';
    context.shadowOffsetX = 2;
    context.shadowOffsetY = 2;
    context.shadowBlur = 4;
    
    context.fillText(text, canvas.width / 2, canvas.height / 2);
    
    // Create texture from canvas
    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.SpriteMaterial({ 
        map: texture,
        transparent: true,
        alphaTest: 0.1
    });
    
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(planetKey === 'sun' ? 25 : 18, planetKey === 'sun' ? 6 : 5, 1);
    
    // Position label above planet
    const labelOffset = planetKey === 'sun' ? 28 : 10;
    sprite.position.copy(position);
    sprite.position.y += labelOffset;
    
    scene.add(sprite);
    planetLabels[planetKey] = sprite;
}

function createAsteroids() {
    // Create main asteroid belt (between Mars and Jupiter)
    createAsteroidBelt();
    
    // Create notable individual asteroids
    createNotableAsteroids();
    
    // Create Jupiter Trojans
    createTrojanAsteroids();
}

function createAsteroidBelt() {
    const asteroidCount = 800;
    const innerRadius = 58; // Between Mars (55) and Jupiter (75)
    const outerRadius = 72;
    
    const positions = [];
    const colors = [];
    
    for (let i = 0; i < asteroidCount; i++) {
        // Random distance within belt
        const distance = innerRadius + Math.random() * (outerRadius - innerRadius);
        
        // Random angle
        const angle = Math.random() * Math.PI * 2;
        
        // Small random inclination
        const inclination = (Math.random() - 0.5) * 0.2;
        
        const x = Math.cos(angle) * distance;
        const y = Math.sin(inclination) * 3;
        const z = Math.sin(angle) * distance;
        
        positions.push(x, y, z);
        
        // Random grayish colors for asteroids
        const gray = 0.3 + Math.random() * 0.4;
        colors.push(gray, gray * 0.9, gray * 0.8);
    }
    
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    
    const material = new THREE.PointsMaterial({
        size: 0.8,
        vertexColors: true,
        transparent: true,
        opacity: 0.8
    });
    
    asteroidBelt = new THREE.Points(geometry, material);
    scene.add(asteroidBelt);
}

function createNotableAsteroids() {
    Object.keys(asteroidData).forEach(asteroidKey => {
        const asteroid = asteroidData[asteroidKey];
        
        // Create irregular asteroid geometry
        const geometry = new THREE.SphereGeometry(asteroid.radius, 8, 6);
        
        // Make it look more irregular
        const positions = geometry.attributes.position;
        for (let i = 0; i < positions.count; i++) {
            const vertex = new THREE.Vector3();
            vertex.fromBufferAttribute(positions, i);
            vertex.multiplyScalar(0.8 + Math.random() * 0.4);
            positions.setXYZ(i, vertex.x, vertex.y, vertex.z);
        }
        positions.needsUpdate = true;
        
        const material = new THREE.MeshPhongMaterial({ 
            color: asteroid.color,
            shininess: 10
        });
        
        const asteroidMesh = new THREE.Mesh(geometry, material);
        
        // Position asteroid
        asteroidMesh.position.x = asteroid.distance;
        asteroidMesh.userData = { asteroidKey, ...asteroid, type: 'asteroid' };
        
        // Create label for notable asteroids
        createAsteroidLabel(asteroid.name, asteroidMesh.position.clone(), asteroidKey);
        
        // Add to scene and store reference
        scene.add(asteroidMesh);
        asteroids[asteroidKey] = asteroidMesh;
    });
}

function createTrojanAsteroids() {
    Object.keys(trojanData).forEach(groupKey => {
        const group = trojanData[groupKey];
        const trojanGroup = [];
        
        for (let i = 0; i < group.count; i++) {
            const geometry = new THREE.SphereGeometry(0.1 + Math.random() * 0.15, 6, 4);
            const material = new THREE.MeshPhongMaterial({ 
                color: 0x8B4513,
                shininess: 5
            });
            
            const trojan = new THREE.Mesh(geometry, material);
            
            // Position in a cloud around the Lagrange point
            const baseAngle = (group.leadAngle * Math.PI) / 180;
            const spread = 0.3; // Spread around the Lagrange point
            const angle = baseAngle + (Math.random() - 0.5) * spread;
            const distance = group.distance + (Math.random() - 0.5) * 8;
            
            trojan.position.x = Math.cos(angle) * distance;
            trojan.position.z = Math.sin(angle) * distance;
            trojan.position.y = (Math.random() - 0.5) * 2;
            
            trojan.userData = { 
                groupKey, 
                ...group, 
                type: 'trojan',
                baseAngle: angle,
                baseDistance: distance
            };
            
            scene.add(trojan);
            trojanGroup.push(trojan);
        }
        
        trojans[groupKey] = trojanGroup;
    });
}

function createAsteroidLabel(text, position, asteroidKey) {
    // Only create labels for the largest asteroids to avoid clutter
    const majorAsteroids = ['ceres', 'vesta', 'pallas', 'hygiea', 'apophis'];
    if (!majorAsteroids.includes(asteroidKey)) return;
    
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.width = 256;
    canvas.height = 48;
    
    // Clear canvas with semi-transparent background
    context.fillStyle = 'rgba(0, 0, 0, 0.6)';
    context.fillRect(0, 0, canvas.width, canvas.height);
    
    // Style the text
    context.font = 'Bold 14px Arial';
    context.fillStyle = '#FFB347'; // Orange color for asteroids
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    
    // Add text shadow
    context.shadowColor = 'rgba(0,0,0,1)';
    context.shadowOffsetX = 1;
    context.shadowOffsetY = 1;
    context.shadowBlur = 3;
    
    context.fillText(text, canvas.width / 2, canvas.height / 2);
    
    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.SpriteMaterial({ 
        map: texture,
        transparent: true,
        alphaTest: 0.1
    });
    
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(12, 3, 1);
    
    sprite.position.copy(position);
    sprite.position.y += 6;
    
    scene.add(sprite);
    planetLabels[asteroidKey] = sprite;
}

function setupEventListeners() {
    // Window resize
    window.addEventListener('resize', onWindowResize);
    
    // Mouse click for planet selection
    window.addEventListener('click', onPlanetClick);
    
    // Control buttons
    document.getElementById('playPause').addEventListener('click', toggleAnimation);
    document.getElementById('speedUp').addEventListener('click', () => changeSpeed(1.5));
    document.getElementById('slowDown').addEventListener('click', () => changeSpeed(0.75));
    document.getElementById('resetView').addEventListener('click', resetView);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function onPlanetClick(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    
    raycaster.setFromCamera(mouse, camera);
    
    // Check planets and asteroids
    const allObjects = [...Object.values(planets), ...Object.values(asteroids)];
    const intersects = raycaster.intersectObjects(allObjects);
    
    if (intersects.length > 0) {
        const celestialBody = intersects[0].object;
        selectPlanet(celestialBody.userData);
    }
}

function selectPlanet(planetData) {
    selectedPlanet = planetData;
    const planetInfoDiv = document.getElementById('selected-planet');
    
    // Special styling for the Sun
    if (planetData.planetKey === 'sun') {
        planetInfoDiv.className = 'sun-info';
        planetInfoDiv.innerHTML = `
            <strong>☀️ ${planetData.name} ☀️</strong><br>
            ${planetData.description}
        `;
    } else if (planetData.type === 'asteroid') {
        // Special styling for asteroids
        planetInfoDiv.className = 'asteroid-info';
        planetInfoDiv.innerHTML = `
            <strong>🪨 ${planetData.name}</strong><br>
            ${planetData.description}
        `;
    } else {
        planetInfoDiv.className = '';
        planetInfoDiv.innerHTML = `
            <strong>${planetData.name}</strong><br>
            ${planetData.description}
        `;
    }
}

function toggleAnimation() {
    isAnimating = !isAnimating;
    const button = document.getElementById('playPause');
    button.textContent = isAnimating ? '⏸️ Pause' : '▶️ Play';
}

function changeSpeed(factor) {
    animationSpeed *= factor;
    animationSpeed = Math.max(0.1, Math.min(5, animationSpeed)); // Clamp between 0.1 and 5
}

function resetView() {
    camera.position.set(0, 50, 150);
    controls.target.set(0, 0, 0);
    controls.update();
    animationSpeed = 1;
}

function animate() {
    requestAnimationFrame(animate);
    
    if (isAnimating) {
        const time = Date.now() * 0.001 * animationSpeed;
        
        // Rotate planets around the sun
        Object.keys(planets).forEach(planetKey => {
            if (planetKey !== 'sun') {
                const planet = planets[planetKey];
                const data = planetData[planetKey];
                
                // Calculate orbital position
                const angle = time * data.speed * 0.01;
                
                planet.position.x = Math.cos(angle) * data.distance;
                planet.position.z = Math.sin(angle) * data.distance;
                
                // Update label position
                if (planetLabels[planetKey]) {
                    planetLabels[planetKey].position.copy(planet.position);
                    planetLabels[planetKey].position.y += 10;
                }
                
                // Rotate planet on its axis
                planet.rotation.y += 0.01 * animationSpeed;
            } else {
                // Rotate sun and make it pulsate slightly
                const sun = planets[planetKey];
                sun.rotation.y += 0.005 * animationSpeed;
                
                // Add subtle pulsing effect to sun
                const pulse = Math.sin(time * 3) * 0.1 + 1;
                sun.scale.set(pulse, pulse, pulse);
            }
        });
        
        // Animate notable asteroids
        Object.keys(asteroids).forEach(asteroidKey => {
            const asteroid = asteroids[asteroidKey];
            const data = asteroidData[asteroidKey];
            
            // Calculate orbital position with inclination
            const angle = time * data.speed * 0.01;
            const inclinationAngle = time * 0.5;
            
            asteroid.position.x = Math.cos(angle) * data.distance;
            asteroid.position.z = Math.sin(angle) * data.distance;
            asteroid.position.y = Math.sin(inclinationAngle) * data.inclination * 10;
            
            // Update label position for major asteroids
            if (planetLabels[asteroidKey]) {
                planetLabels[asteroidKey].position.copy(asteroid.position);
                planetLabels[asteroidKey].position.y += 6;
            }
            
            // Tumbling rotation for asteroids
            asteroid.rotation.x += 0.02 * animationSpeed;
            asteroid.rotation.y += 0.015 * animationSpeed;
            asteroid.rotation.z += 0.01 * animationSpeed;
        });
        
        // Rotate asteroid belt slowly
        if (asteroidBelt) {
            asteroidBelt.rotation.y += 0.002 * animationSpeed;
        }
        
        // Animate Trojan asteroids (they follow Jupiter)
        const jupiterAngle = time * planetData.jupiter.speed * 0.01;
        Object.keys(trojanData).forEach(groupKey => {
            const group = trojanData[groupKey];
            const trojansGroup = trojans[groupKey];
            
            if (trojansGroup) {
                trojansGroup.forEach(trojan => {
                    const userData = trojan.userData;
                    const angle = jupiterAngle + (userData.baseAngle - jupiterAngle);
                    
                    trojan.position.x = Math.cos(angle) * userData.baseDistance;
                    trojan.position.z = Math.sin(angle) * userData.baseDistance;
                    
                    // Slow tumbling
                    trojan.rotation.x += 0.01 * animationSpeed;
                    trojan.rotation.y += 0.008 * animationSpeed;
                });
            }
        });
    }
    
    // Update controls
    controls.update();
    
    // Render scene
    renderer.render(scene, camera);
}

// Start the application when page loads
window.addEventListener('load', init);
