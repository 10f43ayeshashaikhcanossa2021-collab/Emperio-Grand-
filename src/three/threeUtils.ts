import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/**
 * Probes WebGL2 renderer string to detect software rasterizers (SwiftShader, llvmpipe, WARP)
 * without relying on user agent. Used strictly for rendering cost parameters.
 */
export function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/**
 * Configures modern ACESFilmic + SRGBColorSpace WebGLRenderer.
 */
export function createConfiguredRenderer(
  container: HTMLElement,
  isSoftwareGl: boolean,
  alpha = false,
): THREE.WebGLRenderer {
  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);
  return renderer;
}

/**
 * Populates scene.environment with procedural RoomEnvironment PMREM reflections
 * so brushed gold/brass and architectural marble reflect accurately.
 */
export function applyStudioEnvironment(renderer: THREE.WebGLRenderer, scene: THREE.Scene): void {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmremGenerator.dispose();
}

/**
 * Creates a procedural dark veined marble CanvasTexture in SRGBColorSpace.
 */
export function createMarbleFloorTexture(renderer: THREE.WebGLRenderer): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#141310';
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = 'rgba(165, 138, 97, 0.16)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 4; i++) {
      const p = (i * size) / 4;
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(232, 224, 210, 0.07)';
    ctx.lineWidth = 1.3;
    for (let v = 0; v < 20; v++) {
      ctx.beginPath();
      let x = (v * 79) % size;
      let y = 0;
      ctx.moveTo(x, y);
      for (let s = 1; s <= 8; s++) {
        x += Math.sin(v * 2.1 + s) * 28;
        y = (s * size) / 8;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(7, 7);
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return tex;
}

/**
 * Builds a multi-part procedural replica of Hotel Emperio Grand's signature
 * concentric ring crystal & brass chandelier (seen in the real lobby photo).
 */
export function createEmperioChandelier(isSoftwareGl: boolean): {
  group: THREE.Group;
  rings: THREE.Mesh[];
} {
  const group = new THREE.Group();
  const rings: THREE.Mesh[] = [];

  const brassMat = new THREE.MeshPhysicalMaterial({
    color: 0xc2a16b,
    metalness: 0.92,
    roughness: 0.16,
    anisotropy: 0.8,
  });

  const crystalEmissiveMat = new THREE.MeshStandardMaterial({
    color: 0xfff5e0,
    emissive: 0xffd082,
    emissiveIntensity: 1.55,
    roughness: 0.1,
    metalness: 0.08,
  });

  const darkStemMat = new THREE.MeshStandardMaterial({
    color: 0x24211d,
    metalness: 0.6,
    roughness: 0.45,
  });

  const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.58, 0.12, 28), brassMat);
  canopy.position.y = 1.45;
  group.add(canopy);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.35, 14), darkStemMat);
  stem.position.y = 0.78;
  group.add(stem);

  const tiers = [
    { radius: 1.62, tube: 0.048, y: 0.56, crystals: 24, tiltX: 0.06 },
    { radius: 1.08, tube: 0.042, y: 0.22, crystals: 16, tiltX: -0.08 },
    { radius: 0.64, tube: 0.036, y: -0.08, crystals: 12, tiltX: 0.04 },
  ];

  tiers.forEach((tier, idx) => {
    const ringPivot = new THREE.Group();
    ringPivot.position.y = tier.y;
    ringPivot.rotation.x = tier.tiltX;

    const brassRing = new THREE.Mesh(
      new THREE.TorusGeometry(tier.radius, tier.tube, 16, isSoftwareGl ? 36 : 64),
      brassMat,
    );
    brassRing.rotation.x = Math.PI / 2;
    ringPivot.add(brassRing);

    const glowRing = new THREE.Mesh(
      new THREE.TorusGeometry(tier.radius, tier.tube * 0.64, 12, isSoftwareGl ? 32 : 56),
      crystalEmissiveMat,
    );
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.y = -0.036;
    ringPivot.add(glowRing);

    for (let c = 0; c < 4; c++) {
      const ang = (c * Math.PI) / 2 + idx * 0.4;
      const wire = new THREE.Mesh(
        new THREE.CylinderGeometry(0.006, 0.006, 1.4 - tier.y, 6),
        darkStemMat,
      );
      wire.position.set(
        Math.cos(ang) * tier.radius * 0.92,
        (1.4 - tier.y) / 2,
        Math.sin(ang) * tier.radius * 0.92,
      );
      ringPivot.add(wire);
    }

    const crystalGeo = new THREE.OctahedronGeometry(0.034, 0);
    for (let k = 0; k < tier.crystals; k++) {
      const a = (k / tier.crystals) * Math.PI * 2;
      const node = new THREE.Mesh(crystalGeo, crystalEmissiveMat);
      node.position.set(Math.cos(a) * tier.radius, -0.058, Math.sin(a) * tier.radius);
      ringPivot.add(node);
    }

    rings.push(brassRing);
    group.add(ringPivot);
  });

  return { group, rings };
}

