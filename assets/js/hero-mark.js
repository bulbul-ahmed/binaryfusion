// =============================================================================
//  HERO 3D MARK — Sapphire glass (vanilla Three.js, vendored locally)
//  Vivid spectral color via large-area colored lighting + iridescent surface.
//  transform/opacity only motion; prefers-reduced-motion: static first frame.
//
//  >>> COLOR CONTROLS: LIGHT_* constants · ENV_GRAD stops · MARK_COLOR
// =============================================================================
import * as THREE from "/assets/js/vendor/three.module.js";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// DEFAULT = "sapphire" (deep brand-blue gem, smooth rounded edges — owner-approved).
// Reference variants kept via ?mark=original | crystal | frost | chrome | glass | prism | ai
const STYLE = (() => {
  const s = new URLSearchParams(location.search).get("mark");
  return ["original", "crystal", "frost", "chrome", "glass", "prism", "ai"].includes(s) ? s : "sapphire";
})();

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

  // Studio env for preview styles: dark base + horizon band + rectangular
  // softboxes (rectangles give crisp, readable edge reflections on glass/metal).
  function buildStudioEnv(renderer, { base, band, bandAlpha, boxes, soft = [] }) {
    const W = 2048, H = 1024;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    ctx.fillStyle = base; ctx.fillRect(0, 0, W, H);
    const v = ctx.createLinearGradient(0, 0, 0, H);
    band.forEach(([s, col]) => v.addColorStop(s, col));
    ctx.globalAlpha = bandAlpha; ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 1;
    for (const [x, y, w, h, col] of boxes) {
      ctx.fillStyle = col;
      ctx.fillRect(x * W, y * H, w * W, h * H);
    }
    // soft elliptical lights: [cx, cy, rx, ry, "r,g,b", alpha] — feathered, no hard edges
    for (const [cx, cy, rx, ry, rgb, a] of soft) {
      ctx.save(); ctx.translate(cx * W, cy * H); ctx.scale(rx * W, ry * H);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(0.55, `rgba(${rgb},${a * 0.55})`); g.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = g; ctx.fillRect(-1, -1, 2, 2); ctx.restore();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envMap = pmrem.fromEquirectangular(tex).texture;
    tex.dispose(); pmrem.dispose();
    return envMap;
  }

  // Preview styles. Each returns { arrows, ring, env, lights, exposure }.
  // Colours stay inside brand: azure #00B1FF · blue #007ABF · deep #0046A6 · ink · white.
  const STYLES = {
    // 1 — True clear crystal: full transmission, blue depth in thick parts, sharp softbox edges
    crystal: () => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff, metalness: 0, roughness: 0.0,
        transmission: 1.0, thickness: 2.6, ior: 1.5,
        attenuationColor: 0x3aa8ff, attenuationDistance: 9,
        specularIntensity: 1, clearcoat: 1, clearcoatRoughness: 0,
        envMapIntensity: 3.6,
      });
      return {
        arrows: mat, ring: mat,
        env: { base: "#05080f", bandAlpha: 0.35,
          band: [[0, "#05080f"], [0.46, "#0046a6"], [0.52, "#007abf"], [1, "#05080f"]],
          boxes: [[0.62, 0.08, 0.22, 0.16, "#ffffff"], [0.12, 0.18, 0.08, 0.30, "#e6f4ff"],
                  [0.40, 0.70, 0.30, 0.05, "#9fd8ff"], [0.88, 0.30, 0.05, 0.25, "#ffffff"]] },
        lights: [[0xffffff, 3.0, [-5, 8, 8]], [0xcfeaff, 2.0, [6, 2, 6]]],
        exposure: 0.95,
      };
    },
    // 2 — Frosted glass ring + solid brand-blue arrows with a soft inner glow
    frost: () => ({
      ring: new THREE.MeshPhysicalMaterial({
        color: 0xf4faff, metalness: 0, roughness: 0.42,
        transmission: 1.0, thickness: 1.6, ior: 1.45,
        attenuationColor: 0xbfe6ff, attenuationDistance: 4,
        clearcoat: 0.6, clearcoatRoughness: 0.35, envMapIntensity: 1.6,
      }),
      arrows: new THREE.MeshPhysicalMaterial({
        color: 0x0058b0, metalness: 0.0, roughness: 0.22,
        emissive: 0x007abf, emissiveIntensity: 0.35,
        clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 0.9,
      }),
      env: { base: "#e9f3fc", bandAlpha: 0.6,
        band: [[0, "#ffffff"], [0.5, "#cfe6f8"], [1, "#9fc4e4"]],
        boxes: [[0.62, 0.10, 0.24, 0.18, "#ffffff"], [0.10, 0.20, 0.10, 0.26, "#ffffff"]] },
      lights: [[0xffffff, 3.0, [-5, 8, 8]], [0x00b1ff, 6.0, [0, 0, 1.5]], [0xdcefff, 2.0, [5, -4, 6]]],
      exposure: 1.0,
    }),
    // 3 — Polished blue-tinted chrome reflecting a blue studio
    chrome: () => ({
      ring: new THREE.MeshPhysicalMaterial({
        color: 0xdbe9f7, metalness: 1, roughness: 0.07,
        clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.5,
      }),
      arrows: new THREE.MeshPhysicalMaterial({
        color: 0x9ccff5, metalness: 1, roughness: 0.09,
        clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.6,
      }),
      env: { base: "#0b1220", bandAlpha: 1,
        band: [[0, "#0b1220"], [0.38, "#0046a6"], [0.5, "#00b1ff"], [0.56, "#007abf"], [0.75, "#0b1220"], [1, "#05080f"]],
        boxes: [[0.60, 0.06, 0.26, 0.14, "#ffffff"], [0.08, 0.14, 0.12, 0.10, "#ffffff"],
                [0.30, 0.30, 0.04, 0.22, "#e6f4ff"], [0.85, 0.22, 0.03, 0.30, "#ffffff"]] },
      lights: [[0xffffff, 2.0, [-5, 8, 8]]],
      exposure: 1.1,
    }),
    // 4 — Real clear glass: full refraction of a hidden backdrop, dark/white studio edges
    glass: () => {
      const mat = realGlass({ dispersion: 0, ior: 1.5, thickness: 2.4, iridescence: 0 });
      return { arrows: mat, ring: mat, env: STUDIO_GLASS_ENV,
        backdrop: { streaks: false, core: 0 },
        lights: [[0xffffff, 2.0, [-5, 8, 8]]], exposure: 1.0 };
    },
    // 5 — Prism: real glass + chromatic dispersion (rainbow fringes) + thin-film sheen
    prism: () => {
      const mat = realGlass({ dispersion: 24, ior: 1.9, thickness: 3.6, iridescence: 1.0, film: [80, 900] });
      return { arrows: mat, ring: mat, env: STUDIO_GLASS_ENV,
        backdrop: { streaks: true, core: 0 },
        lights: [[0xffffff, 2.0, [-5, 8, 8]]], exposure: 1.0 };
    },
    // 7 — Sapphire: deep brand-blue gem, crisp chamfers, soft studio. No stripes, no dots.
    sapphire: () => {
      const gem = (att, dist) => new THREE.MeshPhysicalMaterial({
        color: 0xffffff, metalness: 0, roughness: 0.03,
        transmission: 1, thickness: 3, ior: 1.52,
        attenuationColor: att, attenuationDistance: dist,
        specularIntensity: 1, clearcoat: 1, clearcoatRoughness: 0.02,
        envMapIntensity: 4.6,
      });
      return {
        arrows: gem(0x1668e0, 4.2), ring: gem(0x2f9cf0, 5.5),
        // full round-over: bevel spans nearly the whole edge, welded normals = no crease anywhere
        extrude: { depth: 0.9, bevelThickness: 0.60, bevelSize: 0.44, bevelOffset: 0.02, bevelSegments: 28, curveSegments: 24 },
        smooth: true,
        env: { base: "#0b1220", bandAlpha: 1,
          band: [[0, "#27405f"], [0.5, "#101b2e"], [1, "#05080f"]],
          boxes: [[0.66, 0.20, 0.012, 0.22, "#ffffff"], [0.84, 0.16, 0.008, 0.26, "#ffffff"]],
          soft: [[0.70, 0.12, 0.22, 0.22, "255,255,255", 1], [0.18, 0.22, 0.12, 0.28, "235,245,255", 1],
                 [0.45, 0.02, 0.45, 0.12, "220,235,250", 0.9], [0.92, 0.55, 0.07, 0.22, "0,177,255", 0.7],
                 [0.78, 0.36, 0.16, 0.14, "255,255,255", 0.55], [0.60, 0.26, 0.07, 0.10, "255,255,255", 1], [0.60, 0.62, 0.20, 0.06, "120,200,255", 0.5]] },
        backdrop: { streaks: false, core: 0, sapphire: true },
        lights: [], exposure: 1.05,
      };
    },
    // 6 — AI core: clear glass, light dispersion, azure light glowing from inside
    ai: () => {
      const mat = realGlass({ dispersion: 5, ior: 1.6, thickness: 2.8, iridescence: 0.3 });
      return { arrows: mat, ring: mat, env: STUDIO_GLASS_ENV,
        backdrop: { streaks: true, core: 1 },
        lights: [[0xffffff, 2.0, [-5, 8, 8]], [0x00b1ff, 3.0, [0, 0, 3]]], exposure: 1.0 };
    },
  };

  function realGlass({ dispersion, ior, thickness, iridescence, film = [200, 640] }) {
    return new THREE.MeshPhysicalMaterial({
      color: 0xffffff, metalness: 0, roughness: 0,
      transmission: 1, thickness, ior, dispersion,
      attenuationColor: 0xdcefff, attenuationDistance: 14,
      specularIntensity: 1, clearcoat: 1, clearcoatRoughness: 0,
      iridescence, iridescenceIOR: 1.3, iridescenceThicknessRange: film,
      envMapIntensity: 2.6,
    });
  }

  // Studio for real glass: ink room, white softboxes + thin ink bars = crisp glass edges
  const STUDIO_GLASS_ENV = { base: "#0b1220", bandAlpha: 0.7,
    band: [[0, "#0b1220"], [0.46, "#3a5a80"], [0.5, "#ffffff"], [0.54, "#3a5a80"], [1, "#0b1220"]],
    boxes: [[0.60, 0.06, 0.24, 0.16, "#ffffff"], [0.10, 0.12, 0.10, 0.22, "#ffffff"],
            [0.34, 0.34, 0.02, 0.30, "#0b1220"], [0.78, 0.30, 0.02, 0.32, "#0b1220"],
            [0.46, 0.18, 0.06, 0.06, "#ffffff"]] };

  // Hidden backdrop: only drawn inside the transmission pass, so the glass has a
  // real scene to refract (matches the hero's pale bg + azure glow). Invisible on page.
  function buildBackdrop({ streaks, core, sapphire }) {
    const S = 1024, c = document.createElement("canvas"); // eslint-disable-line
    c.width = c.height = S;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#f2f7fc"; ctx.fillRect(0, 0, S, S);
    const g = ctx.createRadialGradient(S/2, S/2, 0, S/2, S/2, S*0.48);
    g.addColorStop(0, "rgba(0,122,191,0.55)"); g.addColorStop(0.6, "rgba(0,177,255,0.22)"); g.addColorStop(1, "rgba(0,177,255,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
    if (sapphire) { // smooth light field: bright upper-left → azure → deep lower-right
      const l = ctx.createLinearGradient(S*0.2, S*0.15, S*0.8, S*0.85);
      l.addColorStop(0, "#ffffff"); l.addColorStop(0.45, "#9fdcff"); l.addColorStop(1, "#1a5fc0");
      ctx.fillStyle = l; ctx.fillRect(0, 0, S, S);
      const h = ctx.createRadialGradient(S*0.40, S*0.36, 0, S*0.40, S*0.36, S*0.30);
      h.addColorStop(0, "rgba(255,255,255,0.95)"); h.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = h; ctx.fillRect(0, 0, S, S);
    }
    if (streaks) { // contrast edges for dispersion to split into spectra
      ctx.save(); ctx.translate(S/2, S/2); ctx.rotate(-0.55);
      [[-320, 8, "#ffffff"], [-250, 18, "#0046a6"], [-150, 6, "#ffffff"], [-40, 22, "#007abf"], [30, 6, "#ffffff"],
       [120, 16, "#0046a6"], [200, 5, "#ffffff"], [300, 20, "#007abf"]]
        .forEach(([x, w, col]) => { ctx.fillStyle = col; ctx.fillRect(x, -S, w, S * 2); });
      ctx.restore();
    }
    if (core) {
      const k = ctx.createRadialGradient(S/2, S/2, 0, S/2, S/2, S*0.34);
      k.addColorStop(0, "rgba(255,255,255,1)"); k.addColorStop(0.3, "rgba(150,225,255,1)");
      k.addColorStop(0.65, "rgba(0,177,255,0.9)"); k.addColorStop(1, "rgba(0,122,191,0)");
      ctx.fillStyle = k; ctx.fillRect(0, 0, S, S);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), mat);
    mesh.position.z = -5;
    // draw colour only into the transmission render target, never the visible canvas
    mesh.onBeforeRender = (r) => {
      const inPass = r.getRenderTarget() !== null;
      mat.colorWrite = inPass; mat.depthWrite = inPass;
    };
    return mesh;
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
  // touch devices: cap DPR at 1.5 (GPU/battery); desktop up to 2
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 1.5 : 2));
  renderer.setSize(W(), H(), false);
  // LinearToneMapping + exposure 1.0: preserves hue saturation, prevents white clips
  renderer.toneMapping = THREE.LinearToneMapping;
  renderer.toneMappingExposure = 1.3;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, W() / H(), 0.1, 100);
  camera.position.set(0, 0, 19.5);

  const preview = STYLE === "original" ? null : STYLES[STYLE]();

  scene.environment = preview ? buildStudioEnv(renderer, preview.env) : buildEnv(renderer);

  const pivot = new THREE.Group();
  const group = new THREE.Group();
  const extrude = { depth: 1.4, bevelEnabled: true, bevelThickness: 0.50, bevelSize: 0.46, bevelSegments: 5, steps: 1, curveSegments: 8 };
  if (preview) { extrude.bevelSegments = 8; extrude.curveSegments = 16; Object.assign(extrude, preview.extrude || {}); }

  const glassMat = preview ? preview.arrows : shimmerMaterial({ envMapIntensity: 12.0, iridescenceIOR: 1.38 });
  const ringMat  = preview ? preview.ring   : shimmerMaterial({ envMapIntensity: 12.0, iridescenceIOR: 1.38 });
  if (preview) { renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = preview.exposure; }

  // ExtrudeGeometry is non-indexed (flat facets + hard creases). Weld coincident
  // vertices and recompute normals so the surface shades as one continuous curve.
  function weldSmooth(geo) {
    const pos = geo.getAttribute("position"), map = new Map(), out = [], idx = [];
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const k = Math.round(x * 1e4) + "," + Math.round(y * 1e4) + "," + Math.round(z * 1e4);
      let j = map.get(k);
      if (j === undefined) { j = out.length / 3; map.set(k, j); out.push(x, y, z); }
      idx.push(j);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    geo.dispose();
    return g;
  }

  buildShapes().forEach(sh => {
    let geo = new THREE.ExtrudeGeometry(sh, extrude);
    if (preview && preview.smooth) geo = weldSmooth(geo);
    group.add(new THREE.Mesh(geo, glassMat));
  });
  group.add(new THREE.Mesh(new THREE.TorusGeometry(5.11, 0.42, 36, 220), ringMat));

  const box = new THREE.Box3().setFromObject(group);
  group.position.sub(box.getCenter(new THREE.Vector3()));
  group.scale.setScalar(0.92);
  pivot.add(group);
  scene.add(pivot);
  if (preview && preview.backdrop) scene.add(buildBackdrop(preview.backdrop));

  if (preview) {
    for (const [color, intensity, pos] of preview.lights) {
      const pl = new THREE.PointLight(color, intensity * 8, 60, 1.2);
      pl.position.set(...pos);
      scene.add(pl);
    }
  } else {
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
  }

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
    renderer.render(scene, camera); // setSize clears the buffer — redraw (reduced motion has no loop)
  }).observe(wrap);

  pivot.rotation.y = 0.55;
  pivot.rotation.x = 0.20;

  renderer.render(scene, camera);
  canvas.style.setProperty("opacity", "1", "important");

  if (reduceMotion) return;

  // Time-based (same speed at 60/120 Hz); loop stops while off-screen or tab hidden.
  let t = 0, last = 0, raf = 0, onScreen = true;
  function tick(now) {
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
    last = now;
    t += dt;
    const tiltX = px * 0.38, tiltY = py * 0.22;
    pivot.rotation.y = Math.sin(t * 0.45) * 0.42 + tiltX;
    pivot.rotation.x = Math.sin(t * 0.38) * 0.10 + tiltY;
    pivot.position.y = Math.sin(t * 0.80) * 0.16;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  }
  function run() {
    const want = onScreen && !document.hidden;
    if (want && !raf) { last = 0; raf = requestAnimationFrame(tick); }
    if (!want && raf) { cancelAnimationFrame(raf); raf = 0; }
  }
  new IntersectionObserver((en) => { onScreen = en[0].isIntersecting; run(); }).observe(wrap);
  document.addEventListener("visibilitychange", run);
  run();
})().catch(err => {
  // WebGL unavailable (blocklisted GPU, VDI, lockdown): show the static render instead of an empty hero
  window.__bfError = err.message;
  const fb = document.querySelector("#hero-mark .hero-mark-fallback");
  if (fb) fb.hidden = false;
});
