import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

/**
 * Shared PBR material presets tuned for warm North Indian bridal lighting.
 */
function createMaterialPalette() {
  return {
    roseGold: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#d99199"),
      metalness: 0.96,
      roughness: 0.14,
      clearcoat: 0.35,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.45,
    }),
    gold22K: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#f0c15a"),
      metalness: 0.97,
      roughness: 0.13,
      clearcoat: 0.3,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.5,
    }),
    gold18K: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#e8c97a"),
      metalness: 0.95,
      roughness: 0.15,
      clearcoat: 0.25,
      envMapIntensity: 1.4,
    }),
    silver925: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#eef1f6"),
      metalness: 0.96,
      roughness: 0.12,
      clearcoat: 0.4,
      envMapIntensity: 1.55,
    }),
    diamond: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#ffffff"),
      metalness: 0.05,
      roughness: 0.03,
      transmission: 0.9,
      ior: 2.417,
      thickness: 0.85,
      reflectivity: 1.0,
      clearcoat: 1.0,
      envMapIntensity: 2.1,
    }),
    ruby: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#9e142a"),
      metalness: 0.12,
      roughness: 0.08,
      transmission: 0.48,
      ior: 1.77,
      thickness: 0.5,
      clearcoat: 0.9,
      envMapIntensity: 1.6,
    }),
    pearl: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#fff7f2"),
      metalness: 0.08,
      roughness: 0.22,
      clearcoat: 0.85,
      clearcoatRoughness: 0.15,
      iridescence: 0.65,
      iridescenceIOR: 1.35,
      envMapIntensity: 1.2,
    }),
    silkCord: new THREE.MeshStandardMaterial({
      color: new THREE.Color("#7c1d2e"),
      roughness: 0.78,
      metalness: 0.05,
    }),
  };
}

function selectPrimaryMetal(palette, metalType = "Rose Gold") {
  const key = String(metalType).toLowerCase();
  if (key.includes("silver") || key.includes("925")) return palette.silver925;
  if (key.includes("22k") || key === "gold") return palette.gold22K;
  if (key.includes("18k")) return palette.gold18K;
  return palette.roseGold;
}

/**
 * Configure renderer with studio RoomEnvironment for realistic metallic highlights.
 */
function setupStudioRenderer(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();

  const warmKey = new THREE.DirectionalLight(0xfff1dc, 2.2);
  warmKey.position.set(4, 6, 5);
  scene.add(warmKey);

  const roseFill = new THREE.DirectionalLight(0xffd5da, 1.35);
  roseFill.position.set(-5, 2, 3);
  scene.add(roseFill);

  const rimLight = new THREE.PointLight(0xffdf9e, 1.8, 22);
  rimLight.position.set(0, -3, -4);
  scene.add(rimLight);

  return { renderer, scene };
}

/* ==================== PROCEDURAL 3D JEWELRY BUILDERS ==================== */

function buildRoyalRingGroup(palette, metalMat) {
  const group = new THREE.Group();

  // Comfort-fit primary band
  const bandGeo = new THREE.TorusGeometry(1.02, 0.145, 32, 96);
  const band = new THREE.Mesh(bandGeo, metalMat);
  band.rotation.x = Math.PI * 0.1;
  group.add(band);

  // Inner milgrain accent rails
  const railGeo = new THREE.TorusGeometry(1.02, 0.025, 16, 72);
  const railA = new THREE.Mesh(railGeo, palette.gold22K);
  railA.position.z = 0.11;
  railA.rotation.x = Math.PI * 0.1;
  const railB = railA.clone();
  railB.position.z = -0.11;
  group.add(railA, railB);

  // Gallery crown & prongs at top of band
  const crown = new THREE.Group();
  crown.position.set(0, 1.15, 0);

  const bezelGeo = new THREE.CylinderGeometry(0.38, 0.25, 0.24, 24);
  const bezel = new THREE.Mesh(bezelGeo, metalMat);
  crown.add(bezel);

  // Central faceted solitaire gem
  const gemGeo = new THREE.OctahedronGeometry(0.36, 1);
  gemGeo.scale(1, 0.85, 1);
  const gem = new THREE.Mesh(gemGeo, palette.diamond);
  gem.position.y = 0.2;
  crown.add(gem);

  // 6 cathedral prongs + halo polki stones
  const prongGeo = new THREE.CylinderGeometry(0.026, 0.032, 0.34, 12);
  const haloGemGeo = new THREE.OctahedronGeometry(0.072, 0);
  for (let i = 0; i < 10; i++) {
    const angle = (i / 10) * Math.PI * 2;
    const hGem = new THREE.Mesh(haloGemGeo, i % 2 === 0 ? palette.diamond : palette.ruby);
    hGem.position.set(Math.cos(angle) * 0.42, 0.08, Math.sin(angle) * 0.42);
    crown.add(hGem);

    if (i < 6) {
      const pAngle = (i / 6) * Math.PI * 2;
      const prong = new THREE.Mesh(prongGeo, metalMat);
      prong.position.set(Math.cos(pAngle) * 0.3, 0.16, Math.sin(pAngle) * 0.3);
      prong.rotation.z = -Math.cos(pAngle) * 0.22;
      prong.rotation.x = Math.sin(pAngle) * 0.22;
      crown.add(prong);
    }
  }

  // Side shoulder accent stones along the shank
  const sideGemGeo = new THREE.OctahedronGeometry(0.068, 0);
  [-0.55, -0.35, 0.35, 0.55].forEach((offset) => {
    const angle = Math.PI / 2 - offset;
    const sGem = new THREE.Mesh(sideGemGeo, palette.diamond);
    sGem.position.set(Math.cos(angle) * 1.15, Math.sin(angle) * 1.15 - 1.15, 0);
    crown.add(sGem);
  });

  group.add(crown);
  group.position.y = -0.18;
  group.rotation.set(0.28, -0.45, 0.06);
  return { group, band, bezel, crown };
}

