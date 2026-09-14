// =============================================================================
//  HERO 3D MARK — Rainbow Prism Crystal (vanilla Three.js, vendored locally)
//  Vivid spectral color via large-area colored lighting + iridescent surface.
//  transform/opacity only motion; prefers-reduced-motion: static first frame.
//
//  >>> COLOR CONTROLS: LIGHT_* constants · ENV_GRAD stops · MARK_COLOR
// =============================================================================
import * as THREE from "/assets/js/vendor/three.module.js";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const MARK_COLOR = 0xc8e0ff; // pale blue-glass tint

// Simple white lights — roughness=0 so env map handles specular; lights provide diffuse fill
const LIGHT_RED    = { color: 0xffffff, intensity:  6.0, pos: [-5,  8, 8] };
const LIGHT_TEAL   = { color: 0xddeeff, intensity:  5.0, pos: [ 5,  5, 8] };
const LIGHT_VIOLET = { color: 0xaabbcc, intensity:  3.0, pos: [ 0, -6, 5] };

// Bright env for sharp mirror-like glass reflections
const ENV_GRAD = [
  [0.00, "#b0c4d8"], [0.25, "#e8f4ff"], [0.50, "#ffffff"],
  [0.75, "#e0eeff"], [1.00, "#b0c4d8"],
];