/**
 * Builds radial sculpted timber canopy ribs echoing Hotel Emperio Grand's
 * actual undulating wooden ceiling seen in the lobby photograph.
 */
export function createSculptedTimberCanopy(ribCount = 18): THREE.Group {
  const canopy = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x3b271a,
    roughness: 0.62,
    metalness: 0.08,
  });
  const warmAccentMat = new THREE.MeshStandardMaterial({
    color: 0xa58a61,
    roughness: 0.28,
    metalness: 0.85,
  });

  // Slim architectural curved ribs built via TubeGeometry along CatmullRomCurve3
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.6, 0.22, 0),
    new THREE.Vector3(2.9, -0.1, 0),
    new THREE.Vector3(4.4, 0.24, 0),
    new THREE.Vector3(5.9, 0.04, 0),
  ]);
  const ribGeo = new THREE.TubeGeometry(curve, 24, 0.024, 8, false);

  for (let i = 0; i < ribCount; i++) {
    const angle = (i / ribCount) * Math.PI * 2;
    const ribGroup = new THREE.Group();
    ribGroup.rotation.y = angle;

    const rib = new THREE.Mesh(ribGeo, woodMat);
    ribGroup.add(rib);

    const tipCap = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), warmAccentMat);
    tipCap.position.set(5.9, 0.04, 0);
    ribGroup.add(tipCap);

    canopy.add(ribGroup);
  }

  return canopy;
}

/**
 * Builds a beveled ExtrudeGeometry monumental brass & dark-stone arch portal.
 */
export function createBeveledArchPortal(width = 3.2, height = 4.4): THREE.Group {
  const portal = new THREE.Group();

  const outerShape = new THREE.Shape();
  const hw = width / 2;
  const archBaseY = height - hw;
  outerShape.moveTo(-hw, 0);
  outerShape.lineTo(-hw, archBaseY);
  outerShape.absarc(0, archBaseY, hw, Math.PI, 0, true);
  outerShape.lineTo(hw, 0);
  outerShape.lineTo(hw - 0.18, 0);
  outerShape.lineTo(hw - 0.18, archBaseY);
  outerShape.absarc(0, archBaseY, hw - 0.18, 0, Math.PI, false);
  outerShape.lineTo(-hw + 0.18, 0);
  outerShape.closePath();

  const archGeo = new THREE.ExtrudeGeometry(outerShape, {
    steps: 1,
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  archGeo.translate(0, 0, -0.11);

  const brassArchMat = new THREE.MeshPhysicalMaterial({
    color: 0xa58a61,
    metalness: 0.88,
    roughness: 0.22,
    anisotropy: 0.65,
  });

  const archMesh = new THREE.Mesh(archGeo, brassArchMat);
  archMesh.castShadow = true;
  portal.add(archMesh);

  // Two dark marble base plinths (bottom-center grounded at y = 0)
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x221f1a,
    roughness: 0.65,
    metalness: 0.1,
  });
  [-hw + 0.09, hw - 0.09].forEach((px) => {
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.42, 0.38), plinthMat);
    plinth.position.set(px, 0.21, 0);
    portal.add(plinth);
  });

  return portal;
}

/**
 * Builds a LatheGeometry sculpted ceremonial brass candelabra centerpiece
 * with 5 glowing candle flames for the banquet/atrium dais.
 */