function buildNecklaceGroup(palette, metalMat) {
  const group = new THREE.Group();

  // Choker arc
  const chokerCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.35, 0.9, -0.35),
    new THREE.Vector3(-0.95, 0.18, 0.15),
    new THREE.Vector3(0, -0.15, 0.32),
    new THREE.Vector3(0.95, 0.18, 0.15),
    new THREE.Vector3(1.35, 0.9, -0.35),
  ]);
  const chokerMesh = new THREE.Mesh(new THREE.TubeGeometry(chokerCurve, 64, 0.085, 16, false), metalMat);
  group.add(chokerMesh);

  // Outer Rani Haar strand
  const haarCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.55, 1.05, -0.45),
    new THREE.Vector3(-1.25, -0.25, 0.1),
    new THREE.Vector3(0, -1.05, 0.36),
    new THREE.Vector3(1.25, -0.25, 0.1),
    new THREE.Vector3(1.55, 1.05, -0.45),
  ]);
  const haarMesh = new THREE.Mesh(new THREE.TubeGeometry(haarCurve, 72, 0.055, 14, false), metalMat);
  group.add(haarMesh);

  // Kundan stones along both arcs
  const stoneGeo = new THREE.OctahedronGeometry(0.095, 0);
  const pearlGeo = new THREE.SphereGeometry(0.065, 16, 16);
  for (let i = 1; i <= 9; i++) {
    const t = i / 10;
    const p1 = chokerCurve.getPoint(t);
    const stone = new THREE.Mesh(stoneGeo, i === 5 ? palette.ruby : palette.diamond);
    stone.position.copy(p1).add(new THREE.Vector3(0, 0, 0.08));
    group.add(stone);

    const drop = new THREE.Mesh(pearlGeo, palette.pearl);
    drop.position.copy(p1).add(new THREE.Vector3(0, -0.16, 0.05));
    group.add(drop);
  }

  // Grand central pendant medallion
  const pendant = new THREE.Group();
  pendant.position.set(0, -1.16, 0.38);

  const plaque = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.09, 8), metalMat);
  plaque.rotation.x = Math.PI / 2;
  pendant.add(plaque);

  const centerRuby = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 1), palette.ruby);
  centerRuby.position.z = 0.07;
  pendant.add(centerRuby);

  [-0.22, 0, 0.22].forEach((xOff, idx) => {
    const p = new THREE.Mesh(new THREE.SphereGeometry(idx === 1 ? 0.09 : 0.07, 16, 16), palette.pearl);
    p.position.set(xOff, idx === 1 ? -0.45 : -0.37, 0.02);
    pendant.add(p);
  });

  group.add(pendant);
  group.position.y = 0.1;
  return group;
}

function buildPayalGroup(palette, metalMat) {
  const group = new THREE.Group();

  // Twin overlapping anklet hoops
  const hoopGeo = new THREE.TorusGeometry(1.12, 0.055, 20, 84);
  const hoop1 = new THREE.Mesh(hoopGeo, metalMat);
  hoop1.rotation.x = Math.PI / 2.25;
  hoop1.position.y = 0.12;

  const hoop2 = new THREE.Mesh(hoopGeo, metalMat);
  hoop2.rotation.x = Math.PI / 2.25;
  hoop2.rotation.z = 0.25;
  hoop2.position.set(0.18, -0.25, 0.15);

  group.add(hoop1, hoop2);

  // Dangling ghungroo bells along front rim
  const bellGeo = new THREE.SphereGeometry(0.072, 14, 14);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const bell = new THREE.Mesh(bellGeo, i % 4 === 0 ? palette.roseGold : metalMat);
    bell.position.set(Math.cos(a) * 1.14, 0.02 + Math.sin(a) * 0.22, Math.sin(a) * 1.05);
    group.add(bell);
  }

  // Ornamental clasp flower
  const clasp = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), palette.ruby);
  clasp.position.set(0, -0.05, 1.1);
  group.add(clasp);

  return group;
}

