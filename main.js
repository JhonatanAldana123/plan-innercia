// Asegurarse de que GSAP y ScrollTrigger estén registrados
gsap.registerPlugin(ScrollTrigger);

// --- 1. Animaciones GSAP: Scroll & Reveal ---

// Hero Reveal Inicial
const navAvatar = document.getElementById('nav-avatar-wrapper');
ScrollTrigger.create({
    trigger: "#academic",
    start: "top bottom", 
    end: "bottom 30%", // Oculta el avatar cuando la sección académica está saliendo por arriba
    onLeave: () => navAvatar.classList.add('hidden'),
    onEnterBack: () => navAvatar.classList.remove('hidden')
});

const tlHero = gsap.timeline();
tlHero.from(".kinetic-text .text-line", {
    y: 80,
    opacity: 0,
    duration: 1.2,
    stagger: 0.15,
    ease: "power4.out",
    delay: 0.2
})
.from(".timeline-item", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power2.out"
}, "-=0.6")
.from(".scroll-indicator", {
    y: 20,
    opacity: 0,
    duration: 1,
    ease: "power2.out"
}, "-=0.2");

// Bento Cards Hover & Reveal general (Fade Up on scroll)
gsap.utils.toArray('.glass-panel').forEach(card => {
    // Excluimos la primera tarjeta si es el hero que ya se animó
    if(card.classList.contains('hero-content')) return;

    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 85%", // Inicia cuando el top de la tarjeta llega al 85% del viewport view
            toggleActions: "play none none reverse"
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    });
});