(async () => {
  const wrap = document.getElementById("hero-mark");
  if (!wrap) return;
  const canvas = wrap.querySelector("canvas");

  const ARROW_PATHS = [
    "M359.8,429l-51.1,52.2c-8.2,8.4-22.4,2.6-22.4-9.1l0,0c0-3.4,1.3-6.7,3.7-9.2l37.5-38.3L280,405.4l19.8-20.2l55.3,22.4c3.2,1.3,5.9,3.6,7.3,6.7C364.6,419.4,363.5,425.2,359.8,429z",
    "M281,441.7l50.8-51.9c2.4-2.4,3.9-5.7,4-9.1c0.1-5.6-3.2-10.4-8.2-12.4l-51.3-20.8c-8.6-3.5-18,2.9-18,12.2l0,0c0,5.3,3.2,10.1,8.2,12.1l33.2,13.5l-37.5,38.3c-2.4,2.5-3.7,5.7-3.7,9.2l0,0C258.6,444.3,272.8,450.1,281,441.7z"
  ];
  const PATH_CENTER = { cx: 297.8, cy: 413.6, scale: 0.05 };

  function parsePath(d) {
    const toks = (d.match(/([MmLlHhVvCcSsZz])|(-?\d*\.?\d+(?:e[-+]?\d+)?)/gi)) || [];
    let i = 0, cx = 0, cy = 0, sx = 0, sy = 0, cmd = "";
    const pts = [], num = () => parseFloat(toks[i++]);
    while (i < toks.length) {
      const t = toks[i];
      if (/^[MmLlHhVvCcSsZz]$/.test(t)) { cmd = t; i++; }
      if (cmd === "M" || cmd === "m") { let x = num(), y = num(); if (cmd === "m") { x += cx; y += cy; } cx = x; cy = y; sx = x; sy = y; pts.push([x, y]); cmd = (cmd === "m" ? "l" : "L"); }
      else if (cmd === "L" || cmd === "l") { let x = num(), y = num(); if (cmd === "l") { x += cx; y += cy; } cx = x; cy = y; pts.push([x, y]); }
      else if (cmd === "H" || cmd === "h") { let x = num(); if (cmd === "h") x += cx; cx = x; pts.push([x, cy]); }
      else if (cmd === "V" || cmd === "v") { let y = num(); if (cmd === "v") y += cy; cy = y; pts.push([cx, y]); }
      else if (cmd === "C" || cmd === "c") { let x1 = num(), y1 = num(), x2 = num(), y2 = num(), x = num(), y = num(); if (cmd === "c") { x1 += cx; y1 += cy; x2 += cx; y2 += cy; x += cx; y += cy; } const px = cx, py = cy; for (let s = 1; s <= 16; s++) { const u = s / 16, a = 1 - u; pts.push([a*a*a*px + 3*a*a*u*x1 + 3*a*u*u*x2 + u*u*u*x, a*a*a*py + 3*a*a*u*y1 + 3*a*u*u*y2 + u*u*u*y]); } cx = x; cy = y; }
      else if (cmd === "Z" || cmd === "z") { pts.push([sx, sy]); }
      else { i++; }
    }
    return pts;
  }

  function buildShapes() {
    const { cx, cy, scale } = PATH_CENTER;
    return ARROW_PATHS.map(d => {
      const shape = new THREE.Shape();
      parsePath(d).forEach((p, idx) => {
        const X = (p[0] - cx) * scale, Y = -(p[1] - cy) * scale;
        if (idx === 0) shape.moveTo(X, Y); else shape.lineTo(X, Y);
      });
      shape.closePath();
      return shape;
    });
  }

  function buildEnv(renderer) {
    const W = 2048, H = 1024;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");

    // Near-black base — high contrast so polished glass shows sharp reflections
    ctx.fillStyle = "#0a0f18";
    ctx.fillRect(0, 0, W, H);

    // Subtle blue-teal band for colored tints in glass reflections
    const hGrad = ctx.createLinearGradient(0, 0, W, 0);
    ENV_GRAD.forEach(([s, col]) => hGrad.addColorStop(s, col));
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = hGrad;
    ctx.fillRect(0, 0, W, H * 0.55);
    ctx.globalAlpha = 1.0;

    // Main key light — very bright, toward camera (+Z = u≈0.75)
    const kg = ctx.createRadialGradient(W*0.75, H*0.08, 0, W*0.75, H*0.08, W*0.18);
    kg.addColorStop(0, "rgba(255,255,255,1.0)");
    kg.addColorStop(0.4, "rgba(255,255,255,0.6)");
    kg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = kg; ctx.fillRect(0, 0, W, H);
    // Cool fill — left side
    const kg2 = ctx.createRadialGradient(W*0.20, H*0.15, 0, W*0.20, H*0.15, W*0.10);
    kg2.addColorStop(0, "rgba(180,220,255,0.8)");
    kg2.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = kg2; ctx.fillRect(0, 0, W, H);

    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;

    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envMap = pmrem.fromEquirectangular(tex).texture;
    tex.dispose();
    pmrem.dispose();
    return envMap;
  }

  // roughness:0.36 = wide specular lobes — each colored point light spreads across
  // ~35% of surface, so 3 lights together cover the full mark in distinct hues.
  // (roughness:0.08 = 1-pixel dots from each light, completely invisible in practice)
  function shimmerMaterial({ envMapIntensity, iridescenceIOR }) {
    return new THREE.MeshPhysicalMaterial({
      color: MARK_COLOR,
      metalness: 0.25,
      roughness: 0.02,
      ior: 1.52,
      transmission: 0.35,
      thickness: 3.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.0,
      iridescence: 0.8,
      iridescenceIOR,
      iridescenceThicknessRange: [120, 480],
      envMapIntensity,
      transparent: true,
    });
  }

  const W = () => wrap.clientWidth || 460, H = () => wrap.clientHeight || 460;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(W(), H(), false);
  // LinearToneMapping + exposure 1.0: preserves hue saturation, prevents white clips
  renderer.toneMapping = THREE.LinearToneMapping;
  renderer.toneMappingExposure = 1.3;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, W() / H(), 0.1, 100);
  camera.position.set(0, 0, 19.5);

  scene.environment = buildEnv(renderer);

  const pivot = new THREE.Group();
  const group = new THREE.Group();
  const extrude = { depth: 1.4, bevelEnabled: true, bevelThickness: 0.50, bevelSize: 0.46, bevelSegments: 5, steps: 1, curveSegments: 8 };

  const glassMat = shimmerMaterial({ envMapIntensity: 12.0, iridescenceIOR: 1.38 });
  const ringMat  = shimmerMaterial({ envMapIntensity: 12.0, iridescenceIOR: 1.38 });

  buildShapes().forEach(sh => group.add(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, extrude), glassMat)));
  group.add(new THREE.Mesh(new THREE.TorusGeometry(5.11, 0.42, 36, 220), ringMat));

  const box = new THREE.Box3().setFromObject(group);
  group.position.sub(box.getCenter(new THREE.Vector3()));
  group.scale.setScalar(0.92);
  pivot.add(group);
  scene.add(pivot);

  // White key — provides crisp edge highlights, makes glass look shiny
  const key = new THREE.DirectionalLight(0xffffff, 2.5);
  key.position.set(3, 8, 6);
  scene.add(key);

  // Triangle of vivid colored lights — Red/Teal/Violet from three directions
  for (const { color, intensity, pos } of [LIGHT_RED, LIGHT_TEAL, LIGHT_VIOLET]) {
    const pl = new THREE.PointLight(color, intensity, 60);
    pl.position.set(...pos);
    scene.add(pl);
  }

  // Soft blue ambient fill so dark areas aren't pure black
  scene.add(new THREE.AmbientLight(0xffffff, 0.4));

  let px = 0, py = 0;
  wrap.addEventListener("pointermove", (e) => {
    const r = wrap.getBoundingClientRect();
    px = ((e.clientX - r.left) / r.width - 0.5) * 2;
    py = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });
  wrap.addEventListener("pointerleave", () => { px = 0; py = 0; });

  new ResizeObserver(() => {
    renderer.setSize(W(), H(), false);
    camera.aspect = W() / H(); camera.updateProjectionMatrix();
  }).observe(wrap);

  pivot.rotation.y = 0.55;
  pivot.rotation.x = 0.20;

  renderer.render(scene, camera);
  canvas.style.setProperty("opacity", "1", "important");

  if (reduceMotion) return;

  let t = 0;
  function tick() {
    t += 0.016;
    const tiltX = px * 0.38, tiltY = py * 0.22;
    pivot.rotation.y = Math.sin(t * 0.45) * 0.42 + tiltX;
    pivot.rotation.x = Math.sin(t * 0.38) * 0.10 + tiltY;
    pivot.position.y = Math.sin(t * 0.80) * 0.16;
    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})().catch(err => { window.__bfError = err.message; });