function buildJhumkaGroup(palette, metalMat) {
  const group = new THREE.Group();

  function makeSingleJhumka(xOffset) {
    const ear = new THREE.Group();
    ear.position.x = xOffset;

    // Top Chandbali stud
    const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 20), metalMat);
    stud.rotation.x = Math.PI / 2;
    stud.position.y = 0.92;
    ear.add(stud);

    const studGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 1), palette.diamond);
    studGem.position.set(0, 0.92, 0.06);
    ear.add(studGem);

    // Crescent Chandbali frame
    const crescent = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.065, 16, 48, Math.PI * 1.35), metalMat);
    crescent.rotation.z = Math.PI * 0.82;
    crescent.position.y = 0.36;
    ear.add(crescent);

    // Jhumka Dome Bell
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.44, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.52),
      metalMat
    );
    dome.position.y = -0.38;
    ear.add(dome);

    // Rim pearls
    const pearlGeo = new THREE.SphereGeometry(0.062, 14, 14);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const pearl = new THREE.Mesh(pearlGeo, palette.pearl);
      pearl.position.set(Math.cos(a) * 0.43, -0.46, Math.sin(a) * 0.43);
      ear.add(pearl);
    }

    const dropRuby = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), palette.ruby);
    dropRuby.position.y = -0.62;
    ear.add(dropRuby);

    return ear;
  }

  group.add(makeSingleJhumka(-0.78), makeSingleJhumka(0.78));
  group.position.y = -0.1;
  return group;
}

function buildBajubandGroup(palette, metalMat) {
  const group = new THREE.Group();

  // Open C-shaped royal armlet cuff
  const cuff = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.14, 22, 64, Math.PI * 1.45), metalMat);
  cuff.rotation.x = Math.PI / 2;
  cuff.rotation.z = -Math.PI * 0.22;
  group.add(cuff);

  // Braided silk tie cords at open ends
  const cordGeo = new THREE.CylinderGeometry(0.032, 0.025, 0.9, 10);
  const cordLeft = new THREE.Mesh(cordGeo, palette.silkCord);
  cordLeft.position.set(-0.92, -0.2, -0.78);
  cordLeft.rotation.z = 0.4;
  const cordRight = new THREE.Mesh(cordGeo, palette.silkCord);
  cordRight.position.set(0.92, -0.2, -0.78);
  cordRight.rotation.z = -0.4;
  group.add(cordLeft, cordRight);

  // Central Jadau Medallion
  const medallion = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.12, 8), metalMat);
  medallion.rotation.x = Math.PI / 2;
  medallion.position.set(0, 0.05, 1.12);
  group.add(medallion);

  const centerGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 1), palette.ruby);
  centerGem.position.set(0, 0.05, 1.2);
  group.add(centerGem);

  // Flanking Kundan petals
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const kGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), palette.diamond);
    kGem.position.set(Math.cos(a) * 0.34, 0.05 + Math.sin(a) * 0.34, 1.18);
    group.add(kGem);
  }

  group.rotation.x = 0.25;
  return group;
}

function buildNathGroup(palette, metalMat) {
  const group = new THREE.Group();

  // Grand bridal nose ring hoop
  const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.045, 20, 84), metalMat);
  group.add(hoop);

  // Kundan floral crest at lower right arc
  const cluster = new THREE.Group();
  cluster.position.set(0.65, -0.65, 0.04);

  const centerRuby = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 1), palette.ruby);
  cluster.add(centerRuby);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.OctahedronGeometry(0.085, 0), palette.diamond);
    petal.position.set(Math.cos(a) * 0.19, Math.sin(a) * 0.19, 0);
    cluster.add(petal);
  }
  group.add(cluster);

  // Pearl droplets
  [-0.15, 0, 0.15].forEach((offset, idx) => {
    const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 16), palette.pearl);
    pearl.position.set(0.65 + offset, -0.92 - (idx === 1 ? 0.08 : 0), 0.04);
    group.add(pearl);
  });

  // Sweeping beaded chain toward ear
  const chainCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.88, 0.2, 0),
    new THREE.Vector3(1.25, 0.55, -0.25),
    new THREE.Vector3(1.58, 0.85, -0.45),
  ]);
  const chain = new THREE.Mesh(new THREE.TubeGeometry(chainCurve, 32, 0.02, 8, false), metalMat);
  group.add(chain);

  for (let i = 1; i <= 6; i++) {
    const pt = chainCurve.getPoint(i / 7);
    const bead = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 12), palette.pearl);
    bead.position.copy(pt);
    group.add(bead);
  }

  group.position.x = -0.25;
  group.rotation.y = -0.22;
  return group;
}

