/* =========================================================
   Bhavya & Revanth · Subhalekha
   Realistic Painterly 3D Game World of Rosa Villa (Three.js r159)
   ========================================================= */
(() => {
  'use strict';

  const TOTAL_STOPS = 11; // 0..10 (Welcome through Goodnight/Subhamasthu)
  const MAP_STOP = 9;
  const RSVP_STOP = -1;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth <= 768 || /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

  /* =========================================================
     1. OPENING INTRO: KANJEEVARAM SILK MANDALAS & HANGING GARLANDS
     ========================================================= */
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const sEl = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (parent) parent.appendChild(n);
    return n;
  };

  // Populate the 3 ornate golden Telugu lotus mandalas
  document.querySelectorAll('[data-intro-mandala]').forEach((svg) => {
    const g = sEl('g', { fill: 'none', stroke: '#e5bc68', 'stroke-width': '1.35' }, svg);
    [16, 30, 56, 78, 94].forEach((r, idx) => {
      sEl('circle', { r, 'stroke-dasharray': idx === 3 ? '2 4' : 'none', opacity: idx === 4 ? 0.55 : 0.85 }, g);
    });
    const N = 16;
    for (let i = 0; i < N; i++) {
      const a = (i * 360) / N;
      // Inner petals
      sEl('path', {
        d: 'M 0 -18 C 8 -32 8 -46 0 -56 C -8 -46 -8 -32 0 -18 Z',
        transform: `rotate(${a})`, opacity: 0.9
      }, g);
      // Outer pointed lotus petals
      sEl('path', {
        d: 'M 0 -58 C 12 -74 12 -90 0 -106 C -12 -90 -12 -74 0 -58 Z',
        transform: `rotate(${a + 11.25})`, opacity: 0.82
      }, g);
      // Tiny gold pearl dots
      sEl('circle', { cx: 0, cy: -84, r: 2.3, fill: '#f3d286', stroke: 'none', transform: `rotate(${a})` }, g);
    }
    sEl('circle', { r: 6.5, fill: '#e5bc68', stroke: 'none' }, g);
  });

  // Populate floating golden Akshinthalu shimmer dust in the Kanjeevaram intro
  const sparkleHost = document.getElementById('introSparkle');
  if (sparkleHost && !reduced) {
    for (let i = 0; i < 28; i++) {
      const dot = document.createElement('span');
      dot.className = 'sp-dot';
      dot.style.setProperty('--x', `${(4 + Math.random() * 92).toFixed(1)}%`);
      dot.style.setProperty('--y', `${(8 + Math.random() * 84).toFixed(1)}%`);
      dot.style.setProperty('--sz', `${(3 + Math.random() * 4.5).toFixed(1)}px`);
      dot.style.setProperty('--dur', `${(4.5 + Math.random() * 4.5).toFixed(2)}s`);
      dot.style.setProperty('--dl', `${(Math.random() * 4.5).toFixed(2)}s`);
      sparkleHost.appendChild(dot);
    }
  }

  // Populate the symmetrical V-arch hanging golden bead strands with temple bells, lotus buds & mango leaves
  const hangHost = document.getElementById('introHang');
  if (hangHost) {
    const W = 820, H = 270;
    const svg = sEl('svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'xMidYMin meet' }, hangHost);
    // Festooned golden torana cord arching across the top
    sEl('path', {
      d: `M 20 8 Q ${W * 0.25} 44 ${W * 0.5} 18 Q ${W * 0.75} 44 ${W - 20} 8`,
      fill: 'none', stroke: '#f0c862', 'stroke-width': '2.4', opacity: '0.82'
    }, svg);

    const strands = 11;
    for (let i = 0; i < strands; i++) {
      const frac = i / (strands - 1); // 0..1
      const x = 36 + frac * (W - 72);
      const distFromMid = Math.abs(frac - 0.5) * 2; // 0 at center, 1 at edges
      // Graceful temple-arch curve: shorter in center to frame the Purna Kalasham, longer at the edges!
      const len = 76 + distFromMid * 112;
      const delay = (1.85 + Math.abs(i - 5) * 0.1).toFixed(2);

      const gWrap = sEl('g', { class: 'hang-strand', style: `--dl:${delay}s` }, svg);
      const gSway = sEl('g', { class: 'hang-sway', style: `--sw:${(3.3 + (i % 3) * 0.45).toFixed(2)}s;--dl:${delay}s` }, gWrap);

      // Delicate golden bead chain with jasmine pearls
      sEl('line', { x1: x, y1: 0, x2: x, y2: len - 22, stroke: '#f4d27a', 'stroke-width': '1.7', 'stroke-dasharray': '2 5', 'stroke-linecap': 'round' }, gSway);
      // Mango leaf pair along the strand
      const leafY = len - 48;
      const dir = i < 5 ? 1 : -1;
      sEl('path', {
        d: `M ${x} ${leafY} Q ${x + dir * 16} ${leafY - 8} ${x + dir * 24} ${leafY + 4} Q ${x + dir * 10} ${leafY + 8} ${x} ${leafY} Z`,
        fill: '#5c9c38', stroke: '#2f5a1a', 'stroke-width': '0.8'
      }, gSway);

      if (i % 2 === 1) {
        // Traditional Brass Temple Bell (Ganta) at alternate strands
        sEl('circle', { cx: x, cy: len - 28, r: 4, fill: '#ff9d1c' }, gSway);
        sEl('path', {
          d: `M ${x} ${len - 24} C ${x + 9} ${len - 22} ${x + 11} ${len - 8} ${x + 14} ${len - 2} L ${x - 14} ${len - 2} C ${x - 11} ${len - 8} ${x - 9} ${len - 22} ${x} ${len - 24} Z`,
          fill: '#e6b84c', stroke: '#fff2c2', 'stroke-width': '0.9'
        }, gSway);
        sEl('circle', { cx: x, cy: len + 2, r: 3.2, fill: '#fce192' }, gSway);
      } else {
        // Marigold bead + Pink Lotus Bud at the tip
        sEl('circle', { cx: x, cy: len - 24, r: 4.8, fill: '#f5b82e', stroke: '#fff3c4', 'stroke-width': '0.6' }, gSway);
        sEl('path', {
          d: `M ${x} ${len - 19} C ${x + 9} ${len - 10} ${x + 8} ${len + 2} ${x} ${len + 9} C ${x - 8} ${len + 2} ${x - 9} ${len - 10} ${x} ${len - 19} Z`,
          fill: '#eb7694', stroke: '#ffd9e3', 'stroke-width': '0.75'
        }, gSway);
      }
    }
  }

  /* =========================================================
     2. THREE.JS RENDERER, SCENE, LIGHTING & DYNAMIC SKY
     ========================================================= */
  const canvas = document.getElementById('gl');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const fog = new THREE.FogExp2(0xd8e8f2, 0.0038);
  scene.fog = fog;

  // Procedural Sky & Warm-Gold Environment Reflection Map so 3D brass, gold, marble & water reflect real light!
  (() => {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const ec = document.createElement('canvas');
    ec.width = 256; ec.height = 128;
    const eg = ec.getContext('2d');
    const gr = eg.createLinearGradient(0, 0, 0, 128);
    gr.addColorStop(0.0, '#3a6ea5');
    gr.addColorStop(0.38, '#e8d9b8');
    gr.addColorStop(0.52, '#ffcf78');
    gr.addColorStop(0.68, '#7a5230');
    gr.addColorStop(1.0, '#2a3820');
    eg.fillStyle = gr;
    eg.fillRect(0, 0, 256, 128);
    // Warm sunlit & firelight specular hotspots for rich metallic glints
    const sg = eg.createRadialGradient(84, 46, 2, 84, 46, 36);
    sg.addColorStop(0, 'rgba(255,250,220,0.95)');
    sg.addColorStop(1, 'rgba(255,220,140,0)');
    eg.fillStyle = sg;
    eg.fillRect(0, 0, 256, 128);
    const envTex = new THREE.CanvasTexture(ec);
    envTex.mapping = THREE.EquirectangularReflectionMapping;
    envTex.colorSpace = THREE.SRGBColorSpace;
    scene.environment = pmrem.fromEquirectangular(envTex).texture;
    envTex.dispose();
    pmrem.dispose();
  })();

  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.5, 1400);
  const updateCameraFov = () => {
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    camera.aspect = aspect;
    // Widen vertical FOV on portrait mobile screens so Rosa Villa, Pavilion, Mandapam & Map fit cleanly!
    camera.fov = aspect < 0.9 ? Math.min(72, 45 / Math.pow(aspect, 0.42)) : 45;
    camera.updateProjectionMatrix();
  };
  updateCameraFov();

  const hemiLight = new THREE.HemisphereLight(0xfff6e5, 0x4f783a, 1.12);
  scene.add(hemiLight);
  const sunLight = new THREE.DirectionalLight(0xfff0cc, 1.25);
  sunLight.position.set(55, 85, 45);
  sunLight.castShadow = true;
  const shadowRes = isMobile ? 512 : 1024;
  sunLight.shadow.mapSize.set(shadowRes, shadowRes);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 520;
  sunLight.shadow.camera.left = -160;
  sunLight.shadow.camera.right = 160;
  sunLight.shadow.camera.top = 240;
  sunLight.shadow.camera.bottom = -240;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight);

  // Real dynamic 3D warm firelight & chandelier PointLights illuminating the estate at dusk & night!
  const warmLights = [];
  const addWarmPointLight = (x, y, z, color = 0xffa838, maxIntensity = 3.2, distance = 42) => {
    const pl = new THREE.PointLight(color, 0.25, distance, 1.6);
    pl.position.set(x, y, z);
    pl.userData.maxIntensity = maxIntensity;
    scene.add(pl);
    warmLights.push(pl);
    return pl;
  };
  addWarmPointLight(-14, 7.5,   3, 0xffbe66, 2.2, 36); // Rosa Villa porch
  addWarmPointLight(-14, 7.0,-272, 0xffaa44, 2.4, 38); // Mehendi sunset glow
  addWarmPointLight( 15, 7.0,-332, 0xffb250, 3.0, 44); // Cocktail Pavilion warm lights
  addWarmPointLight(  0, 9.5,-364, 0xffb84d, 4.4, 58); // Kalyana Mandapam central chandelier
  addWarmPointLight(  0, 2.8,-356, 0xff8828, 3.2, 34); // Sacred Homa Kundam firelight on crimson carpet & dais!

  /* --- Procedural Painterly Sky Dome --- */
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTop:    { value: new THREE.Color('#5da2db') },
      uMid:    { value: new THREE.Color('#cfe6f3') },
      uHoriz:  { value: new THREE.Color('#fff0cf') },
      uSunDir: { value: new THREE.Vector3(0.32, 0.34, -0.88).normalize() },
      uSunCol: { value: new THREE.Color('#fff6cc') },
      uNight:  { value: 0.0 },
      uTime:   { value: 0.0 }
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uTop, uMid, uHoriz, uSunDir, uSunCol;
      uniform float uNight, uTime;
      varying vec3 vDir;

      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p){
        vec2 i = floor(p), f = fract(p);
        f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1.,0.)), f.x),
                   mix(hash(i+vec2(0.,1.)), hash(i+vec2(1.,1.)), f.x), f.y);
      }
      float fbm(vec2 p){
        float v = 0.0, a = 0.5;
        for(int i=0;i<4;i++){ v += a*noise(p); p *= 2.04; a *= 0.5; }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y * 1.15, 0.0, 1.0);
        vec3 col = mix(uHoriz, uMid, smoothstep(0.0, 0.34, h));
        col = mix(col, uTop, smoothstep(0.3, 0.86, h));

        if (d.y > 0.02) {
          vec2 uv = d.xz / (d.y + 0.28) * 1.15 + vec2(uTime * 0.007, 0.0);
          float c = smoothstep(0.46, 0.78, fbm(uv));
          vec3 cloudCol = mix(uHoriz * 1.08, vec3(0.24, 0.22, 0.42), uNight * 0.85);
          col = mix(col, cloudCol, c * 0.52 * smoothstep(0.02, 0.22, d.y));
        }

        float sunAmt = max(dot(d, normalize(uSunDir)), 0.0);
        col += uSunCol * pow(sunAmt, 12.0) * 0.45 * (1.0 - uNight * 0.75);
        col += uSunCol * smoothstep(0.996, 0.999, sunAmt) * (1.0 - uNight);

        if (uNight > 0.05 && d.y > 0.04) {
          vec3 moonDir = normalize(vec3(0.16, 0.40, -0.90));
          float m1 = smoothstep(0.9980, 0.9987, dot(d, moonDir));
          float m2 = smoothstep(0.9981, 0.9988, dot(d, normalize(moonDir + vec3(0.017, 0.011, 0.0))));
          float crescent = clamp(m1 - m2, 0.0, 1.0);
          col += vec3(1.0, 0.95, 0.78) * crescent * uNight * 1.5;
          col += vec3(0.92, 0.86, 0.66) * pow(max(dot(d, moonDir), 0.0), 36.0) * 0.38 * uNight;

          vec2 sUv = floor(d.xz / (d.y + 0.36) * 98.0);
          float st = hash(sUv);
          if (st > 0.985) {
            float tw = 0.55 + 0.45 * sin(uTime * 2.6 + st * 95.0);
            col += vec3(1.0, 0.96, 0.86) * tw * uNight * smoothstep(0.06, 0.28, d.y);
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(860, 32, 24), skyMat));

  /* =========================================================
     3. TEXTURES & REALISTIC SPRITE LOADER
     ========================================================= */
  const texLoader = new THREE.TextureLoader();
  const loadSprite = (url) => {
    const t = texLoader.load(url + '?v=2');
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };

  const sprVilla        = loadSprite('assets/sprites/opt/villa.webp');
  const sprHaldi        = loadSprite('assets/sprites/opt/haldi_scene.webp');
  const sprPelliKoduku  = loadSprite('assets/sprites/opt/pelli_koduku.webp');
  const sprPelliKuthuru = loadSprite('assets/sprites/opt/pelli_kuthuru.webp');
  const sprMehendi      = loadSprite('assets/sprites/opt/mehendi_scene.webp');
  const sprPavilion     = loadSprite('assets/sprites/opt/pavilion.webp');
  const sprMandap       = loadSprite('assets/sprites/opt/mandap.webp');
  const sprWedCouple    = loadSprite('assets/sprites/opt/wedding_couple.webp');
  const sprGuestsLeft   = loadSprite('assets/sprites/opt/wedding_guests_left.webp');
  const sprGuestsRight  = loadSprite('assets/sprites/opt/wedding_guests_right.webp');
  const sprTree         = loadSprite('assets/sprites/opt/tree.webp');
  const sprPeacock      = loadSprite('assets/sprites/opt/peacock.webp');

  const makeTex = (w, h, drawFn, rx = 1, ry = 1) => {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    drawFn(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    if (rx > 1 || ry > 1) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); }
    return t;
  };

  const glowTex = makeTex(64, 64, (g) => {
    const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    gr.addColorStop(0, '#fffce6');
    gr.addColorStop(0.35, 'rgba(255,190,65,0.85)');
    gr.addColorStop(1, 'rgba(255,140,30,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
  });

  const shadowTex = makeTex(128, 128, (g) => {
    const gr = g.createRadialGradient(64, 64, 6, 64, 64, 60);
    gr.addColorStop(0, 'rgba(20,28,12,0.48)');
    gr.addColorStop(0.6, 'rgba(20,28,12,0.2)');
    gr.addColorStop(1, 'rgba(20,28,12,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
  });
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });

  const gravelTex = makeTex(256, 256, (g, w, h) => {
    g.fillStyle = '#d9bf94';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2400; i++) {
      g.fillStyle = i % 3 === 0 ? '#c4a476' : (i % 3 === 1 ? '#ebd8b4' : '#b29164');
      g.fillRect(Math.random() * w, Math.random() * h, 3, 3);
    }
  }, 3, 3);

  const roofTex = makeTex(256, 256, (g, w, h) => {
    g.fillStyle = '#7c5338';
    g.fillRect(0, 0, w, h);
    const cols = ['#8d5e3e', '#744b31', '#9a6946', '#6b442c'];
    for (let y = 0; y < h; y += 14) {
      for (let x = 0; x < w; x += 24) {
        g.fillStyle = cols[Math.floor(Math.random() * cols.length)];
        g.fillRect(x + ((y / 14) % 2) * 12, y, 22, 12);
      }
    }
  }, 4, 3);

  const kolamTex = makeTex(512, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.translate(w / 2, h / 2);
    // Outer scalloped kumkum & turmeric ring
    for (let i = 0; i < 16; i++) {
      g.save(); g.rotate((i * Math.PI * 2) / 16);
      g.fillStyle = i % 2 === 0 ? 'rgba(245,154,28,0.9)' : 'rgba(182,22,54,0.88)';
      g.beginPath(); g.moveTo(0, -64); g.quadraticCurveTo(36, -148, 0, -228); g.quadraticCurveTo(-36, -148, 0, -64); g.fill();
      g.strokeStyle = '#fff9eb'; g.lineWidth = 3.5; g.stroke();
      // White rice-flour muggu chukkalu (auspicious dots) between petals
      g.fillStyle = '#fffaf0';
      g.beginPath(); g.arc(26, -196, 5.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ffd21a';
      g.beginPath(); g.arc(0, -172, 6, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    // Inner 8-petal golden lotus
    for (let i = 0; i < 8; i++) {
      g.save(); g.rotate((i * Math.PI * 2) / 8 + Math.PI / 8);
      g.fillStyle = 'rgba(255,210,36,0.92)';
      g.beginPath(); g.moveTo(0, -32); g.quadraticCurveTo(26, -78, 0, -118); g.quadraticCurveTo(-26, -78, 0, -32); g.fill();
      g.strokeStyle = '#9e1432'; g.lineWidth = 2.5; g.stroke();
      g.restore();
    }
    g.strokeStyle = '#fffaf0'; g.lineWidth = 5;
    [52, 122, 184, 236].forEach((r) => { g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke(); });
    g.fillStyle = '#f2b705'; g.beginPath(); g.arc(0, 0, 36, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#a5122e'; g.beginPath(); g.arc(0, 0, 18, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff9eb'; g.beginPath(); g.arc(0, 0, 7, 0, Math.PI * 2); g.fill();
  });

  // Procedural Painterly Traditional Telugu Wedding Banana Plantain Tree (Arati Chettu)
  const bananaTex = makeTex(256, 384, (g) => {
    g.clearRect(0, 0, 256, 384);
    // Lush green pseudostem trunk
    const tg = g.createLinearGradient(112, 0, 144, 0);
    tg.addColorStop(0, '#3a6b24'); tg.addColorStop(0.45, '#78b842'); tg.addColorStop(1, '#2d571b');
    g.fillStyle = tg;
    g.fillRect(114, 150, 28, 224);
    // Brass pot / turmeric cloth wrap at base
    g.fillStyle = '#c99228';
    g.beginPath(); g.moveTo(98, 344); g.lineTo(158, 344); g.lineTo(148, 378); g.lineTo(108, 378); g.closePath(); g.fill();
    g.strokeStyle = '#ffe599'; g.lineWidth = 3; g.stroke();
    // Broad arching emerald banana fronds
    const fronds = [
      [-1.05, 130, '#2e6b22'], [1.05, 130, '#2e6b22'],
      [-0.72, 142, '#438c2f'], [0.72, 142, '#438c2f'],
      [-0.36, 136, '#5ca83d'], [0.36, 136, '#5ca83d'],
      [0.0, 118, '#6ec049']
    ];
    fronds.forEach(([ang, len, col]) => {
      g.save();
      g.translate(128, 165);
      g.rotate(ang);
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(0, 0);
      g.bezierCurveTo(-28, -len * 0.35, -24, -len * 0.85, 0, -len);
      g.bezierCurveTo(24, -len * 0.85, 28, -len * 0.35, 0, 0);
      g.fill();
      g.strokeStyle = '#a8e06c'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -len * 0.92); g.stroke();
      g.restore();
    });
    // Auspicious hanging plantain flower (Arati Puvvu) & yellow fruit bunch
    g.fillStyle = '#f2c12e';
    for (let i = 0; i < 6; i++) {
      g.beginPath(); g.ellipse(144 + (i % 2) * 8, 178 + i * 7, 10, 4.5, 0.3, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = '#7d152c';
    g.beginPath(); g.ellipse(150, 232, 8, 16, 0.12, 0, Math.PI * 2); g.fill();
  });

  // Track all daytime-tinted cutout materials so they shift smoothly into golden hour, sunset & night!
  const tintedMats = [];
  const makeCutoutMat = (map, tintHex = 0xffffff, alphaTest = 0.08, selfLit = false) => {
    const m = selfLit
      ? new THREE.MeshBasicMaterial({ map, color: tintHex, transparent: true, alphaTest, side: THREE.DoubleSide })
      : new THREE.MeshBasicMaterial({ map, color: tintHex, transparent: true, alphaTest, side: THREE.DoubleSide });
    m.userData.baseColor = new THREE.Color(tintHex);
    m.userData.selfLit = selfLit;
    tintedMats.push(m);
    return m;
  };

  /* =========================================================
     4. 3D ROLLING ESTATE TERRAIN + LONG WINDING GRAVEL DRIVEWAY
     ========================================================= */
  const roadX = (z) => Math.sin(z * 0.017) * 9.5 + Math.cos(z * 0.0085) * 3.5;
  const terrainY = (x, z) => {
    const d = Math.max(0, Math.abs(x) - 42);
    const wave = Math.sin(z * 0.022) * Math.cos(x * 0.028) * Math.min(d, 70) * 0.09;
    const slope = Math.min(11, Math.pow(d * 0.011, 1.55) * 4.2);
    return wave + slope;
  };

  // Plane covers x: -170..+170 (w=340), z: -460..+120 (h=580, centered at z=-170)
  const groundTex = makeTex(isMobile ? 512 : 1024, isMobile ? 1024 : 2048, (g, w, h) => {
    // Rich natural sunlit Texas meadow base
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#4f7a34');
    bg.addColorStop(0.35, '#62903e');
    bg.addColorStop(0.7, '#588538');
    bg.addColorStop(1, '#4a7330');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Organic dappled sunlight & shaded grass patches (fast on mobile, rich on desktop!)
    const brushN = isMobile ? 2200 : 7500;
    for (let i = 0; i < brushN; i++) {
      const x = Math.random() * w, y = Math.random() * h;
      const rx = 3 + Math.random() * 14, ry = 1.5 + Math.random() * 5;
      g.fillStyle = i % 4 === 0 ? 'rgba(132,174,76,0.22)'
        : i % 4 === 1 ? 'rgba(42,76,26,0.20)'
        : i % 4 === 2 ? 'rgba(168,194,86,0.14)'
        : 'rgba(68,108,42,0.22)';
      g.beginPath();
      g.ellipse(x, y, rx, ry, Math.random() * Math.PI, 0, Math.PI * 2);
      g.fill();
    }

    // Natural pebble-edged winding gravel driveway
    const toU = (x) => ((x + 240) / 480) * w;
    const traceRoad = () => {
      g.beginPath();
      for (let i = 0; i <= 260; i++) {
        const z = -372 + (i / 260) * 462;
        const px = toU(roadX(z));
        const py = ((z - (-460)) / 580) * h;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
    };
    g.lineCap = 'round'; g.lineJoin = 'round';
    // Soft grassy-earth verge blending driveway naturally into meadow
    traceRoad(); g.strokeStyle = 'rgba(138,136,88,0.55)'; g.lineWidth = 48; g.stroke();
    traceRoad(); g.strokeStyle = 'rgba(208,184,142,0.92)'; g.lineWidth = 34; g.stroke();
    traceRoad(); g.strokeStyle = 'rgba(232,214,178,0.88)'; g.lineWidth = 22; g.stroke();

    // Fine pebble grain along the driveway
    for (let i = 0; i < 3200; i++) {
      const z = -372 + Math.random() * 462;
      const px = toU(roadX(z)) + (Math.random() - 0.5) * 32;
      const py = ((z - (-460)) / 580) * h;
      g.fillStyle = i % 2 ? 'rgba(155,130,92,0.38)' : 'rgba(255,246,225,0.42)';
      g.fillRect(px, py, 2, 2);
    }

    // Delicate scattered rose & marigold petals along the path (subtle, natural — no big red blocks!)
    for (let i = 0; i < 420; i++) {
      const z = -370 + Math.random() * 440;
      const px = toU(roadX(z)) + (Math.random() - 0.5) * 14;
      const py = ((z - (-460)) / 580) * h;
      g.fillStyle = i % 3 === 0 ? 'rgba(195,38,68,0.55)' : (i % 3 === 1 ? 'rgba(245,166,35,0.6)' : 'rgba(255,220,90,0.55)');
      g.beginPath();
      g.arc(px, py, 1.2 + Math.random() * 1.4, 0, Math.PI * 2);
      g.fill();
    }
  });

  const groundGeo = new THREE.PlaneGeometry(540, 660, 84, 108);
  groundGeo.rotateX(-Math.PI / 2);
  const gPos = groundGeo.attributes.position;
  for (let i = 0; i < gPos.count; i++) {
    gPos.setY(i, terrainY(gPos.getX(i), gPos.getZ(i) - 170));
  }
  groundGeo.computeVertexNormals();

  // Procedural micro-relief bump map for realistic ground & stone light response
  const bumpTex = makeTex(256, 256, (g, w, h) => {
    g.fillStyle = '#808080';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4500; i++) {
      const v = 90 + Math.floor(Math.random() * 80);
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 3, 2 + Math.random() * 3);
    }
  }, 16, 20);

  // Woven Royal Kanjeevaram Crimson Velvet & Gold Zari Brocade Carpet Texture
  const carpetTex = makeTex(256, 512, (g, w, h) => {
    g.fillStyle = '#7e0f25';
    g.fillRect(0, 0, w, h);
    // Gold zari side borders
    g.fillStyle = '#d9a434';
    g.fillRect(8, 0, 14, h);
    g.fillRect(w - 22, 0, 14, h);
    g.fillStyle = '#ffe599';
    g.fillRect(13, 0, 4, h);
    g.fillRect(w - 17, 0, 4, h);
    // Subtle diamond brocade weave down the center
    g.strokeStyle = 'rgba(243,207,114,0.22)';
    g.lineWidth = 2;
    for (let y = 0; y < h; y += 32) {
      g.beginPath();
      g.moveTo(w / 2, y); g.lineTo(w - 34, y + 16); g.lineTo(w / 2, y + 32); g.lineTo(34, y + 16); g.closePath();
      g.stroke();
    }
  }, 1, 4);

  const groundMat = new THREE.MeshStandardMaterial({
    map: groundTex,
    bumpMap: bumpTex,
    bumpScale: 0.35,
    roughness: 0.92,
    metalness: 0.02
  });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.position.set(0, 0, -170);
  ground.receiveShadow = true;
  scene.add(ground);

  const addGroundShadow = (x, z, sx, sz) => {
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), shadowMat);
    sh.rotation.x = -Math.PI / 2;
    sh.position.set(x, terrainY(x, z) + 0.04, z);
    scene.add(sh);
    return sh;
  };

  /* =========================================================
     5. REALISTIC 3D VENUE LANDMARKS (PBR MATERIALS + SHADOWS + DEPTH!)
     ========================================================= */
  const matWood  = new THREE.MeshStandardMaterial({ color: 0x6e3d1e, roughness: 0.58, metalness: 0.08, bumpMap: bumpTex, bumpScale: 0.08 });
  const matGold  = new THREE.MeshStandardMaterial({ color: 0xeec052, roughness: 0.24, metalness: 0.82 });
  const matCream = new THREE.MeshStandardMaterial({ color: 0xf5e8cd, roughness: 0.78, metalness: 0.04, bumpMap: bumpTex, bumpScale: 0.06 });
  const matTurf  = new THREE.MeshStandardMaterial({ color: 0x358f3b, roughness: 0.92, metalness: 0.02 });
  const matGravelPBR = new THREE.MeshStandardMaterial({ map: gravelTex, bumpMap: bumpTex, bumpScale: 0.14, roughness: 0.88, metalness: 0.03 });
  const matCarpetPBR = new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.72, metalness: 0.14 });
  const matMariO = new THREE.MeshLambertMaterial({ color: 0xff8c0a });
  const matMariY = new THREE.MeshLambertMaterial({ color: 0xffd21a });
  const matJas   = new THREE.MeshLambertMaterial({ color: 0xfffdf2 });
  const sphereGeo = new THREE.SphereGeometry(0.24, 7, 6);

  const diyaGlows = [];
  const nightWindowGlows = [];

  // Pooled shared SpriteMaterials & Diya geometry (cuts 120+ GPU material instances down to 2!)
  const diyaGlowMat = new THREE.SpriteMaterial({
    map: glowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.5
  });
  const windowGlowMat = new THREE.SpriteMaterial({
    map: glowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.0
  });
  const diyaBowlGeo = new THREE.CylinderGeometry(0.36, 0.2, 0.22, 8);
  const diyaBowlMat = new THREE.MeshLambertMaterial({ color: 0xb85224 });

  const addGlowSprite = (parent, x, y, z, scale, list = diyaGlows, opacity = 0.5) => {
    const mat = list === nightWindowGlows ? windowGlowMat : diyaGlowMat;
    const sp = new THREE.Sprite(mat);
    sp.position.set(x, y, z);
    sp.scale.set(scale, scale, 1);
    sp.userData.baseScale = scale;
    parent.add(sp);
    list.push(sp);
    return sp;
  };

  const makeDiya = (x, y, z, scale = 1) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const bowl = new THREE.Mesh(diyaBowlGeo, diyaBowlMat);
    bowl.scale.setScalar(scale);
    bowl.position.y = 0.11 * scale;
    g.add(bowl);
    addGlowSprite(g, 0, 0.62 * scale, 0, 2.2 * scale);
    scene.add(g);
  };

  const addGarlandSwag = (parent, p0, p1, sag = 1.0, steps = 14, lit = false) => {
    const mO = lit ? new THREE.MeshBasicMaterial({ color: 0xffa624 }) : matMariO;
    const mY = lit ? new THREE.MeshBasicMaterial({ color: 0xffe054 }) : matMariY;
    const mJ = lit ? new THREE.MeshBasicMaterial({ color: 0xfff8dc }) : matJas;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const m = new THREE.Mesh(sphereGeo, i % 3 === 0 ? mO : (i % 3 === 1 ? mY : mJ));
      m.position.set(
        p0.x + (p1.x - p0.x) * t,
        p0.y + (p1.y - p0.y) * t - Math.sin(t * Math.PI) * sag,
        p0.z + (p1.z - p0.z) * t
      );
      parent.add(m);
    }
  };

  // --- NATURAL PAINTERLY BOTANICAL SPRITES (lush flower bushes, marigold shrubs, rose gardens, grass tufts!) ---
  const makeBushTex = (flowerCols) => makeTex(256, 192, (g) => {
    g.clearRect(0, 0, 256, 192);
    // Layered organic painterly foliage blades & leaves
    const greens = ['#265722', '#35742c', '#4b8f38', '#68ab46', '#1f491c'];
    for (let i = 0; i < 120; i++) {
      const ang = Math.PI + (Math.random() * Math.PI);
      const rad = 20 + Math.random() * 88;
      const cx = 128 + Math.cos(ang) * rad * 1.1;
      const cy = 178 + Math.sin(ang) * rad * 0.85;
      g.fillStyle = greens[i % greens.length];
      g.beginPath();
      g.ellipse(cx, cy, 10 + Math.random() * 14, 5 + Math.random() * 8, Math.random() * Math.PI, 0, Math.PI * 2);
      g.fill();
    }
    // Blooming flowers nestled naturally inside the foliage
    for (let i = 0; i < 42; i++) {
      const ang = Math.PI + (Math.random() * Math.PI);
      const rad = 18 + Math.random() * 84;
      const cx = 128 + Math.cos(ang) * rad * 1.05;
      const cy = 172 + Math.sin(ang) * rad * 0.8;
      g.fillStyle = flowerCols[i % flowerCols.length];
      g.beginPath();
      g.arc(cx, cy, 4 + Math.random() * 4.5, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#fff5cc';
      g.beginPath();
      g.arc(cx - 1, cy - 1, 1.5, 0, Math.PI * 2);
      g.fill();
    }
  });

  const bushRoseMat     = makeCutoutMat(makeBushTex(['#d62839', '#f26a8d', '#ffccd5', '#ffb703']), 0xffffff, 0.12);
  const bushMarigoldMat = makeCutoutMat(makeBushTex(['#ff9f1c', '#ffd21a', '#ff7a00', '#fff099']), 0xffffff, 0.12);
  const bushWildMat     = makeCutoutMat(makeBushTex(['#ffd21a', '#fff5d6', '#f79d65', '#a3c958']), 0xffffff, 0.12);
  const bananaMat       = makeCutoutMat(bananaTex, 0xffffff, 0.08);
  const matCrimson      = new THREE.MeshStandardMaterial({ color: 0x8a1028, roughness: 0.68, metalness: 0.12 });
  const matSandstone    = new THREE.MeshStandardMaterial({ color: 0xdcb480, roughness: 0.76, metalness: 0.04, bumpMap: bumpTex, bumpScale: 0.1 });

  const addBush = (x, z, w = 5.5, mat = bushWildMat, flip = false) => {
    const h = w * 0.72;
    const y = terrainY(x, z);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y + h * 0.44, z);
    if (flip) m.scale.x = -1;
    m.rotation.y = (x > 0 ? -0.18 : 0.18);
    scene.add(m);
    addGroundShadow(x, z, w * 0.75, w * 0.4);
  };

  // Traditional South Indian Wedding Banana Plantain Tree (Arati Chettu)
  const addBananaTree = (parent, x, y, z, h = 6.2, flip = false) => {
    const w = h * 0.68;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), bananaMat);
    m.position.set(x, y + h * 0.48, z);
    if (flip) m.scale.x = -1;
    parent.add(m);
    return m;
  };

  // Shared Sculpted LatheGeometries for Real 3D South Indian Temple Objects (fast & ultra-detailed!)
  const matWater = new THREE.MeshStandardMaterial({ color: 0x1e4c5a, roughness: 0.06, metalness: 0.35 });
  const matFlame = new THREE.MeshBasicMaterial({ color: 0xfff0a8 });

  const kalashLatheGeo = new THREE.LatheGeometry([
    new THREE.Vector2(0.0, 0.0), new THREE.Vector2(0.28, 0.0), new THREE.Vector2(0.24, 0.14),
    new THREE.Vector2(0.46, 0.42), new THREE.Vector2(0.48, 0.68), new THREE.Vector2(0.24, 0.94),
    new THREE.Vector2(0.32, 1.06), new THREE.Vector2(0.18, 1.18), new THREE.Vector2(0.16, 1.42),
    new THREE.Vector2(0.0, 1.82)
  ], 16);

  const lampLatheGeo = new THREE.LatheGeometry([
    new THREE.Vector2(0.0, 0.0), new THREE.Vector2(0.62, 0.0), new THREE.Vector2(0.56, 0.18),
    new THREE.Vector2(0.24, 0.42), new THREE.Vector2(0.15, 0.68), new THREE.Vector2(0.22, 1.25),
    new THREE.Vector2(0.12, 1.65), new THREE.Vector2(0.19, 2.35), new THREE.Vector2(0.11, 2.95),
    new THREE.Vector2(0.24, 3.22), new THREE.Vector2(0.62, 3.48), new THREE.Vector2(0.56, 3.62),
    new THREE.Vector2(0.16, 3.55), new THREE.Vector2(0.14, 3.85), new THREE.Vector2(0.0, 4.22)
  ], 16);

  const urliLatheGeo = new THREE.LatheGeometry([
    new THREE.Vector2(0.0, 0.0), new THREE.Vector2(0.55, 0.0), new THREE.Vector2(0.82, 0.14),
    new THREE.Vector2(1.02, 0.36), new THREE.Vector2(1.08, 0.46), new THREE.Vector2(0.95, 0.48),
    new THREE.Vector2(0.86, 0.36)
  ], 18);

  const flameGeo = new THREE.ConeGeometry(0.14, 0.42, 8);

  // Carved South Indian Temple Pillar with Stepped Lotus Plinth, Fluted Shaft & Sculpted Golden Kalasham Finial
  const addTemplePillar = (parent, x, z, height = 12.6, radius = 0.28) => {
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(radius * 4.8, 0.85, radius * 4.8), matSandstone);
    plinth.position.set(x, 0.42, z);
    plinth.castShadow = true; plinth.receiveShadow = true;
    parent.add(plinth);
    const plinthStep = new THREE.Mesh(new THREE.BoxGeometry(radius * 3.8, 0.42, radius * 3.8), matCream);
    plinthStep.position.set(x, 1.05, z);
    plinthStep.castShadow = true; plinthStep.receiveShadow = true;
    parent.add(plinthStep);
    const plinthTrim = new THREE.Mesh(new THREE.BoxGeometry(radius * 4.2, 0.16, radius * 4.2), matGold);
    plinthTrim.position.set(x, 1.28, z);
    parent.add(plinthTrim);

    // Sculpted 12-sided carved teak pillar shaft with lotus moldings
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.84, radius * 1.04, height - 0.8, 12), matWood);
    shaft.position.set(x, height * 0.5 + 0.8, z);
    shaft.castShadow = true; shaft.receiveShadow = true;
    parent.add(shaft);

    // Sculpted decorative gold temple rings & lotus moldings
    [0.24, 0.52, 0.78, 0.94].forEach((f, idx) => {
      const rBand = radius * (idx === 3 ? 1.28 : 1.14);
      const band = new THREE.Mesh(new THREE.TorusGeometry(rBand, radius * 0.18, 8, 16), matGold);
      band.rotation.x = Math.PI / 2;
      band.position.set(x, height * f + 0.6, z);
      parent.add(band);
    });

    // Flared South Indian corbel capital
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(radius * 2.1, radius * 1.05, 0.62, 12), matGold);
    cap.position.set(x, height + 0.68, z);
    cap.castShadow = true;
    parent.add(cap);
    const abacus = new THREE.Mesh(new THREE.BoxGeometry(radius * 4.4, 0.28, radius * 4.4), matSandstone);
    abacus.position.set(x, height + 1.12, z);
    parent.add(abacus);

    // Sculpted LatheGeometry Golden Kalasham Finial atop the pillar
    const kalash = new THREE.Mesh(kalashLatheGeo, matGold);
    kalash.scale.setScalar(radius * 3.1);
    kalash.position.set(x, height + 1.26, z);
    kalash.castShadow = true;
    parent.add(kalash);
  };

  // Sculpted 3D Standing Brass Kuthuvilakku (Authentic Multi-Tiered South Indian Oil Lamp + 3D Flame)
  const addKuthuvilakku = (parent, x, z, scale = 1.0) => {
    const lamp = new THREE.Mesh(lampLatheGeo, matGold);
    lamp.scale.setScalar(scale);
    lamp.position.set(x, 0, z);
    lamp.castShadow = true;
    parent.add(lamp);
    const fl = new THREE.Mesh(flameGeo, matFlame);
    fl.scale.setScalar(scale);
    fl.position.set(x, 3.85 * scale, z + 0.24 * scale);
    parent.add(fl);
    addGlowSprite(parent, x, 4.05 * scale, z, 2.8 * scale);
  };

  // Sculpted 3D Brass Urli Vessel with Reflective Water Surface & Floating Marigold/Lotus Blossoms
  const addUrliBowl = (parent, x, y, z, scale = 1.0) => {
    const vessel = new THREE.Mesh(urliLatheGeo, matGold);
    vessel.scale.setScalar(scale);
    vessel.position.set(x, y, z);
    vessel.castShadow = true; vessel.receiveShadow = true;
    parent.add(vessel);
    const water = new THREE.Mesh(new THREE.CircleGeometry(0.88 * scale, 16), matWater);
    water.rotation.x = -Math.PI / 2;
    water.position.set(x, y + 0.39 * scale, z);
    parent.add(water);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const fl = new THREE.Mesh(sphereGeo, i % 2 === 0 ? matMariO : matMariY);
      fl.scale.set(0.68 * scale, 0.38 * scale, 0.68 * scale);
      fl.position.set(x + Math.cos(ang) * 0.44 * scale, y + 0.44 * scale, z + Math.sin(ang) * 0.44 * scale);
      parent.add(fl);
    }
  };

  // --- LANDMARK 1: REALISTIC 3D ROSA VILLA (3D Mansion Volume + Pitched Roof + Entry Steps + Facade!) ---
  const matRoofPBR = new THREE.MeshStandardMaterial({ map: roofTex, bumpMap: bumpTex, bumpScale: 0.16, roughness: 0.82, metalness: 0.06 });
  const buildRosaVilla = () => {
    const g = new THREE.Group();

    // Real 3D architectural manor body tucked cleanly behind the painted facade (true 3D side walls & depth, zero double-roof!)
    const villaBody = new THREE.Mesh(new THREE.BoxGeometry(23.5, 9.6, 13.0), matCream);
    villaBody.position.set(0.4, 4.8, -7.4);
    villaBody.castShadow = true; villaBody.receiveShadow = true;
    g.add(villaBody);

    const villaRoof = new THREE.Mesh(new THREE.ConeGeometry(16.2, 3.6, 4), matRoofPBR);
    villaRoof.rotation.y = Math.PI / 4;
    villaRoof.scale.set(1.06, 1.0, 0.56);
    villaRoof.position.set(0.4, 11.2, -7.4);
    villaRoof.castShadow = true;
    g.add(villaRoof);

    // 3D Stone Entry Steps & Low Garden Wall framing the porch courtyard
    const porchStep1 = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.36, 2.8), matSandstone);
    porchStep1.position.set(0.4, 0.18, 1.4);
    porchStep1.receiveShadow = true;
    g.add(porchStep1);
    const porchStep2 = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.34, 1.8), matCream);
    porchStep2.position.set(0.4, 0.52, 0.8);
    porchStep2.receiveShadow = true;
    g.add(porchStep2);

    const facade = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 17.1),
      makeCutoutMat(sprVilla, 0xffffff, 0.04)
    );
    facade.position.set(0, 8.2, 0);
    g.add(facade);

    [[-6.9, 11.4], [-6.9, 5.1], [0.4, 11.2], [0.4, 4.6], [8.4, 11.4], [8.4, 5.1]].forEach(([wx, wy]) => {
      addGlowSprite(g, wx, wy, 0.4, 4.2, nightWindowGlows, 0.0);
    });

    const patio = new THREE.Mesh(new THREE.PlaneGeometry(26, 17), matGravelPBR);
    patio.rotation.x = -Math.PI / 2;
    patio.position.set(0, 0.06, 8.5);
    patio.receiveShadow = true;
    g.add(patio);

    const kolam = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 8.2), new THREE.MeshBasicMaterial({ map: kolamTex, transparent: true }));
    kolam.rotation.x = -Math.PI / 2;
    kolam.position.set(0.5, 0.09, 6.8);
    g.add(kolam);

    // Traditional auspicious Banana Trees, Sculpted 3D Brass Kuthuvilakku & Water Urli Bowls!
    addBananaTree(g, -6.4, 0, 2.8, 6.4, false);
    addBananaTree(g,  7.4, 0, 2.8, 6.4, true);
    addKuthuvilakku(g, -4.4, 4.8, 0.92);
    addKuthuvilakku(g,  5.4, 4.8, 0.92);
    addUrliBowl(g, -2.8, 0.06, 6.2, 0.9);
    addUrliBowl(g,  3.8, 0.06, 6.2, 0.9);

    addGroundShadow(-15, -4, 34, 14);
    g.position.set(-15, 0, -4);
    g.rotation.y = 0.24;
    scene.add(g);

    // Lush blooming rose & marigold bushes anchoring Rosa Villa naturally into the lawn!
    addBush(-29,  2, 6.8, bushMarigoldMat, false);
    addBush(-24,  7, 5.5, bushRoseMat, true);
    addBush( -3,  4, 5.8, bushMarigoldMat, false);
    addBush( -7, 10, 4.8, bushRoseMat, true);
  };
  buildRosaVilla();

  // Helper: subtle curved 3D diorama plane (gives true wraparound depth instead of a stiff flat card!)
  const makeCurvedPlane = (w, h, curveDepth = 2.4) => {
    const geo = new THREE.PlaneGeometry(w, h, 18, 1);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i) / (w * 0.5); // -1..1
      pos.setZ(i, (u * u - 1) * curveDepth); // gently wraps forward at edges!
    }
    geo.computeVertexNormals();
    return geo;
  };

  // --- REALISTIC 3D MULTI-LAYER TELUGU CEREMONY DIORAMAS (Foreground 3D pillars/lamps/garlands + curved mid-ground scene + stepped 3D stage!) ---
  const buildCelebrationStop = (tex, x, z, rotY, w, h, patioMat, bushMat, addExtraGlows = false) => {
    const g = new THREE.Group();

    // Raised 3D stepped stage & warm patio for real architectural solidity
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(w + 6, 20), patioMat);
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(0, 0.05, 3);
    g.add(pad);

    const step1 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.94, 0.45, 7.2), matWood);
    step1.position.set(0, 0.22, 0.6);
    g.add(step1);
    const step2 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.88, 0.28, 6.2), matCream);
    step2.position.set(0, 0.58, 0.4);
    g.add(step2);

    const kolam = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 7.2), new THREE.MeshBasicMaterial({ map: kolamTex, transparent: true }));
    kolam.rotation.x = -Math.PI / 2;
    kolam.position.set(0, 0.08, 7.8);
    g.add(kolam);

    // Mid-ground curved 3D diorama of the fine-art ceremony
    const scenePlane = new THREE.Mesh(
      makeCurvedPlane(w, h, 2.2),
      makeCutoutMat(tex, 0xffffff, 0.06, addExtraGlows)
    );
    scenePlane.position.set(0, h * 0.48 + 0.55, -0.5);
    g.add(scenePlane);

    // FOREGROUND 3D LAYER (+3.8 in Z) -> carved temple pillars with Kalasham finials, lamps, urlis & double garlands!
    const halfW = w * 0.44;
    [-halfW, halfW].forEach((px) => {
      addTemplePillar(g, px, 3.6, h * 0.68, 0.28);
      addKuthuvilakku(g, px * 0.84, 4.9, 1.02);
      addUrliBowl(g, px * 0.62, 0.05, 5.8, 0.95);
    });

    // Foreground 3D double-tiered marigold & jasmine garlands arching between the temple pillars!
    addGarlandSwag(g, new THREE.Vector3(-halfW, h * 0.71, 3.6), new THREE.Vector3(0, h * 0.71, 3.8), 1.35, 16);
    addGarlandSwag(g, new THREE.Vector3(0, h * 0.71, 3.8), new THREE.Vector3(halfW, h * 0.71, 3.6), 1.35, 16);
    addGarlandSwag(g, new THREE.Vector3(-halfW, h * 0.66, 3.65), new THREE.Vector3(halfW, h * 0.66, 3.65), 1.9, 22);

    if (addExtraGlows) {
      [-6.5, 0, 6.5].forEach((gx) => addGlowSprite(g, gx, h * 0.68, 2.4, 2.3));
    }

    addGroundShadow(x, z, w * 1.05, 14);
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    scene.add(g);

    addBush(x - w * 0.54, z + 4.5, 6.0, bushMat, false);
    addBush(x + w * 0.54, z + 4.5, 6.0, bushMat, true);
  };

  // --- LANDMARK 2: HALDI CELEBRATION (z = -78) ---
  buildCelebrationStop(sprHaldi, 15, -78, -0.22, 29, 17.6, matTurf, bushMarigoldMat, false);

  // --- LANDMARK 3: PELLI KODUKU CEREMONY (z = -148) ---
  buildCelebrationStop(sprPelliKoduku, -15, -148, 0.24, 26, 18.8, matGravelPBR, bushMarigoldMat, true);

  // --- LANDMARK 4: PELLI KUTHURU CEREMONY (z = -212) ---
  buildCelebrationStop(sprPelliKuthuru, 15, -212, -0.24, 26, 18.8, matGravelPBR, bushRoseMat, true);

  // --- LANDMARK 5: MEHENDI EVENING (z = -276) ---
  buildCelebrationStop(sprMehendi, -15, -276, 0.24, 28, 18.4, matGravelPBR, bushRoseMat, true);

  // --- LANDMARK 6: REAL 3D VOLUMETRIC TIMBER PAVILION FOR COCKTAIL (z = -336) ---
  const buildPavilion = () => {
    const g = new THREE.Group();

    // Raised 3D stone terrace deck
    const deck = new THREE.Mesh(new THREE.BoxGeometry(36, 0.42, 12), matSandstone);
    deck.position.set(0, 0.21, -4.5);
    deck.receiveShadow = true;
    g.add(deck);

    // 8 Solid 3D Carved Timber Columns supporting a Real 3D Pitched Roof Canopy
    [-15, -5, 5, 15].forEach((cx) => {
      [-0.6, -9.2].forEach((cz) => {
        const colBase = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.7, 0.95), matSandstone);
        colBase.position.set(cx, 0.75, cz);
        colBase.castShadow = true;
        g.add(colBase);
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 6.4, 8), matWood);
        col.position.set(cx, 4.1, cz);
        col.castShadow = true;
        g.add(col);
      });
    });

    // Real 3D Timber Ceiling Deck tucked cleanly behind the painted pavilion eaves (true 3D depth, zero double-roof!)
    const pavRoof = new THREE.Mesh(new THREE.BoxGeometry(33.5, 0.65, 9.8), matRoofPBR);
    pavRoof.position.set(0, 7.1, -5.2);
    pavRoof.castShadow = true;
    g.add(pavRoof);

    // 3D Draped Cocktail Tables with flickering golden candles underneath the pavilion!
    [-10, 0, 10].forEach((tx) => {
      const tbl = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 1.85, 12), matCream);
      tbl.position.set(tx, 1.35, -3.5);
      tbl.castShadow = true;
      g.add(tbl);
      const sash = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 0.28, 12), matCrimson);
      sash.position.set(tx, 1.6, -3.5);
      g.add(sash);
      addGlowSprite(g, tx, 2.55, -3.5, 1.8);
    });

    const pavMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(38, 8.6),
      makeCutoutMat(sprPavilion, 0xffffff, 0.08, true)
    );
    pavMesh.position.set(0, 4.2, 0.2);
    g.add(pavMesh);

    const aisle = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 18), matTurf);
    aisle.rotation.x = -Math.PI / 2;
    aisle.position.set(0, 0.06, 9.2);
    aisle.receiveShadow = true;
    g.add(aisle);

    for (let x = -14; x <= 14; x += 3.5) {
      addGlowSprite(g, x, 5.5, 0.6, 2.2);
    }

    addGroundShadow(16, -336, 36, 12);
    g.position.set(16, 0, -336);
    g.rotation.y = -0.28;
    scene.add(g);

    addBush( 0, -332, 6.2, bushRoseMat, false);
    addBush(32, -334, 6.8, bushMarigoldMat, true);
  };
  buildPavilion();

  // --- LANDMARK 6: GRAND ROYAL TELUGU KALYANA MANDAPAM (z = -368) ---
  const buildMandapam = () => {
    const g = new THREE.Group();

    const plaza = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), matGravelPBR);
    plaza.rotation.x = -Math.PI / 2;
    plaza.position.y = 0.05;
    plaza.receiveShadow = true;
    g.add(plaza);

    // Royal Kanjeevaram Crimson Velvet & Gold Zari Ceremonial Carpet Aisle leading to the Mandapam!
    const carpet = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 36), matCarpetPBR);
    carpet.rotation.x = -Math.PI / 2;
    carpet.position.set(0, 0.08, 19);
    carpet.receiveShadow = true;
    g.add(carpet);

    // Grand Muggu / Kolam at the foot of the Mandapam steps
    const mandapKolam = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 8.8), new THREE.MeshBasicMaterial({ map: kolamTex, transparent: true }));
    mandapKolam.rotation.x = -Math.PI / 2;
    mandapKolam.position.set(0, 0.095, 11.5);
    g.add(mandapKolam);

    const base1 = new THREE.Mesh(new THREE.BoxGeometry(17.5, 0.55, 15.0), matCream);
    base1.position.y = 0.28;
    base1.castShadow = true; base1.receiveShadow = true;
    g.add(base1);
    const base2 = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.48, 12.8), matCrimson);
    base2.position.y = 0.78;
    base2.castShadow = true; base2.receiveShadow = true;
    g.add(base2);
    const baseTrim = new THREE.Mesh(new THREE.BoxGeometry(15.5, 0.14, 13.1), matGold);
    baseTrim.position.y = 1.05;
    g.add(baseTrim);

    // 3D Sacred Vedic Homa Kundam (Stepped Brick & Gold Wedding Fire Altar) in front of the Bride & Groom
    const kund1 = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.34, 2.4), matSandstone);
    kund1.position.set(0, 1.24, 4.1);
    kund1.castShadow = true; kund1.receiveShadow = true;
    g.add(kund1);
    const kund2 = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.3, 1.75), matGold);
    kund2.position.set(0, 1.54, 4.1);
    g.add(kund2);
    const emberMat = new THREE.MeshBasicMaterial({ color: 0xff6a12 });
    const ember = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), emberMat);
    ember.scale.set(1.15, 0.35, 1.15);
    ember.position.set(0, 1.72, 4.1);
    g.add(ember);
    // Stacked 3D Samidha wooden fire logs & 3D dancing Agni flames inside the Homa Kundam!
    for (let li = 0; li < 4; li++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 1.35, 6), matWood);
      log.rotation.z = Math.PI / 2;
      log.rotation.y = (li * Math.PI) / 4;
      log.position.set(0, 1.78 + (li % 2) * 0.08, 4.1);
      g.add(log);
    }
    const agniCone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.95, 8), matFlame);
    agniCone.position.set(0, 2.22, 4.1);
    g.add(agniCone);
    addGlowSprite(g, 0, 2.35, 4.1, 4.2); // Flickering sacred Agni flame glow!
    addGlowSprite(g, 0, 2.05, 4.1, 2.4); // Bright inner flame core!

    // Real 3D Octagonal Carved Mandapam Dome & Golden Kalasham Crown behind the arch for true 3D depth!
    const dome = new THREE.Mesh(new THREE.SphereGeometry(7.2, 8, 8, 0, Math.PI * 2, 0, Math.PI * 0.48), matRoofPBR);
    dome.position.set(0, 13.8, -3.2);
    dome.castShadow = true;
    g.add(dome);
    const domeRing = new THREE.Mesh(new THREE.TorusGeometry(7.1, 0.28, 8, 16), matGold);
    domeRing.rotation.x = Math.PI / 2;
    domeRing.position.set(0, 13.8, -3.2);
    g.add(domeRing);
    const domeCrown = new THREE.Mesh(kalashLatheGeo, matGold);
    domeCrown.scale.setScalar(1.35);
    domeCrown.position.set(0, 20.6, -3.2);
    g.add(domeCrown);

    const mandapMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(19.5, 19.5),
      makeCutoutMat(sprMandap, 0xffffff, 0.06, true)
    );
    mandapMesh.position.set(0, 10.1, 0);
    g.add(mandapMesh);

    // Grand Royal Telugu Bride & Groom standing proudly under the Kalyana Mandapam!
    const coupleH = 8.4;
    const coupleW = coupleH * (573 / 903);
    const coupleMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(coupleW, coupleH),
      makeCutoutMat(sprWedCouple, 0xffffff, 0.08, true)
    );
    coupleMesh.position.set(0, 1.1 + coupleH * 0.5, 0.9);
    g.add(coupleMesh);

    // Joyful Wedding Guests & Elders standing on both sides of the Mandapam plaza showering Akshinthalu & flowers!
    const glH = 6.3;
    const glW = glH * (849 / 767);
    const guestsLeftMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(glW, glH),
      makeCutoutMat(sprGuestsLeft, 0xffffff, 0.08, true)
    );
    guestsLeftMesh.position.set(-7.4, glH * 0.5 + 0.08, 3.6);
    guestsLeftMesh.rotation.y = 0.24;
    g.add(guestsLeftMesh);

    const grH = 6.3;
    const grW = grH * (1010 / 734);
    const guestsRightMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(grW, grH),
      makeCutoutMat(sprGuestsRight, 0xffffff, 0.08, true)
    );
    guestsRightMesh.position.set(7.8, grH * 0.5 + 0.08, 3.6);
    guestsRightMesh.rotation.y = -0.24;
    g.add(guestsRightMesh);

    // 4 Towering Carved Golden Temple Pillars with Kalasham Finials framing the entire Mandapam & guests cleanly!
    [[-13.8, 6.2], [13.8, 6.2], [-15.2, -1.2], [15.2, -1.2]].forEach(([px, pz]) => {
      addTemplePillar(g, px, pz, 13.2, 0.34);
    });
    // Festooned 3D marigold & jasmine garlands linking the royal front pillars (warmly lit for night!)
    addGarlandSwag(g, new THREE.Vector3(-13.8, 13.4, 6.2), new THREE.Vector3(0, 13.8, 6.6), 1.6, 18, true);
    addGarlandSwag(g, new THREE.Vector3(0, 13.8, 6.6), new THREE.Vector3(13.8, 13.4, 6.2), 1.6, 18, true);
    addGarlandSwag(g, new THREE.Vector3(-13.8, 13.0, 6.2), new THREE.Vector3(-15.2, 13.0, -1.2), 1.2, 10, true);
    addGarlandSwag(g, new THREE.Vector3(13.8, 13.0, 6.2), new THREE.Vector3(15.2, 13.0, -1.2), 1.2, 10, true);

    // Tall Brass Kuthuvilakku Oil Lamps & Brass Urli Flower Bowls flanking the royal carpet cleanly
    addKuthuvilakku(g, -11.4, 7.6, 1.12);
    addKuthuvilakku(g,  11.4, 7.6, 1.12);
    addUrliBowl(g, -4.8, 0.08, 10.6, 1.1);
    addUrliBowl(g,  4.8, 0.08, 10.6, 1.1);

    addGlowSprite(g, 0, 8.8, 0.6, 8.2);
    addGlowSprite(g, -2.5, 6.8, 0.6, 4.4);
    addGlowSprite(g,  2.5, 6.8, 0.6, 4.4);
    addGlowSprite(g, 0, 2.5, 0.6, 6.0);
    addGlowSprite(g, 0, 13.0, 7.3, 4.6); // Overhead chandelier glow

    addGroundShadow(0, -368, 26, 20);
    g.position.set(0, 0, -368);
    scene.add(g);

    // Diya-lit royal aisle leading straight to the Mandapam
    for (let i = 0; i < 8; i++) {
      const z = -336 - i * 3.5;
      makeDiya(-4.1, 0.05, z, 1.22);
      makeDiya( 4.1, 0.05, z, 1.22);
    }
  };
  buildMandapam();

  // --- REALISTIC WILD PEACOCKS ALONG THE ESTATE LAWN ---
  const peacocks = [];
  const addPeacock = (x, z, scale = 3.2, flip = false) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(scale, scale),
      makeCutoutMat(sprPeacock, 0xffffff, 0.08)
    );
    if (flip) m.scale.x = -1;
    m.position.set(x, terrainY(x, z) + scale * 0.48, z);
    m.rotation.y = (x > 0 ? -0.35 : 0.35);
    scene.add(m);
    addGroundShadow(x, z, scale * 0.85, scale * 0.45);
    peacocks.push(m);
  };
  addPeacock( 10.5,  -28, 3.2, false);
  addPeacock(-10.5, -108, 3.1, true);
  addPeacock(  9.5, -178, 3.2, false);
  addPeacock(-10.0, -252, 3.1, true);

  // --- SWAYING 3D MANGO-LEAF & MARIGOLD THORANAM ARCHES OVER THE DRIVEWAY ---
  const thoranamTex = makeTex(1024, 220, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.beginPath();
    g.moveTo(0, 24); g.quadraticCurveTo(256, 98, 512, 48); g.quadraticCurveTo(768, 98, 1024, 24);
    g.strokeStyle = '#d4a030'; g.lineWidth = 6; g.stroke();
    const yAt = (t) => t <= 0.5
      ? (1 - t * 2) ** 2 * 24 + 2 * (1 - t * 2) * (t * 2) * 98 + (t * 2) ** 2 * 48
      : (1 - (t - 0.5) * 2) ** 2 * 48 + 2 * (1 - (t - 0.5) * 2) * ((t - 0.5) * 2) * 98 + ((t - 0.5) * 2) ** 2 * 24;
    for (let i = 0; i < 28; i++) {
      const t = (i + 0.5) / 28, x = t * w, y = yAt(t);
      g.save(); g.translate(x, y + 6); g.rotate(Math.sin(i * 1.1) * 0.12);
      g.fillStyle = '#368a30';
      g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(16, 18, 16, 56, 0, 86); g.bezierCurveTo(-16, 56, -16, 18, 0, 0); g.fill();
      g.restore();
      g.fillStyle = i % 2 === 0 ? '#ff9a0a' : '#ffd21a';
      g.beginPath(); g.arc(x, y + 2, 16, 0, Math.PI * 2); g.fill();
    }
  });

  const thoranamArches = [];
  const addDrivewayArch = (z) => {
    const cx = roadX(z);
    const g = new THREE.Group();
    g.position.set(cx, 0, z);
    [-14.5, 14.5].forEach((px, idx) => {
      addTemplePillar(g, px, 0, 12.6, 0.28);
      addBananaTree(g, px + (idx === 0 ? 1.8 : -1.8), 0, 0.9, 5.6, idx === 1);
      addKuthuvilakku(g, px + (idx === 0 ? 3.2 : -3.2), 1.6, 0.85);
    });
    const banner = new THREE.Mesh(
      new THREE.PlaneGeometry(29.0, 4.4),
      makeCutoutMat(thoranamTex, 0xffffff, 0.05)
    );
    banner.position.set(0, 11.8, 0);
    g.add(banner);
    thoranamArches.push(banner);
    scene.add(g);
  };
  // Place arches cleanly BETWEEN stops so you fly under them without blocking any landmark or title!
  addDrivewayArch(-34);
  addDrivewayArch(-104);
  addDrivewayArch(-174);
  addDrivewayArch(-238);
  addDrivewayArch(-304);

  // --- REALISTIC PAINTERLY TEXAS LIVE OAK TREES ALONG THE ENTIRE 440-UNIT ESTATE ---
  const treeMatA = makeCutoutMat(sprTree, 0xffffff, 0.14);
  const treeMatB = makeCutoutMat(sprTree, 0xedf7dc, 0.14);
  const treeMatC = makeCutoutMat(sprTree, 0xdcebd2, 0.14);
  const treeMats = [treeMatA, treeMatB, treeMatC];

  const addOakTree = (x, z, h = 16, i = 0) => {
    const y = terrainY(x, z);
    const w = h * 1.48;
    // True 3D crossed-billboard oak tree (two intersecting planes for real 3D volume from every angle!)
    const g = new THREE.Group();
    g.position.set(x, y, z);
    // True 3D tapered oak trunk anchored in the earth + crossed painterly foliage canopies
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(h * 0.036, h * 0.068, h * 0.44, 8), matWood);
    trunk.position.y = h * 0.22;
    trunk.castShadow = true;
    g.add(trunk);
    const mat = treeMats[i % 3];
    const geo = new THREE.PlaneGeometry(w, h);
    const p1 = new THREE.Mesh(geo, mat);
    p1.position.y = h * 0.46;
    if (i % 2 === 1) p1.scale.x = -1;
    const p2 = new THREE.Mesh(geo, mat);
    p2.position.y = h * 0.46;
    p2.rotation.y = Math.PI * 0.48;
    p2.scale.set(0.86, 0.96, 1);
    g.add(p1, p2);
    g.rotation.y = (x > 0 ? -0.18 : 0.18) + (i % 5) * 0.12;
    scene.add(g);
    addGroundShadow(x, z, w * 0.72, w * 0.56);
  };

  // Landmark clearance zones so NO tree ever overlaps a ceremony scene or building!
  const landmarkClear = [
    [-15,   -4, 28, 22], // Rosa Villa
    [ 15,  -78, 26, 22], // Haldi
    [-15, -148, 26, 22], // Pelli Koduku
    [ 15, -212, 26, 22], // Pelli Kuthuru
    [-15, -276, 26, 22], // Mehendi
    [ 16, -336, 30, 22], // Cocktail Pavilion
    [  0, -368, 26, 24]  // Kalyana Mandapam
  ];
  const isNearLandmark = (x, z) =>
    landmarkClear.some(([lx, lz, rx, rz]) => Math.abs(x - lx) < rx && Math.abs(z - lz) < rz);

  let ti = 0;
  for (let z = 48; z >= -392; z -= 26) {
    const rx = roadX(z);
    const lx = rx - 36 - (ti % 3) * 5;
    const rxx = rx + 36 + ((ti + 1) % 3) * 5;
    if (!isNearLandmark(lx, z)) addOakTree(lx, z, 16 + (ti % 4) * 1.5, ti++);
    if (!isNearLandmark(rxx, z - 10)) addOakTree(rxx, z - 10, 16 + ((ti + 2) % 4) * 1.5, ti++);
    if (ti % 2 === 0) {
      addOakTree(-58 - (ti % 3) * 6, z - 6, 22, ti++);
      addOakTree( 58 + (ti % 3) * 6, z - 14, 22, ti++);
    }
  }
  addOakTree(-20, -395, 20, ti++);
  addOakTree(  0, -402, 22, ti++);
  addOakTree( 20, -395, 20, ti++);

  // Natural wildflower & rose bushes lining the entire winding gravel driveway!
  for (let z = 44; z >= -330; z -= 18) {
    const rx = roadX(z);
    const matL = z % 36 === 0 ? bushRoseMat : (z % 54 === 0 ? bushMarigoldMat : bushWildMat);
    const matR = z % 54 === 0 ? bushRoseMat : (z % 36 === 0 ? bushMarigoldMat : bushWildMat);
    addBush(rx - 9.5 - (Math.abs(z) % 4), z, 4.8 + (Math.abs(z) % 3) * 0.6, matL, z % 2 === 0);
    addBush(rx + 9.5 + (Math.abs(z) % 4), z - 8, 4.8 + (Math.abs(z) % 3) * 0.6, matR, z % 2 !== 0);
  }

  // Diyas & warm 3D overhead fairy-light catenary bulbs lining the winding gravel driveway
  const bulbGeo = new THREE.SphereGeometry(0.16, 6, 5);
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffe49e });
  const wireMat = new THREE.LineBasicMaterial({ color: 0x3d2818, transparent: true, opacity: 0.45 });

  // Real 3D Carved Stone & Brass Garden Lantern Bollards + Diyas lining the winding gravel driveway!
  const matLanternGlass = new THREE.MeshBasicMaterial({ color: 0xffe49e });
  const addStoneLantern = (x, z) => {
    const y = terrainY(x, z);
    const lg = new THREE.Group();
    lg.position.set(x, y, z);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.35, 0.88), matSandstone);
    base.position.y = 0.18; base.castShadow = true; lg.add(base);
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.45, 0.56), matCream);
    post.position.y = 1.08; post.castShadow = true; lg.add(post);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.62, 0.46), matLanternGlass);
    glass.position.y = 2.12; lg.add(glass);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.54, 0.46, 4), matGold);
    cap.rotation.y = Math.PI / 4;
    cap.position.y = 2.66; lg.add(cap);
    addGlowSprite(lg, 0, 2.15, 0, 2.4);
    scene.add(lg);
  };

  for (let z = 38; z >= -332; z -= 14) {
    const rx = roadX(z);
    if (Math.abs(z) % 28 === 10) {
      addStoneLantern(rx - 6.2, z);
      addStoneLantern(rx + 6.2, z);
    } else {
      makeDiya(rx - 5.4, 0.04, z, 0.88);
      makeDiya(rx + 5.4, 0.04, z, 0.88);
    }
  }

  // 3D Catenary Fairy-Light Festoons arching gently across the driveway between arches
  const addFairyArc = (z, span = 16, height = 10.2, sag = 1.6, bulbs = 11) => {
    const cx = roadX(z);
    const pts = [];
    for (let i = 0; i <= bulbs; i++) {
      const t = i / bulbs;
      const x = cx - span + t * span * 2;
      const y = height - Math.sin(t * Math.PI) * sag;
      pts.push(new THREE.Vector3(x, y, z));
      if (i > 0 && i < bulbs) {
        const b = new THREE.Mesh(bulbGeo, bulbMat);
        b.position.set(x, y, z);
        scene.add(b);
        if (i % 2 === 1) addGlowSprite(scene, x, y, z, 1.5, diyaGlows, 0.25);
      }
    }
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wireMat));
  };
  [-210, -258, -320, -350].forEach((z) => addFairyArc(z, 13.5, 11.4, 1.7, 11));

  // 360° Distant Rolling 3D Hills & Misty Horizon Ridge so the estate sits in a vast, real valley!
  const hillGeo = new THREE.CylinderGeometry(390, 420, 48, 64, 1, true);
  const hPos = hillGeo.attributes.position;
  for (let i = 0; i < hPos.count; i++) {
    if (hPos.getY(i) > 0) {
      const ang = Math.atan2(hPos.getZ(i), hPos.getX(i));
      const ridge = 14 + Math.sin(ang * 5) * 11 + Math.cos(ang * 11) * 6.5 + Math.sin(ang * 19) * 3.5;
      hPos.setY(i, ridge);
    } else {
      hPos.setY(i, -12);
    }
  }
  hillGeo.computeVertexNormals();
  const hillMat = new THREE.MeshLambertMaterial({ color: 0x3b5c34, side: THREE.BackSide });
  const horizonHills = new THREE.Mesh(hillGeo, hillMat);
  horizonHills.position.set(0, 0, -170);
  scene.add(horizonHills);

  /* =========================================================
     6. 3D PARTICLES: MARIGOLD PETALS (DAY) & FIREFLIES (NIGHT)
     ========================================================= */
  const PETAL_N = reduced ? 0 : (isMobile ? 110 : 260);
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(PETAL_N * 3);
  const pCol = new Float32Array(PETAL_N * 3);
  const pVel = [];
  const pPal = [new THREE.Color('#ff9f1c'), new THREE.Color('#ffd21a'), new THREE.Color('#f0699a'), new THREE.Color('#ff7a00'), new THREE.Color('#fff2cc')];
  for (let i = 0; i < PETAL_N; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 100;
    pPos[i * 3 + 1] = Math.random() * 34;
    pPos[i * 3 + 2] = 60 - Math.random() * 440;
    const c = pPal[i % pPal.length];
    pCol[i * 3] = c.r; pCol[i * 3 + 1] = c.g; pCol[i * 3 + 2] = c.b;
    pVel.push({ vy: 0.025 + Math.random() * 0.035, ph: Math.random() * 6.28 });
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
  const petalTex = makeTex(32, 32, (g) => {
    g.fillStyle = '#fff'; g.beginPath(); g.ellipse(16, 16, 12, 7, 0.4, 0, Math.PI * 2); g.fill();
  });
  const pMat = new THREE.PointsMaterial({ size: 0.9, map: petalTex, vertexColors: true, transparent: true, opacity: 0.88, depthWrite: false });
  scene.add(new THREE.Points(pGeo, pMat));

  const FIRE_N = reduced ? 0 : (isMobile ? 100 : 220);
  const fGeo = new THREE.BufferGeometry();
  const fPos = new Float32Array(FIRE_N * 3);
  for (let i = 0; i < FIRE_N; i++) {
    fPos[i * 3] = (Math.random() - 0.5) * 110;
    fPos[i * 3 + 1] = 1.5 + Math.random() * 40;
    fPos[i * 3 + 2] = -140 - Math.random() * 260;
  }
  fGeo.setAttribute('position', new THREE.BufferAttribute(fPos, 3));
  const fMat = new THREE.PointsMaterial({ size: 2.5, map: glowTex, color: 0xffd57a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  scene.add(new THREE.Points(fGeo, fMat));

  // Rising Golden Sky Lanterns (Akasha Deepam) drifting serenely over the Wedding & Goodnight sky
  const lanterns = [];
  const lanternBodyGeo = new THREE.CylinderGeometry(0.42, 0.28, 0.92, 8);
  const lanternBodyMat = new THREE.MeshBasicMaterial({ color: 0xffc864, transparent: true, opacity: 0 });
  const lanternHaloMat = new THREE.SpriteMaterial({
    map: glowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0
  });
  const LANTERN_N = reduced ? 0 : (isMobile ? 12 : 22);
  for (let i = 0; i < LANTERN_N; i++) {
    const lg = new THREE.Group();
    const body = new THREE.Mesh(lanternBodyGeo, lanternBodyMat);
    lg.add(body);
    const halo = new THREE.Sprite(lanternHaloMat);
    halo.scale.set(3.8, 3.8, 1);
    lg.add(halo);
    lg.position.set((Math.random() - 0.5) * 76, 6 + Math.random() * 44, -310 - Math.random() * 88);
    lg.userData = { speed: 0.018 + Math.random() * 0.022, ph: Math.random() * 6.28 };
    scene.add(lg);
    lanterns.push(lg);
  }

  /* =========================================================
     7. CONTINUOUS 3D CAMERA FLIGHT PATH (SPACIOUS 420-UNIT JOURNEY!)
     ========================================================= */
  const camStops = [
    new THREE.Vector3(  6,  9.2,   48), // 0: Welcome — wide morning view toward realistic Rosa Villa
    new THREE.Vector3(  6,  7.0,   24), // 1: Countdown — closer view of Rosa Villa porch & kolam
    new THREE.Vector3(  2,  7.2,  -12), // 2: Our Families — gliding down the oak-and-flower driveway
    new THREE.Vector3( -3,  7.2,  -46), // 3: Event 1 — Haldi (Bride & Groom + family playing Haldi at z=-78!)
    new THREE.Vector3(  5,  7.2, -116), // 4: Event 2 — Pelli Koduku (Revanth & elders ceremony at z=-148!)
    new THREE.Vector3( -4,  7.2, -180), // 5: Event 3 — Pelli Kuthuru (Bhavya & family ceremony at z=-212!)
    new THREE.Vector3(  5,  7.4, -244), // 6: Event 4 — Mehendi (Bride, henna & dancing friends at z=-276!)
    new THREE.Vector3( -5,  7.4, -300), // 7: Event 5 — Cocktail (twilight facing realistic Timber Pavilion at z=-336!)
    new THREE.Vector3(  0,  8.6, -338), // 8: Wedding & Dinner — wide unobstructed view framing couple, all 10 guests, crimson carpet & Mandapam!
    new THREE.Vector3( 30,155.0,   14), // 9: Aerial Estate Map — soaring bird's-eye view framing ALL 7 landmarks!
    new THREE.Vector3(  0, 22.0, -322)  // 10: Goodnight — starry sky, crescent moon & rising lanterns
  ];
  const lookStops = [
    new THREE.Vector3( -9,  2.2,   -4), // 0: Rosa Villa (lifted cleanly above the slim bottom bar!)
    new THREE.Vector3(-12,  2.0,   -4), // 1: Rosa Villa porch & kolam
    new THREE.Vector3(  4,  2.2,  -54), // 2: Estate path ahead
    new THREE.Vector3( 14,  2.4,  -78), // 3: Haldi Celebration
    new THREE.Vector3(-14,  2.4, -148), // 4: Pelli Koduku Ceremony
    new THREE.Vector3( 14,  2.4, -212), // 5: Pelli Kuthuru Ceremony
    new THREE.Vector3(-14,  2.4, -276), // 6: Mehendi Evening
    new THREE.Vector3( 14,  1.6, -336), // 7: Cocktail Timber Pavilion
    new THREE.Vector3(  0,  3.2, -368), // 8: Realistic Kalyana Mandapam
    new THREE.Vector3(  0,  2.0, -195), // 9: Entire 12-acre Estate center
    new THREE.Vector3(  0,  6.2, -368)  // 10: Starry Mandapam & moon
  ];

  const camCurve  = new THREE.CatmullRomCurve3(camStops,  false, 'catmullrom', 0.45);
  const lookCurve = new THREE.CatmullRomCurve3(lookStops, false, 'catmullrom', 0.45);

  const skyKeys = [
    { top: '#5da2db', mid: '#cbe4f2', horiz: '#fff0cf', sun: '#fff5cc', fog: '#d7e8f2', tint: '#ffffff', litTint: '#ffffff', hemi: 1.12, dir: 1.18, night: 0.00 }, // 0 Morning
    { top: '#64a5db', mid: '#d4e7f0', horiz: '#ffebc4', sun: '#fff0bc', fog: '#dfeae4', tint: '#fffbf2', litTint: '#fffcf6', hemi: 1.10, dir: 1.16, night: 0.00 }, // 1 Countdown
    { top: '#6ca7dc', mid: '#dce9ed', horiz: '#ffe7be', sun: '#ffebb0', fog: '#e4e6dc', tint: '#fff9ef', litTint: '#fffbf4', hemi: 1.08, dir: 1.14, night: 0.00 }, // 2 Families
    { top: '#72a4d8', mid: '#e8dfcc', horiz: '#ffe0a8', sun: '#ffe094', fog: '#ebe2cc', tint: '#fff4e0', litTint: '#fff8ea', hemi: 1.04, dir: 1.12, night: 0.00 }, // 3 Haldi (8am sunny)
    { top: '#789ed1', mid: '#efd7bc', horiz: '#ffd499', sun: '#ffd27a', fog: '#eed9bd', tint: '#ffeed6', litTint: '#fff5e4', hemi: 1.00, dir: 1.08, night: 0.00 }, // 4 Pelli Koduku (9am)
    { top: '#7697cc', mid: '#f0cfa8', horiz: '#ffca88', sun: '#ffc46b', fog: '#eccfae', tint: '#fae4c6', litTint: '#fff0d8', hemi: 0.94, dir: 1.00, night: 0.00 }, // 5 Pelli Kuthuru (10am)
    { top: '#585896', mid: '#d98676', horiz: '#ffba7a', sun: '#ff9e52', fog: '#c7887a', tint: '#ebb89b', litTint: '#ffe3c4', hemi: 0.78, dir: 0.80, night: 0.16 }, // 6 Mehendi (6pm sunset)
    { top: '#242258', mid: '#633972', horiz: '#cf7080', sun: '#ff9a68', fog: '#442852', tint: '#a68ab4', litTint: '#f5d4b0', hemi: 0.56, dir: 0.42, night: 0.52 }, // 7 Cocktail (8pm dusk)
    { top: '#181845', mid: '#4b2a60', horiz: '#b85d74', sun: '#ff9966', fog: '#331e44', tint: '#9278a4', litTint: '#f2cfa8', hemi: 0.46, dir: 0.32, night: 0.68 }, // 8 Wedding (night)
    { top: '#242254', mid: '#52386e', horiz: '#b87686', sun: '#ffd299', fog: '#3c2c58', tint: '#b5a2c2', litTint: '#f7d8b5', hemi: 0.64, dir: 0.45, night: 0.50 }, // 9 Aerial Map
    { top: '#080b26', mid: '#14194a', horiz: '#2f295e', sun: '#ffe6a8', fog: '#11153a', tint: '#5a6085', litTint: '#e6c294', hemi: 0.32, dir: 0.18, night: 1.00 }  // 10 Goodnight
  ];

  const cA = new THREE.Color(), cB = new THREE.Color(), curTint = new THREE.Color(), curLitTint = new THREE.Color();
  const lerpSky = (t) => {
    const cl = Math.max(0, Math.min(TOTAL_STOPS - 1, t));
    const i = Math.min(TOTAL_STOPS - 2, Math.floor(cl));
    const f = cl - i;
    const k0 = skyKeys[i], k1 = skyKeys[i + 1];
    const mix = (a, b, out) => out.copy(cA.set(a)).lerp(cB.set(b), f);

    mix(k0.top,     k1.top,     skyMat.uniforms.uTop.value);
    mix(k0.mid,     k1.mid,     skyMat.uniforms.uMid.value);
    mix(k0.horiz,   k1.horiz,   skyMat.uniforms.uHoriz.value);
    mix(k0.sun,     k1.sun,     skyMat.uniforms.uSunCol.value);
    mix(k0.fog,     k1.fog,     fog.color);
    mix(k0.tint,    k1.tint,    curTint);
    mix(k0.litTint, k1.litTint, curLitTint);

    const night = k0.night + (k1.night - k0.night) * f;
    skyMat.uniforms.uNight.value = night;
    hemiLight.intensity = k0.hemi + (k1.hemi - k0.hemi) * f;
    sunLight.intensity  = k0.dir  + (k1.dir  - k0.dir)  * f;

    // Smooth atmospheric day->sunset->night color grading on all painted cutouts!
    for (let m = 0; m < tintedMats.length; m++) {
      const mat = tintedMats[m];
      mat.color.copy(mat.userData.baseColor).multiply(mat.userData.selfLit ? curLitTint : curTint);
    }

    pMat.opacity = Math.max(0, 0.88 * (1 - night * 1.15));
    fMat.opacity = Math.max(0, (night - 0.18) * 1.25);
    diyaGlowMat.opacity = 0.30 + night * 0.68;
    windowGlowMat.opacity = Math.max(0, (night - 0.12) * 0.95);

    const lOp = Math.max(0, (night - 0.35) * 1.45);
    lanternBodyMat.opacity = Math.min(0.92, lOp);
    lanternHaloMat.opacity = Math.min(0.75, lOp * 0.85);

    // Dynamically ramp real 3D warm PointLights & grade distant valley hills with the sky!
    for (let p = 0; p < warmLights.length; p++) {
      const pl = warmLights[p];
      pl.userData.targetIntensity = 0.25 + (0.25 + night * 0.95) * pl.userData.maxIntensity;
    }
    hillMat.color.set('#3b5c34').lerp(cB.set('#141432'), Math.min(1, night * 1.15));
    if (typeof sunbeamMat !== 'undefined') sunbeamMat.opacity = Math.max(0, 0.12 * (1 - night * 1.8));
  };

  /* --- 3D-Projected Floating Map Pins popping right on top of ALL 7 landmarks! --- */
  const pinWorld = [
    new THREE.Vector3(-15, 16,   -4), // 0: Rosa Villa
    new THREE.Vector3( 15, 17,  -78), // 1: Haldi
    new THREE.Vector3(-15, 18, -148), // 2: Pelli Koduku
    new THREE.Vector3( 15, 18, -212), // 3: Pelli Kuthuru
    new THREE.Vector3(-15, 18, -276), // 4: Mehendi
    new THREE.Vector3( 16, 10, -336), // 5: Cocktail Pavilion
    new THREE.Vector3(  0, 19, -368)  // 6: Kalyana Mandapam
  ];
  const pinEls = [...document.querySelectorAll('#pins button')];
  const pinTargets = [0, 3, 4, 5, 6, 7, 8];
  pinEls.forEach((b, idx) => b.addEventListener('click', () => flyTo(pinTargets[idx])));

  const projVec = new THREE.Vector3();
  const updatePins = () => {
    const w = window.innerWidth, h = window.innerHeight;
    pinEls.forEach((btn, i) => {
      projVec.copy(pinWorld[i]).project(camera);
      const x = (projVec.x * 0.5 + 0.5) * w;
      const y = (-projVec.y * 0.5 + 0.5) * h;
      const vis = projVec.z < 1 && x > 14 && x < w - 14 && y > 36 && y < h - 56;
      btn.classList.toggle('in', vis);
      if (!vis) btn.style.opacity = '0';
      else btn.style.opacity = '';
      btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
    });
  };

  /* =========================================================
     8. SCROLL / SWIPE / DOT NAVIGATION & COVER
     ========================================================= */
  const sections = [...document.querySelectorAll('.sec')];
  const dotsNav  = document.getElementById('dots');
  const hint     = document.getElementById('hint');
  const cardEl   = document.getElementById('card');

  const dotBtns = sections.map((sec, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.label = sec.dataset.dot || `Stop ${i + 1}`;
    b.setAttribute('aria-label', b.dataset.label);
    b.addEventListener('click', () => flyTo(i));
    dotsNav.appendChild(b);
    return b;
  });

  let opened = false, targetT = 0, curT = 0, activeStop = -1;
  let mouseX = 0, mouseY = 0;
  let scrollAcc = 0, lockUntil = 0, accResetTimer = null;

  const setActiveStop = (idx) => {
    if (idx === activeStop) return;
    activeStop = idx;
    sections.forEach((s, i) => s.classList.toggle('on', i === idx));
    dotBtns.forEach((d, i) => d.classList.toggle('on', i === idx));
    if (hint) hint.classList.toggle('show', opened && idx < TOTAL_STOPS - 1 && idx !== RSVP_STOP);
  };

  const flyTo = (stop) => {
    targetT = Math.max(0, Math.min(TOTAL_STOPS - 1, Math.round(stop)));
    scrollAcc = 0;
    lockUntil = performance.now() + 900;
  };

  // Magnetic 1-stop-at-a-time detent: slow, dreamy glide that gently pauses at every stop
  const stepScroll = (rawDelta, threshold = 65, dwellMs = 1250) => {
    if (!opened) return;
    const now = performance.now();
    if (now < lockUntil) {
      scrollAcc = 0;
      return;
    }
    // Reset accumulator if user reverses scroll direction
    if (scrollAcc !== 0 && Math.sign(rawDelta) !== Math.sign(scrollAcc)) scrollAcc = 0;
    scrollAcc += rawDelta;
    clearTimeout(accResetTimer);
    accResetTimer = setTimeout(() => { scrollAcc = 0; }, 220);

    if (Math.abs(scrollAcc) >= threshold) {
      const dir = Math.sign(scrollAcc);
      const next = Math.max(0, Math.min(TOTAL_STOPS - 1, Math.round(targetT) + dir));
      scrollAcc = 0;
      if (next !== targetT) {
        targetT = next;
        lockUntil = now + dwellMs;
      }
    }
  };

  const insideScrollableCard = (e) => {
    if (!cardEl || activeStop !== RSVP_STOP || !cardEl.contains(e.target)) return false;
    if (cardEl.scrollHeight <= cardEl.clientHeight + 2) return false;
    const atTop = cardEl.scrollTop <= 0 && e.deltaY < 0;
    const atBot = cardEl.scrollTop + cardEl.clientHeight >= cardEl.scrollHeight - 2 && e.deltaY > 0;
    return !(atTop || atBot);
  };

  window.addEventListener('wheel', (e) => {
    if (!opened || insideScrollableCard(e)) return;
    e.preventDefault();
    stepScroll(e.deltaY, 72, 1150);
  }, { passive: false });

  let touchY = null, touchMoved = 0;
  window.addEventListener('touchstart', (e) => {
    if (!opened || (cardEl && activeStop === RSVP_STOP && cardEl.contains(e.target))) return;
    touchY = e.touches[0].clientY;
    touchMoved = 0;
  }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (!opened || touchY === null) return;
    const y = e.touches[0].clientY;
    touchMoved += touchY - y;
    touchY = y;
    if (Math.abs(touchMoved) >= 50) {
      stepScroll(touchMoved, 48, 1050);
      touchMoved = 0;
    }
  }, { passive: true });
  window.addEventListener('touchend', () => { touchY = null; touchMoved = 0; });

  window.addEventListener('keydown', (e) => {
    if (!opened || /INPUT|TEXTAREA/.test(document.activeElement?.tagName)) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault(); flyTo(Math.min(TOTAL_STOPS - 1, Math.round(targetT) + 1));
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault(); flyTo(Math.max(0, Math.round(targetT) - 1));
    }
  });

  window.addEventListener('pointermove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  /* =========================================================
     8B. PROCEDURAL TRADITIONAL MANGALA VADYAM & TEMPLE BELL AUDIO
     ========================================================= */
  const soundBtn = document.getElementById('soundBtn');
  let audioCtx = null, droneMaster = null, droneNodes = [], melodyTimer = null, soundPlaying = false;

  const ensureAudio = () => {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  };

  // Warm resonant brass Temple Bell (Ganta) chime when unveiling the Subhalekha
  const playTempleBell = () => {
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const freqs = [528, 1056, 1584, 2112];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now);
        const amp = 0.055 / (idx + 1);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(amp, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8 - idx * 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 2.9);
      });
    } catch (_) { /* ignore audio policy errors */ }
  };

  // Gentle Carnatic Tanpura Drone (Sa-Pa-Sa in D) + soft auspicious pentatonic chimes
  const startMangalaVadyam = () => {
    const ctx = ensureAudio();
    if (!ctx || soundPlaying) return;
    soundPlaying = true;
    soundBtn?.classList.add('playing');
    soundBtn?.setAttribute('aria-pressed', 'true');

    droneMaster = ctx.createGain();
    droneMaster.gain.setValueAtTime(0.0001, ctx.currentTime);
    droneMaster.gain.exponentialRampToValueAtTime(0.065, ctx.currentTime + 1.4);
    droneMaster.connect(ctx.destination);

    // Warm low-pass filter so the tanpura drone sounds velvety and traditional
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(620, ctx.currentTime);
    lp.connect(droneMaster);

    // Sa (D3 = 146.83), Pa (A3 = 220.0), Sa (D4 = 293.66)
    [146.83, 220.0, 293.66].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 1 ? 'triangle' : 'sawtooth';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      g.gain.setValueAtTime(idx === 0 ? 0.36 : 0.24, ctx.currentTime);
      osc.connect(g);
      g.connect(lp);
      osc.start();
      droneNodes.push(osc);
    });

    // Occasional serene Mohanam raga (Sa Ri Ga Pa Da Sa) soft plucked veena/flute notes
    const mohanam = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33];
    const playNote = () => {
      if (!soundPlaying || !audioCtx) return;
      const now = audioCtx.currentTime;
      const f = mohanam[Math.floor(Math.random() * mohanam.length)];
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.032, now + 0.18);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 2.5);
    };
    playNote();
    melodyTimer = setInterval(playNote, 3200);
  };

  const stopMangalaVadyam = () => {
    if (!soundPlaying) return;
    soundPlaying = false;
    soundBtn?.classList.remove('playing');
    soundBtn?.setAttribute('aria-pressed', 'false');
    clearInterval(melodyTimer);
    melodyTimer = null;
    if (droneMaster && audioCtx) {
      const now = audioCtx.currentTime;
      droneMaster.gain.cancelScheduledValues(now);
      droneMaster.gain.setValueAtTime(Math.max(0.0001, droneMaster.gain.value), now);
      droneMaster.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      const nodes = droneNodes;
      droneNodes = [];
      setTimeout(() => nodes.forEach((n) => { try { n.stop(); } catch (_) {} }), 550);
    }
  };

  const bgMusic = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');
  let musicMuted = false, fadeTimer = null;

  const startWeddingMusic = () => {
    if (!bgMusic || musicMuted) return;
    bgMusic.volume = 0;
    const p = bgMusic.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        clearInterval(fadeTimer);
        fadeTimer = setInterval(() => {
          if (bgMusic.volume < 0.65) {
            bgMusic.volume = Math.min(0.65, bgMusic.volume + 0.05);
          } else {
            clearInterval(fadeTimer);
          }
        }, 70);
      }).catch(() => {});
    }
  };

  musicToggle?.addEventListener('click', () => {
    if (!bgMusic) return;
    if (bgMusic.paused || bgMusic.muted) {
      musicMuted = false;
      bgMusic.muted = false;
      startWeddingMusic();
      musicToggle.textContent = '🔊';
      musicToggle.classList.remove('muted');
      musicToggle.setAttribute('aria-pressed', 'true');
    } else {
      musicMuted = true;
      bgMusic.pause();
      musicToggle.textContent = '🔇';
      musicToggle.classList.add('muted');
      musicToggle.setAttribute('aria-pressed', 'false');
    }
  });

  const introEl  = document.getElementById('intro');
  const enterBtn = document.getElementById('enterBtn');
  const againBtn = document.getElementById('again');

  const openInvitation = () => {
    if (opened) return;
    opened = true;
    startWeddingMusic();
    introEl?.classList.add('open');
    document.body.classList.add('opened');
    setTimeout(() => setActiveStop(0), 650);
  };
  enterBtn?.addEventListener('click', openInvitation);
  introEl?.addEventListener('click', (e) => {
    if (e.target === enterBtn || enterBtn?.contains(e.target)) return;
    openInvitation();
  });

  againBtn?.addEventListener('click', () => {
    opened = false;
    document.body.classList.remove('opened');
    sections.forEach((s) => s.classList.remove('on'));
    activeStop = -1; targetT = 0; curT = 0;
    if (introEl) {
      introEl.classList.remove('open');
      // Restart the choreographed silk intro animations cleanly
      const stage = introEl.querySelector('.intro-stage');
      if (stage) {
        const clone = stage.cloneNode(true);
        stage.replaceWith(clone);
        clone.querySelector('#enterBtn')?.addEventListener('click', openInvitation);
      }
    }
  });

  /* =========================================================
     9. MAIN 60FPS RENDER LOOP
     ========================================================= */
  // Subtle volumetric golden morning sunbeams with soft feathered edges (zero hard rectangular lines!)
  const sunbeamTex = makeTex(128, 256, (g, w, h) => {
    const gr = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.5);
    gr.addColorStop(0, 'rgba(255,242,190,0.52)');
    gr.addColorStop(0.55, 'rgba(255,236,168,0.18)');
    gr.addColorStop(1, 'rgba(255,236,168,0.0)');
    g.save();
    g.scale(1, h / w);
    g.fillStyle = gr;
    g.fillRect(0, 0, w, w);
    g.restore();
  });
  const sunbeamMat = new THREE.MeshBasicMaterial({
    map: sunbeamTex, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
  });
  [[-12, -24], [14, -92], [-10, -162], [12, -226]].forEach(([bx, bz], idx) => {
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(18, 48), sunbeamMat);
    beam.position.set(bx, 22, bz);
    beam.rotation.z = -0.26;
    beam.rotation.y = (idx % 2 === 0 ? 0.3 : -0.3);
    scene.add(beam);
  });

  const clock = new THREE.Clock();
  const posTmp = new THREE.Vector3();
  const lookTmp = new THREE.Vector3();
  let smoothMX = 0, smoothMY = 0, lastT = performance.now();

  const animate = () => {
    requestAnimationFrame(animate);
    if (document.hidden) { lastT = performance.now(); return; }
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - lastT) * 0.001));
    lastT = now;
    const elapsed = clock.getElapsedTime();

    // Frame-rate-independent exponential smoothing (slow, cinematic royal glide on 60Hz, 90Hz & 120Hz screens!)
    const lerpSpeed = reduced ? 10.0 : 1.35;
    curT += (targetT - curT) * (1 - Math.exp(-lerpSpeed * dt));
    const u = Math.max(0, Math.min(1, curT / (TOTAL_STOPS - 1)));

    camCurve.getPoint(u, posTmp);
    lookCurve.getPoint(u, lookTmp);

    // On portrait mobile, keep camera cleanly past the Cocktail pavilion (z=-342) and gently lift angle so BOTH Bride & Groom fit unobstructed!
    if (camera.aspect < 0.85) {
      const wedAmt = Math.max(0, 1 - Math.abs(curT - 8) * 1.4);
      posTmp.z -= wedAmt * 3.5;
      posTmp.y += wedAmt * 1.1;
      lookTmp.y -= wedAmt * 0.4;
    }

    // Smoothly damped virtual 3D camera look-around (cinematic parallax without jitter!)
    const mDamp = 1 - Math.exp(-4.5 * dt);
    smoothMX += (mouseX - smoothMX) * mDamp;
    smoothMY += (mouseY - smoothMY) * mDamp;

    const orbitAmt = Math.max(0, 1 - Math.abs(curT - MAP_STOP) * 1.4);
    posTmp.x += Math.sin(elapsed * 0.24) * (0.45 + orbitAmt * 9.0) + smoothMX * 2.3;
    posTmp.y += Math.cos(elapsed * 0.38) * 0.22 - smoothMY * 0.95;
    lookTmp.x += smoothMX * 1.1;
    lookTmp.y -= smoothMY * 0.45;

    camera.position.copy(posTmp);
    camera.lookAt(lookTmp);

    skyMat.uniforms.uTime.value = elapsed;
    lerpSky(curT);

    // Organic flickering firelight on real 3D PointLights
    for (let p = 0; p < warmLights.length; p++) {
      const pl = warmLights[p];
      const base = pl.userData.targetIntensity || 1.0;
      pl.intensity = base * (0.94 + Math.sin(elapsed * 4.8 + p * 2.1) * 0.06);
    }

    for (let i = 0; i < thoranamArches.length; i++) {
      thoranamArches[i].rotation.z = Math.sin(elapsed * 1.2 + i * 1.4) * 0.025;
    }
    for (let i = 0; i < peacocks.length; i++) {
      peacocks[i].rotation.z = Math.sin(elapsed * 1.4 + i * 2.1) * 0.018;
    }
    for (let i = 0; i < diyaGlows.length; i++) {
      const b = diyaGlows[i].userData.baseScale || 2.0;
      const s = b * (0.9 + Math.sin(elapsed * 5.2 + i * 1.9) * 0.14);
      diyaGlows[i].scale.set(s, s, 1);
    }

    if (PETAL_N > 0 && pMat.opacity > 0.01) {
      const arr = pGeo.attributes.position.array;
      for (let i = 0; i < PETAL_N; i++) {
        arr[i * 3 + 1] -= pVel[i].vy;
        arr[i * 3]     += Math.sin(elapsed * 1.1 + pVel[i].ph) * 0.028;
        if (arr[i * 3 + 1] < 0.2) arr[i * 3 + 1] = 30 + Math.random() * 6;
      }
      pGeo.attributes.position.needsUpdate = true;
    }

    if (FIRE_N > 0 && fMat.opacity > 0.01) {
      const arr = fGeo.attributes.position.array;
      for (let i = 0; i < FIRE_N; i++) {
        arr[i * 3 + 1] += 0.024 + (i % 4) * 0.008;
        arr[i * 3]     += Math.sin(elapsed * 0.8 + i) * 0.022;
        if (arr[i * 3 + 1] > 40) arr[i * 3 + 1] = 1.2;
      }
      fGeo.attributes.position.needsUpdate = true;
    }

    if (lanterns.length > 0 && lanternBodyMat.opacity > 0.01) {
      for (let l = 0; l < lanterns.length; l++) {
        const lg = lanterns[l];
        lg.position.y += lg.userData.speed;
        lg.position.x += Math.sin(elapsed * 0.55 + lg.userData.ph) * 0.018;
        if (lg.position.y > 54) lg.position.y = 5;
      }
    }

    if (opened) {
      const nearest = Math.round(curT);
      if (Math.abs(curT - nearest) < 0.42) setActiveStop(nearest);
      if (activeStop === MAP_STOP) updatePins();
    }

    renderer.render(scene, camera);
  };
  animate();

  window.addEventListener('resize', () => {
    updateCameraFov();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }, { passive: true });

  /* =========================================================
     10. COUNTDOWN, SAVE-THE-DATES (.ICS) & RSVP
     ========================================================= */
  const targetMs = Date.parse('2027-03-10T22:52:00-06:00');
  const uEls = {
    d: document.querySelector('[data-u="d"]'),
    h: document.querySelector('[data-u="h"]'),
    m: document.querySelector('[data-u="m"]'),
    s: document.querySelector('[data-u="s"]')
  };
  const pad = (n, l = 2) => String(Math.max(0, n)).padStart(l, '0');
  const tick = () => {
    const diff = Math.max(0, targetMs - Date.now());
    if (uEls.d) uEls.d.textContent = pad(Math.floor(diff / 86400000), 2);
    if (uEls.h) uEls.h.textContent = pad(Math.floor((diff % 86400000) / 3600000));
    if (uEls.m) uEls.m.textContent = pad(Math.floor((diff % 3600000) / 60000));
    if (uEls.s) uEls.s.textContent = pad(Math.floor((diff % 60000) / 1000));
  };
  tick();
  setInterval(tick, 1000);

  document.getElementById('icsBtn')?.addEventListener('click', () => {
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Sumya Web Studio//Bhavya & Revanth//EN',
      'BEGIN:VEVENT', 'UID:bhavya-revanth-day1@sumyawebstudio',
      'DTSTART:20270309T140000Z', 'DTEND:20270310T050000Z',
      'SUMMARY:Bhavya & Revanth — Haldi, Pelli Koduku & Kuthuru, Mehendi & Cocktail',
      'DESCRIPTION:Haldi 8:00 AM · Pelli Koduku 9:00 AM · Pelli Kuthuru 10:00 AM · Mehendi 6:00 PM · Cocktail 8:00 PM. Map: https://maps.app.goo.gl/GuwTd2s8J4xqadCDA?g_st=ic',
      'LOCATION:https://maps.app.goo.gl/GuwTd2s8J4xqadCDA?g_st=ic', 'END:VEVENT',
      'BEGIN:VEVENT', 'UID:bhavya-revanth-wedding@sumyawebstudio',
      'DTSTART:20270311T010000Z', 'DTEND:20270311T070000Z',
      'SUMMARY:Bhavya weds Revanth — Dinner & Subha Muhurtham',
      'DESCRIPTION:Dinner 7:00 PM onwards · Subha Muhurtham 10:52 PM CST. Map: https://maps.app.goo.gl/vZRioXQXdYdwp87L9?g_st=ic',
      'LOCATION:https://maps.app.goo.gl/vZRioXQXdYdwp87L9?g_st=ic', 'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'Bhavya-and-Revanth-Wedding.ics'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  document.querySelectorAll('[data-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const out = document.getElementById(btn.dataset.for);
      if (!out) return;
      const cur = parseInt(out.textContent, 10) || 0;
      const min = btn.dataset.for === 'adults' ? 1 : 0;
      out.textContent = Math.min(12, Math.max(min, cur + parseInt(btn.dataset.step, 10)));
    });
  });

  const form = document.getElementById('form');
  const formMsg = document.getElementById('formMsg');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('r-name')?.value.trim();
    if (!name) {
      formMsg.textContent = 'Please share your name or family name.';
      document.getElementById('r-name')?.focus();
      return;
    }
    const yes = form.querySelector('input[name="attend"]:checked')?.value === 'yes';
    form.innerHTML = `
      <div class="rsvp-done">
        <p class="tel">ధన్యవాదాలు</p>
        <h3>Thank you, ${name.replace(/[<>&"]/g, '')}!</h3>
        <p class="note">${yes
          ? 'We cannot wait to celebrate with you on 9 & 10 March 2027.'
          : 'Thank you for your warm blessings — you will be dearly missed!'}</p>
      </div>
    `;
  });
})();