// Animación del contenedor del Flujo
gsap.fromTo(".flow-steps .step", 
    { x: -30, opacity: 0 },
    {
        scrollTrigger: {
            trigger: ".flowchart",
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
    }
);
gsap.fromTo(".flow-steps .connector", 
    { scaleY: 0 },
    {
        scrollTrigger: {
            trigger: ".flowchart",
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        scaleY: 1,
        transformOrigin: "top center",
        duration: 0.6,
        stagger: 0.2,
        ease: "power2.out"
    }
);

// Typing Effect en Section C
const codeString = `<span class="keyword">import</span> rhinoscriptsyntax <span class="keyword">as</span> rs
<span class="keyword">import</span> Rhino.Geometry <span class="keyword">as</span> rg
<span class="keyword">import</span> time, math

<span class="keyword">class</span> <span class="function">InnerciaAutomator</span>:
    <span class="keyword">def</span> <span class="function">__init__</span>(self, project_id):
        self.id = project_id
        self.tolerance = <span class="string">0.01</span>

    <span class="keyword">def</span> <span class="function">generate_parametric_chassis</span>(self, dimensions):
        <span class="comment"># Generación topológica (0 errores humanos)</span>
        print(<span class="string">f"Calculando despliegue para [PRJ_{self.id}]..."</span>)
        
        <span class="comment"># Algoritmo de enrutamiento y encastre (Nyquist AutoRuta)</span>
        joints = compute_boolean_intersections(dimensions, self.tolerance)
        optimized_geometry = apply_cnc_tolerances(joints)
        
        <span class="keyword">return</span> optimized_geometry

    <span class="keyword">def</span> <span class="function">pipeline_produccion</span>(self, geometry_list):
        <span class="comment"># Motor IA de anidado 2D (Reducción de Scrap)</span>
        print(<span class="string">"Ejecutando iteración de Nesting (5000 epochs)..."</span>)
        layout = ai_nesting_engine.solve(geometry_list, material=<span class="string">'MDF_15'</span>)
        
        <span class="keyword">if</span> layout.efficiency > <span class="string">85.0</span>:
            <span class="comment"># Compilación final y auto-plano</span>
            export_production_sheet(layout, format=<span class="string">"DXF"</span>)
            <span class="keyword">return</span> layout.cost_savings
        <span class="keyword">return</span> <span class="string">None</span>

<span class="comment"># Ejecutar Workflow Estratégico</span>
t_start = time.time()
engine = InnerciaAutomator(<span class="string">"Exhibidor_C3"</span>)
model = engine.generate_parametric_chassis(dims=(1200, 600, 1800))
ahorro = engine.pipeline_produccion(model)

print(<span class="string">f"→ Pipeline finalizado en {time.time() - t_start:.2f}s"</span>)
print(<span class="string">f"→ Ahorro operativo vs Manual: {ahorro} COP."</span>)`;

const typingContainer = document.getElementById("typing-container");
let typingStarted = false;

function typeWriterHTMLEnabled(text, element, speed) {
    let index = 0;
    // Removemos HTML tags temporalmente para animar letra por letra, 
    // pero para simplicidad inyectaremos caracter por caracter e intentaremos renderizar HTML.
    // Una aproximación sencilla es inyectar por chunks de palabras o usar innerHTML directo
    // Para un efecto typing "real" con tags, esto es un hack simple:
    
    element.innerHTML = "";
    
    // Convertir de nuevo el string con spans a un typing effect crudo es complejo.
    // Como es código preformateado, simplemente revelaremos la opacidad del div
    // y aplicaremos un efecto glitch o un despliegue de altura
}

// Vamos a usar GSAP TextPlugin o un despliegue simple para el código
// Inyectamos el string completo y hacemos una animación de máscara (clip-path o altura)
typingContainer.innerHTML = codeString;
gsap.from(typingContainer, {
    scrollTrigger: {
        trigger: ".futuristic-code",
        start: "top 75%",
    },
    height: 0,
    opacity: 0,
    duration: 2,
    ease: "steps(20)"
});


// Gantt Animation
gsap.from(".ecosystem .bar-fill", {
    scrollTrigger: {
        trigger: ".gantt-chart",
        start: "top 80%"
    },
    scaleX: 0,
    duration: 1.5,
    ease: "power4.inOut"
});

// Counter Animation para ROI
// Counter Animation para ROI
const counter = document.getElementById("roi-counter");
if(counter) { // check if it exists in case we test other pages
    ScrollTrigger.create({
        trigger: ".metric-container",
        start: "top 85%",
        onEnter: () => {
            gsap.to({ val: 0 }, {
                val: 85, // Porcentaje de ahorro de tiempo
                duration: 2.5,
                ease: "circ.out",
                onUpdate: function() {
                    counter.innerHTML = Math.floor(this.targets()[0].val);
                }
            });
        }
    });
}

// Gantt Plan de Implementación Animation (Stagger)
gsap.from(".gantt-row", {
    scrollTrigger: {
        trigger: ".gantt-wrapper",
        start: "top 80%"
    },
    opacity: 0,
    x: -30,
    duration: 0.8,
    stagger: 0.15,
    ease: "power2.out"
});

// --- 2. Three.js: WebGL Background (Engranaje + Red Neuronal) ---

const canvas = document.getElementById('webgl-canvas');
const scene = new THREE.Scene();

// Niebla espacial azul profundo
scene.fog = new THREE.FogExp2(0x00050a, 0.015);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 25;

const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// --- Post-Processing: Glow / Bloom ---
const renderScene = new THREE.RenderPass(scene, camera);
const bloomPass = new THREE.UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.5, 0.4, 0.85);
bloomPass.threshold = 0.1;
bloomPass.strength = 2.5; // Emisión de brillo alta para la red
bloomPass.radius = 0.8;

const composer = new THREE.EffectComposer(renderer);
composer.addPass(renderScene);
composer.addPass(bloomPass);

// 2.A Partículas (Representan Data / Red Neuronal / IA)
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 900; // Reducido al 50% (antes 1800) para limpieza visual
const posArray = new Float32Array(particlesCount * 3);
const alphaArray = new Float32Array(particlesCount); // Para titilar

for(let i=0; i < particlesCount * 3; i+=3) {
    // Distribuir en un volumen más achatado
    posArray[i] = (Math.random() - 0.5) * 80;     // x
    posArray[i+1] = (Math.random() - 0.5) * 80;   // y
    posArray[i+2] = (Math.random() - 0.5) * 40;   // z
    alphaArray[i/3] = Math.random();
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
particlesGeometry.setAttribute('alpha', new THREE.BufferAttribute(alphaArray, 1));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.12,
    color: 0xffffff, // White
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// 2.B Objeto Central Híbrido (Red Neuronal Fractal / L-System)
const networkGroup = new THREE.Group();
scene.add(networkGroup);
networkGroup.position.set(2, 0, 0); // Ajuste dinámico central

const maxNodes = 1250; // Reducido al 50% (antes 2500)
const nodePositions = new Float32Array(maxNodes * 3);
const nodeVelocities = [];
const lineIndices = []; 

let nodeCount = 0;

function addNode(x, y, z) {
    if(nodeCount >= maxNodes) return -1;
    nodePositions[nodeCount * 3] = x;
    nodePositions[nodeCount * 3 + 1] = y;
    nodePositions[nodeCount * 3 + 2] = z;
    
    const dist = Math.sqrt(x*x + y*y + z*z);
    nodeVelocities.push({
        ox: x, oy: y, oz: z,
        phaseX: Math.random() * Math.PI * 2,
        phaseY: Math.random() * Math.PI * 2,
        phaseZ: Math.random() * Math.PI * 2,
        speed: 0.3 + Math.random() * 0.4,
        distFactor: dist * 0.05 // Sway increases in periphery
    });
    
    nodeCount++;
    return nodeCount - 1;
}

// Semilla Central (Núcleo)
addNode(0, 0, 0);

// Algoritmo de Crecimiento Ortogonal / Random Walk (Tree Branching)
let branches = [];
const numRoots = 8; // Reducido al 50% (antes 16) para no saturar la visual
for(let i = 0; i < numRoots; i++) {
    // Distribuir raíces en esfera
    const phi = Math.acos( -1 + ( 2 * i ) / numRoots );
    const theta = Math.sqrt( numRoots * Math.PI ) * phi;
    
    const dir = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta),
        Math.sin(phi) * Math.sin(theta),
        Math.cos(phi)
    ).normalize();
    
    branches.push({ idx: 0, pos: new THREE.Vector3(0,0,0), dir: dir, generation: 0 });
}