export function createCandelabraCenterpiece(): {
  group: THREE.Group;
  flames: THREE.Mesh[];
} {
  const group = new THREE.Group();
  const flames: THREE.Mesh[] = [];

  const brassMat = new THREE.MeshPhysicalMaterial({
    color: 0xc8a46e,
    metalness: 0.92,
    roughness: 0.18,
  });
  const waxMat = new THREE.MeshStandardMaterial({
    color: 0xf4ede0,
    roughness: 0.72,
    metalness: 0.0,
  });
  const flameMat = new THREE.MeshStandardMaterial({
    color: 0xffe4a0,
    emissive: 0xffaa33,
    emissiveIntensity: 2.2,
    roughness: 0.1,
  });

  // Lathe turned central pedestal stem
  const lathePoints = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.26, 0),
    new THREE.Vector2(0.22, 0.07),
    new THREE.Vector2(0.08, 0.16),
    new THREE.Vector2(0.045, 0.42),
    new THREE.Vector2(0.11, 0.56),
    new THREE.Vector2(0.045, 0.72),
    new THREE.Vector2(0.09, 0.92),
    new THREE.Vector2(0, 0.94),
  ];
  const stem = new THREE.Mesh(new THREE.LatheGeometry(lathePoints, 28), brassMat);
  stem.castShadow = true;
  group.add(stem);

  // 4 curved candelabra arms + 1 central top candle
  const candleOffsets: [number, number, number][] = [
    [0, 0.94, 0],
    [-0.32, 0.78, 0],
    [0.32, 0.78, 0],
    [0, 0.78, -0.32],
    [0, 0.78, 0.32],
  ];

  candleOffsets.forEach(([cx, cy, cz], idx) => {
    if (idx > 0) {
      const armCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.56, 0),
        new THREE.Vector3(cx * 0.65, 0.58, cz * 0.65),
        new THREE.Vector3(cx, cy - 0.02, cz),
      ]);
      const arm = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 12, 0.014, 8, false), brassMat);
      group.add(arm);
    }

    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.025, 0.04, 14), brassMat);
    cup.position.set(cx, cy, cz);
    group.add(cup);

    const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.026, 0.18, 12), waxMat);
    candle.position.set(cx, cy + 0.1, cz);
    group.add(candle);

    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.055, 8), flameMat);
    flame.position.set(cx, cy + 0.22, cz);
    group.add(flame);
    flames.push(flame);
  });

  return { group, flames };
}

/**
 * Creates a soft theatrical spotlight cone beam (additive translucent glow).
 */
export function createSpotlightBeam(height = 4.2, radius = 1.35): THREE.Mesh {
  const geo = new THREE.ConeGeometry(radius, height, 28, 1, true);
  geo.translate(0, -height / 2, 0);

  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, 'rgba(255, 224, 168, 0.85)');
    grad.addColorStop(0.35, 'rgba(255, 215, 150, 0.32)');
    grad.addColorStop(1, 'rgba(255, 215, 150, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 128);
  }
  const gradTex = new THREE.CanvasTexture(canvas);
  gradTex.colorSpace = THREE.SRGBColorSpace;

  const mat = new THREE.MeshBasicMaterial({
    map: gradTex,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  return new THREE.Mesh(geo, mat);
}

/**
 * Builds a multi-part beveled architectural arch colonnade column for the 3D atrium.
 */
export function createArchPillar(height = 5.4): THREE.Group {
  const col = new THREE.Group();

  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0x2b2722,
    roughness: 0.72,
    metalness: 0.08,
  });

  const brassMat = new THREE.MeshPhysicalMaterial({
    color: 0xa58a61,
    metalness: 0.88,
    roughness: 0.24,
  });

  const base = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.34, 0.74), stoneMat);
  base.position.y = 0.17;
  base.castShadow = true;
  base.receiveShadow = true;
  col.add(base);

  const baseTrim = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.05, 0.78), brassMat);
  baseTrim.position.y = 0.365;
  col.add(baseTrim);

  const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.46, height - 0.72, 0.46), stoneMat);
  shaft.position.y = 0.39 + (height - 0.72) / 2;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  col.add(shaft);

  const inlay = new THREE.Mesh(new THREE.BoxGeometry(0.06, height - 0.85, 0.48), brassMat);
  inlay.position.y = shaft.position.y;
  col.add(inlay);

  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.28, 0.7), stoneMat);
  cap.position.y = height - 0.14;
  col.add(cap);

  return col;
}

/**
 * Disposes all geometries, materials, and textures in a Three.js scene graph cleanly.
 */
export function disposeSceneResources(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((m) => {
        const std = m as THREE.MeshStandardMaterial;
        std.map?.dispose();
        std.normalMap?.dispose();
        std.roughnessMap?.dispose();
        m.dispose();
      });
    }
  });
}