function buildProceduralProduct(category, metalType, palette) {
  const metalMat = selectPrimaryMetal(palette, metalType);
  switch (category) {
    case "necklace":
      return buildNecklaceGroup(palette, metalMat);
    case "payal":
      return buildPayalGroup(palette, metalMat);
    case "jhumka":
      return buildJhumkaGroup(palette, metalMat);
    case "bajuband":
      return buildBajubandGroup(palette, metalMat);
    case "nath":
      return buildNathGroup(palette, metalMat);
    case "ring":
    default:
      return buildRoyalRingGroup(palette, metalMat).group;
  }
}

/* ==================== HERO 3D SCENE ==================== */

export function initHeroScene(canvas) {
  if (!canvas) return null;

  let studio;
  try {
    studio = setupStudioRenderer(canvas);
  } catch (err) {
    console.warn("WebGL unavailable for Hero 3D scene:", err);
    return null;
  }

  const { renderer, scene } = studio;
  const palette = createMaterialPalette();

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0.75, 4.4);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.65;

  const ringParts = buildRoyalRingGroup(palette, palette.roseGold);
  const heroGroup = ringParts.group;
  scene.add(heroGroup);

  // Floating Rose-Gold Shimmer Particles
  const particleCount = 110;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 5.8;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 4.4;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 3.8;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xd48e98,
    size: 0.055,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  let pointerX = 0;
  let pointerY = 0;
  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  });

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const width = parent.clientWidth || 420;
    const height = parent.clientHeight || 420;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas.parentElement);

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    heroGroup.position.y = -0.18 + Math.sin(t * 1.4) * 0.06;
    particles.rotation.y = t * 0.08 + pointerX * 0.28;
    particles.rotation.x = pointerY * 0.18;

    controls.update();
    renderer.render(scene, camera);
  }
  animate();

  return {
    setHeroMetal(metalKey) {
      let targetMat = palette.roseGold;
      if (metalKey === "gold") targetMat = palette.gold22K;
      if (metalKey === "silver") targetMat = palette.silver925;

      ringParts.band.material = targetMat;
      ringParts.bezel.material = targetMat;
      ringParts.crown.children.forEach((child) => {
        if (child.geometry && child.geometry.type === "CylinderGeometry") {
          child.material = targetMat;
        }
      });
    },
  };
}

/* ==================== 360° PRODUCT TURNTABLE VIEWER ==================== */

export function initProductViewer(canvas) {
  if (!canvas) return null;

  let studio;
  try {
    studio = setupStudioRenderer(canvas);
  } catch (err) {
    console.warn("WebGL unavailable for Product 3D viewer:", err);
    return null;
  }

  const { renderer, scene } = studio;
  const palette = createMaterialPalette();
  const gltfLoader = new GLTFLoader();

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  const defaultCamPos = new THREE.Vector3(0, 0.85, 4.5);
  camera.position.copy(defaultCamPos);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.minDistance = 2.4;
  controls.maxDistance = 7.5;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 2.0;

  let currentModel = null;

  function clearCurrentModel() {
    if (!currentModel) return;
    scene.remove(currentModel);
    currentModel.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
    });
    currentModel = null;
  }

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const width = parent.clientWidth || 500;
    const height = parent.clientHeight || 410;
    if (width === 0 || height === 0) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas.parentElement);

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    if (currentModel) {
      currentModel.position.y = Math.sin(t * 1.3) * 0.05;
    }
    controls.update();
    renderer.render(scene, camera);
  }
  animate();

  return {
    resize,
    clear() {
      clearCurrentModel();
      controls.autoRotate = false;
    },
    setAutoRotate(enabled) {
      controls.autoRotate = Boolean(enabled);
    },
    resetCamera() {
      camera.position.copy(defaultCamPos);
      controls.target.set(0, 0, 0);
      controls.update();
    },
    showProductModel(product) {
      clearCurrentModel();
      this.resetCamera();

      // Load custom .glb when provided, seamlessly falling back to procedural Three.js jewelry
      if (product.model3DSrc) {
        gltfLoader.load(
          product.model3DSrc,
          (gltf) => {
            clearCurrentModel();
            currentModel = gltf.scene;
            scene.add(currentModel);
          },
          undefined,
          () => {
            currentModel = buildProceduralProduct(product.category, product.metalType, palette);
            scene.add(currentModel);
          }
        );
      } else {
        currentModel = buildProceduralProduct(product.category, product.metalType, palette);
        scene.add(currentModel);
      }
      requestAnimationFrame(resize);
    },
  };
}