const maxGen = 7;
const stepLen = 1.8;

let iterations = 0;
while(branches.length > 0 && nodeCount < maxNodes - 10 && iterations < 400) {
    let newBranches = [];
    
    for(let i = 0; i < branches.length; i++) {
        let b = branches[i];
        if (b.generation > maxGen) continue;
        
        // Avance
        const nextPos = b.pos.clone().add(b.dir.clone().multiplyScalar(stepLen));
        
        // Ruido orgánico para curvear la rama
        const curl = new THREE.Vector3((Math.random()-0.5), (Math.random()-0.5), (Math.random()-0.5)).multiplyScalar(0.7);
        b.dir.add(curl).normalize();
        
        const nextIdx = addNode(nextPos.x, nextPos.y, nextPos.z);
        if(nextIdx === -1) break;
        
        // Crear Arista topológica
        lineIndices.push(b.idx, nextIdx);
        
        b.pos.copy(nextPos);
        b.idx = nextIdx;
        
        // Probabilidad de Splitting (Nuevas ramas)
        if (Math.random() < 0.28) {
            const splitDir = b.dir.clone().add(new THREE.Vector3((Math.random()-0.5)*1.5, (Math.random()-0.5)*1.5, (Math.random()-0.5)*1.5)).normalize();
            newBranches.push({ idx: nextIdx, pos: nextPos.clone(), dir: splitDir, generation: b.generation + 1 });
        }
        
        // Continuar rama actual (Probabilidad)
        if (Math.random() < 0.88) newBranches.push(b);
    }
    branches = newBranches;
    iterations++;
}

// Materiales y Geometría
const nodeGeometry = new THREE.BufferGeometry();
nodeGeometry.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
nodeGeometry.setDrawRange(0, nodeCount); 

const nodeMaterial = new THREE.PointsMaterial({
    color: 0x00F2FF, // Cian Eléctrico
    size: 0.35,
    transparent: true,
    opacity: 1.0,
    blending: THREE.AdditiveBlending // Suma luz para Bloom
});
const nodes = new THREE.Points(nodeGeometry, nodeMaterial);
networkGroup.add(nodes);

const lineGeom = new THREE.BufferGeometry();
lineGeom.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
lineGeom.setIndex(lineIndices);

const lineMaterial = new THREE.LineBasicMaterial({
    color: 0x0066FF, // Azul profundo vibrante para aristas
    transparent: true,
    opacity: 0.3,
    blending: THREE.AdditiveBlending
});
const linesMesh = new THREE.LineSegments(lineGeom, lineMaterial);
networkGroup.add(linesMesh);

// Conexiones visuales interactivas (Paralaje)
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;
const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - windowHalfX);
    mouseY = (event.clientY - windowHalfY);
});

// Ajuste Responsive
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    
    // Ajustar posición del objeto en móviles
    if(window.innerWidth < 768) {
        networkGroup.position.x = 0;
        networkGroup.position.y = 3; // Ligeramente más abajo en móvil por ser más grande
    } else {
        networkGroup.position.x = 6; // Centrando un poco más el rostro enorme (antes 10)
        networkGroup.position.y = 1;
    }
});

// Trigger inicial responsive
window.dispatchEvent(new Event('resize'));

// Animación Bucle (Render Loop)
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    // Rotación ultra suave del cielo de fondo
    particlesMesh.rotation.y = elapsedTime * 0.01;
    particlesMesh.rotation.z = elapsedTime * 0.005;
    // Quitar la rotación constante caótica para que la onda se aprecie bien
    // networkGroup.rotation.y = elapsedTime * 0.05;
    // networkGroup.rotation.x = elapsedTime * 0.02;

    // Actualizar Animación de Red Orgánica Viva (Sway & Interactividad)
    const positions = nodes.geometry.attributes.position.array;
    
    // Raycaster virtual para impacto de Mouse
    let virtualMouseX = (mouseX) * 0.04;
    let virtualMouseY = -(mouseY) * 0.04;

    for (let i = 0; i < nodeCount; i++) {
        const vel = nodeVelocities[i];
        
        // Sway Perlin trigonométrico para simular fluido
        const dx = Math.sin(elapsedTime * vel.speed + vel.phaseX) * vel.distFactor;
        const dy = Math.cos(elapsedTime * vel.speed + vel.phaseY) * vel.distFactor;
        const dz = Math.sin(elapsedTime * vel.speed + vel.phaseZ) * vel.distFactor;
        
        let targetX = vel.ox + dx;
        let targetY = vel.oy + dy;
        let targetZ = vel.oz + dz;
        
        // Repulsión magnética con el Mouse
        const distToMouse = Math.sqrt((targetX - virtualMouseX)**2 + (targetY - virtualMouseY)**2);
        if(distToMouse < 6) {
            const repulsion = (6 - distToMouse) * 0.4;
            targetX += ((targetX - virtualMouseX) / distToMouse) * repulsion;
            targetY += ((targetY - virtualMouseY) / distToMouse) * repulsion;
            // El AdditiveBlending y Bloom se disparan automáticamente al juntarse
        }
        
        positions[i * 3]     = targetX;
        positions[i * 3 + 1] = targetY;
        positions[i * 3 + 2] = targetZ;
    }
    
    // Notificar buffers para render
    nodes.geometry.attributes.position.needsUpdate = true;
    linesMesh.geometry.attributes.position.needsUpdate = true;

    // Efecto Paralaje con el Mouse (Inercia / Easing suave)
    targetX = mouseX * 0.001;
    targetY = mouseY * 0.001;
    
    // Mover la cámara ligeramente basada en scroll
    const scrollY = window.scrollY;
    
    networkGroup.rotation.y += 0.05 * (targetX - networkGroup.rotation.y);
    networkGroup.rotation.x += 0.05 * (targetY - networkGroup.rotation.x);
    // Acercamiento muy sutil en scroll
    camera.position.z = 25 - (scrollY * 0.005);

    composer.render();
}

animate();
