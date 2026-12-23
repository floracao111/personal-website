/* ==========================================================================
   BACKDROP — a moving 3D colour gradient behind the homepage and About, leaning towards the mouse.
   Uses ShaderGradient (github.com/ruucm/shadergradient, MIT), which runs on React and
   three.js; they load from esm.sh after the page itself, so the covers never wait for it.
   If anything fails to load, the page simply stays white.
   Tuning: open the homepage with ?tune (e.g. localhost:4321/?tune) for a panel with the
   same controls as ShaderGradient's own customizer. "Copy settings" puts them on the
   clipboard, to paste into DEFAULTS below.
   ========================================================================== */

// Flora's sand, tuned in ?tune on 8 Dec 2026; every preset starts from this
const BASE = {
  preset: 'sand',
  type: 'waterPlane', //   plane | sphere | waterPlane
  wireframe: 'off',
  color1: '#f5f5f5',
  color2: '#f6f2ef',
  color3: '#d0c4b9',
  animate: 'on',
  uSpeed: 0.24,
  uStrength: 2.3,
  uDensity: 1.4,
  uFrequency: 1.9,
  uAmplitude: 0.6,
  cAzimuthAngle: 180,
  cPolarAngle: 90,
  cDistance: 3.6,
  cameraZoom: 1,
  positionX: -1.1,
  positionY: -0.9,
  positionZ: -1,
  rotationX: 0,
  rotationY: 10,
  rotationZ: 38,
  lightType: '3d', //      3d | env
  brightness: 1.05,
  envPreset: 'lobby', //   city | dawn | lobby (with env light)
  reflection: 0.05,
  grain: 'on',
  strength: 0.5, //        how strongly the whole background shows (0 … 1)
  pixel: 1, //             drawing resolution: below 1 the picture turns into visible square pixels
  follow: 2.25, //         how far it leans towards the mouse (0 = not at all)
};

// looks to flip between in the panel; each changes only what it lists
// camera setups the new presets share
const PLANE = { type: 'plane', cAzimuthAngle: 180, cPolarAngle: 90, cDistance: 3.6, cameraZoom: 1,
  positionX: -1.4, positionY: 0, positionZ: 0, rotationX: 0, rotationY: 10, rotationZ: 50, uAmplitude: 1, uFrequency: 5.5 };
const WATER = { type: 'waterPlane', cAzimuthAngle: 180, cPolarAngle: 115, cDistance: 3.9, cameraZoom: 1,
  positionX: -0.5, positionY: 0.1, positionZ: 0, rotationX: 0, rotationY: 0, rotationZ: 235, uAmplitude: 0, uFrequency: 5.5 };
const ORB = { type: 'sphere', cAzimuthAngle: 250, cPolarAngle: 140, cDistance: 1.5, cameraZoom: 12.5,
  positionX: 0, positionY: 0, positionZ: 0, rotationX: 0, rotationY: 0, rotationZ: 140, uAmplitude: 7, uFrequency: 5.5 };

const PRESETS = {
  sand: {},
  grey: { // the pale grey from earlier
    color1: '#e5e2e0', color2: '#ffffff', color3: '#ffffff',
    uSpeed: 0.32, uStrength: 2.4, uDensity: 0.9, uFrequency: 2.4, uAmplitude: 0.7,
    cDistance: 2.4, cameraZoom: 0.1, positionX: 0.2, positionY: 1, positionZ: 1.3, rotationY: 0, rotationZ: 56,
    reflection: 0.02, strength: 0.5, follow: 2.5,
  },
  sandGlow: { // the glow's shape, grain and square grid in Flora's sand colours, blobs a little smaller
    type: 'waterPlane', color1: '#f5f5f5', color2: '#f6f2ef', color3: '#d0c4b9',
    uSpeed: 0.15, uStrength: 2.4, uDensity: 1.5, uFrequency: 5.5, uAmplitude: 0,
    cAzimuthAngle: 180, cPolarAngle: 115, cDistance: 3.9, cameraZoom: 1,
    positionX: -0.5, positionY: 0.1, positionZ: 0, rotationX: 0, rotationY: 0, rotationZ: 235,
    lightType: '3d', brightness: 1.05, reflection: 0.05, grain: 'on', strength: 0.5, pixel: 0.5,
  },
  glow: { // lime, mint and blue rising out of black, heavy grain on a visible square grid
    type: 'waterPlane', color1: '#c8ff4a', color2: '#2a6bff', color3: '#000000',
    uSpeed: 0.15, uStrength: 2.4, uDensity: 1.1, uFrequency: 5.5, uAmplitude: 0,
    cAzimuthAngle: 180, cPolarAngle: 115, cDistance: 3.9, cameraZoom: 1,
    positionX: -0.5, positionY: 0.1, positionZ: 0, rotationX: 0, rotationY: 0, rotationZ: 235,
    lightType: '3d', brightness: 0.95, reflection: 0.1, grain: 'on', strength: 1, follow: 1.5, pixel: 0.5,
  },
  indigo: { // Flora's mix: halo's swirl in muted slate-indigo, greige and pale lilac-grey, a little closer in
    ...PLANE, color1: '#313354', color2: '#c9bbab', color3: '#cbcdd7',
    uSpeed: 0.35, uStrength: 2.6, uDensity: 1, uFrequency: 5.5, uAmplitude: 1, cameraZoom: 2.3,
    lightType: '3d', brightness: 1.2, envPreset: 'city', reflection: 0.1, grain: 'on', strength: 1, pixel: 1.45, follow: 2.45 },
  // quiet: pale, soft, low colour
  fog: { ...WATER, color1: '#e9ebee', color2: '#ffffff', color3: '#d5d9df', uSpeed: 0.15, uStrength: 2.2, uDensity: 1.2,
    brightness: 1.1, reflection: 0.05, grain: 'on', strength: 0.7, follow: 2 },
  paper: { ...PLANE, color1: '#f3efe8', color2: '#ffffff', color3: '#e4ddd2', uSpeed: 0.1, uStrength: 1.6, uDensity: 1,
    brightness: 1.1, reflection: 0.02, grain: 'on', strength: 0.8, follow: 1.5 },
  moonlight: { ...WATER, color1: '#dfe5f0', color2: '#ffffff', color3: '#b9c3d6', uSpeed: 0.12, uStrength: 2.6, uDensity: 1.3,
    brightness: 1.05, reflection: 0.08, grain: 'on', strength: 0.6, follow: 2 },
  sage: { ...PLANE, color1: '#e3e8df', color2: '#fbfcf9', color3: '#c4cdbd', uSpeed: 0.12, uStrength: 2.4, uDensity: 1.2,
    brightness: 1.1, reflection: 0.05, grain: 'on', strength: 0.55, follow: 1.5 },
  lilac: { ...WATER, color1: '#ebe6f2', color2: '#ffffff', color3: '#cfc6de', uSpeed: 0.15, uStrength: 2.3, uDensity: 1.3,
    brightness: 1.08, reflection: 0.05, grain: 'on', strength: 0.55, follow: 2 },
  dune: { ...PLANE, color1: '#d8b48a', color2: '#f4e7d3', color3: '#b88a5e', uSpeed: 0.08, uStrength: 2.2, uDensity: 1.1, uFrequency: 1.6, uAmplitude: 0.6,
    positionX: -1.2, rotationZ: 38, brightness: 1.15, reflection: 0.05, grain: 'on', strength: 0.3, follow: 1.5 },
  dusk: { ...PLANE, color1: '#eaa982', color2: '#f8dccb', color3: '#b97a6c', uSpeed: 0.08, uStrength: 2.6, uDensity: 1.2, uFrequency: 2, uAmplitude: 0.8,
    positionX: -1.2, rotationZ: 44, brightness: 1.1, reflection: 0.05, grain: 'on', strength: 0.35, follow: 1.5 },
  pixelSand: { ...WATER, color1: '#efe6da', color2: '#fbf7f1', color3: '#cdbba5', uSpeed: 0.12, uStrength: 2.4, uDensity: 1.4,
    brightness: 1.05, reflection: 0.05, grain: 'on', strength: 0.6, follow: 2, pixel: 0.3 },
  // bold: dark, grainy, sci-fi
  graphite: { ...WATER, color1: '#8a8d93', color2: '#d9dbde', color3: '#1b1c1f', uSpeed: 0.15, uStrength: 2.4, uDensity: 1.2,
    brightness: 0.9, reflection: 0.1, grain: 'on', strength: 1, follow: 1.5, pixel: 0.6 },
  ink: { ...WATER, color1: '#ffffff', color2: '#7a7a7a', color3: '#000000', uSpeed: 0.12, uStrength: 2.6, uDensity: 1.1,
    brightness: 0.95, reflection: 0.1, grain: 'on', strength: 1, follow: 1.5, pixel: 0.5 },
  chrome: { ...PLANE, color1: '#c9ccd1', color2: '#ffffff', color3: '#5d6168', uSpeed: 0.15, uStrength: 3.2, uDensity: 1.4,
    lightType: 'env', envPreset: 'city', brightness: 1.1, reflection: 0.6, grain: 'off', strength: 1, follow: 1.5 },
  pearl: { ...ORB, color1: '#e9e8ee', color2: '#a9a4b8', color3: '#ffffff', uSpeed: 0.2, uStrength: 0.4, uDensity: 0.8,
    brightness: 1.1, reflection: 0.5, grain: 'on', strength: 1, follow: 1 },
  aurora: { ...WATER, color1: '#5cf2c8', color2: '#7a3cff', color3: '#000000', uSpeed: 0.15, uStrength: 2.4, uDensity: 1.1,
    brightness: 0.95, reflection: 0.1, grain: 'on', strength: 1, follow: 1.5, pixel: 0.5 },
  ember: { ...WATER, color1: '#ffb347', color2: '#c2240c', color3: '#000000', uSpeed: 0.15, uStrength: 2.4, uDensity: 1.1,
    brightness: 0.95, reflection: 0.1, grain: 'on', strength: 1, follow: 1.5, pixel: 0.5 },
  deepSea: { ...WATER, color1: '#3fd0d4', color2: '#0b2a6f', color3: '#02040a', uSpeed: 0.12, uStrength: 2.6, uDensity: 1.2,
    brightness: 1, reflection: 0.1, grain: 'on', strength: 1, follow: 1.5 },
  // ShaderGradient's own presets (packages/shadergradient/src/presets.ts)
  halo: { type: 'plane', uAmplitude: 1, uDensity: 1.3, uSpeed: 0.4, uStrength: 4, uFrequency: 5.5, brightness: 1.2, cAzimuthAngle: 180, cDistance: 3.6, cPolarAngle: 90, cameraZoom: 1, color1: '#ff5005', color2: '#dbba95', color3: '#d0bce1', envPreset: 'city', grain: 'on', lightType: '3d', positionX: -1.4, positionY: 0, positionZ: 0, reflection: 0.1, rotationX: 0, rotationY: 10, rotationZ: 50, wireframe: 'off', strength: 1, follow: 1, pixel: 1 },
  pensive: { type: 'sphere', brightness: 1.5, cAzimuthAngle: 250, cDistance: 1.5, cPolarAngle: 140, cameraZoom: 12.5, color1: '#809bd6', color2: '#910aff', color3: '#af38ff', envPreset: 'city', grain: 'on', lightType: '3d', positionX: 0, positionY: 0, positionZ: 0, reflection: 0.5, rotationX: 0, rotationY: 0, rotationZ: 140, uAmplitude: 7, uDensity: 0.8, uFrequency: 5.5, uSpeed: 0.3, uStrength: 0.4, wireframe: 'off', strength: 1, follow: 1, pixel: 1 },
  mint: { type: 'waterPlane', brightness: 1.2, cAzimuthAngle: 170, cDistance: 4.4, cPolarAngle: 70, cameraZoom: 1, color1: '#94ffd1', color2: '#6bf5ff', color3: '#ffffff', envPreset: 'city', grain: 'off', lightType: '3d', positionX: 0, positionY: 0.9, positionZ: -0.3, reflection: 0.1, rotationX: 45, rotationY: 0, rotationZ: 0, uAmplitude: 0, uDensity: 1.2, uFrequency: 0, uSpeed: 0.2, uStrength: 3.4, wireframe: 'off', strength: 1, follow: 1, pixel: 1 },
  interstella: { type: 'sphere', brightness: 0.8, cAzimuthAngle: 270, cDistance: 0.5, cPolarAngle: 180, cameraZoom: 15.1, color1: '#73bfc4', color2: '#ff810a', color3: '#8da0ce', envPreset: 'city', grain: 'on', lightType: 'env', positionX: -0.1, positionY: 0, positionZ: 0, reflection: 0.4, rotationX: 0, rotationY: 130, rotationZ: 70, uAmplitude: 3.2, uDensity: 0.8, uFrequency: 5.5, uSpeed: 0.3, uStrength: 0.3, wireframe: 'off', strength: 1, follow: 1, pixel: 1 },
  nightyNight: { type: 'waterPlane', brightness: 1, cAzimuthAngle: 180, cDistance: 2.8, cPolarAngle: 80, cameraZoom: 9.1, color1: '#606080', color2: '#8d7dca', color3: '#212121', envPreset: 'city', grain: 'on', lightType: '3d', positionX: 0, positionY: 0, positionZ: 0, reflection: 0.1, rotationX: 50, rotationY: 0, rotationZ: -60, uAmplitude: 0, uDensity: 1.5, uFrequency: 0, uSpeed: 0.3, uStrength: 1.5, wireframe: 'off', strength: 1, follow: 1, pixel: 1 },
  viola: { type: 'sphere', brightness: 1.1, cAzimuthAngle: 0, cDistance: 7.1, cPolarAngle: 140, cameraZoom: 17.3, color1: '#ffffff', color2: '#ffbb00', color3: '#0700ff', envPreset: 'city', grain: 'off', lightType: '3d', positionX: 0, positionY: 0, positionZ: 0, reflection: 0.1, rotationX: 0, rotationY: 0, rotationZ: 0, uAmplitude: 1.4, uDensity: 1.1, uSpeed: 0.1, uStrength: 1, uFrequency: 5.5, wireframe: 'off', strength: 1, follow: 1, pixel: 1 },
  universe: { type: 'waterPlane', brightness: 1.1, cAzimuthAngle: 180, cDistance: 3.9, cPolarAngle: 115, cameraZoom: 1, color1: '#5606ff', color2: '#fe8989', color3: '#000000', envPreset: 'city', grain: 'off', lightType: '3d', positionX: -0.5, positionY: 0.1, positionZ: 0, reflection: 0.1, rotationX: 0, rotationY: 0, rotationZ: 235, uAmplitude: 0, uDensity: 1.1, uSpeed: 0.1, uStrength: 2.4, uFrequency: 5.5, wireframe: 'off', strength: 1, follow: 1, pixel: 1 },
  sunset: { type: 'sphere', brightness: 1.5, cAzimuthAngle: 60, cDistance: 7.1, cPolarAngle: 90, cameraZoom: 15.3, color1: '#ff7a33', color2: '#33a0ff', color3: '#ffc53d', envPreset: 'dawn', grain: 'off', lightType: '3d', positionX: 0, positionY: -0.15, positionZ: 0, reflection: 0.1, rotationX: 0, rotationY: 0, rotationZ: 0, uAmplitude: 1.4, uDensity: 1.1, uSpeed: 0.1, uStrength: 0.4, uFrequency: 5.5, wireframe: 'off', strength: 1, follow: 1, pixel: 1 },
  mandarin: { type: 'waterPlane', brightness: 1.2, cAzimuthAngle: 180, cDistance: 2.4, cPolarAngle: 95, cameraZoom: 1, color1: '#ff6a1a', color2: '#c73c00', color3: '#fd4912', envPreset: 'city', grain: 'off', lightType: '3d', positionX: 0, positionY: -2.1, positionZ: 0, reflection: 0.1, rotationX: 0, rotationY: 0, rotationZ: 225, uAmplitude: 0, uDensity: 1.8, uSpeed: 0.2, uStrength: 3, uFrequency: 5.5, wireframe: 'off', strength: 1, follow: 1, pixel: 1 },
  cottonCandy: { type: 'waterPlane', brightness: 1.2, cAzimuthAngle: 180, cDistance: 2.9, cPolarAngle: 120, cameraZoom: 1, color1: '#ebedff', color2: '#f3f2f8', color3: '#dbf8ff', envPreset: 'city', grain: 'off', lightType: '3d', positionX: 0, positionY: 1.8, positionZ: 0, reflection: 0.1, rotationX: 0, rotationY: 0, rotationZ: -90, uAmplitude: 0, uDensity: 1, uSpeed: 0.3, uStrength: 3, uFrequency: 5.5, wireframe: 'off', strength: 1, follow: 1, pixel: 1 },
};


// the homepage and About open on this preset
const DEFAULTS = Object.assign({}, BASE, PRESETS.grey, { preset: 'grey' }); // Flora's pick: the pale grey

const CONTROLS = [
  ['Looks'],
  ['preset', 'Yours', ['grey', 'indigo', 'sand']],
  ['preset', 'Quiet', ['grey', 'sand', 'fog', 'paper', 'moonlight', 'sage', 'lilac', 'dune', 'dusk', 'pixelSand']],
  ['preset', 'Bold', ['glow', 'sandGlow', 'graphite', 'ink', 'chrome', 'pearl', 'aurora', 'ember', 'deepSea']],
  ['preset', 'ShaderGradient', ['halo', 'pensive', 'mint', 'interstella', 'nightyNight', 'viola', 'universe', 'sunset', 'mandarin', 'cottonCandy']],
  ['Shape'],
  ['type', 'Type', ['plane', 'sphere', 'waterPlane']],
  ['wireframe', 'Wireframe', ['off', 'on']],
  ['Colors'],
  ['color1', 'Color 1', 'color'],
  ['color2', 'Color 2', 'color'],
  ['color3', 'Color 3', 'color'],
  ['Motion'],
  ['animate', 'Animate', ['on', 'off']],
  ['uSpeed', 'Speed', 0, 2, 0.01],
  ['uStrength', 'Noise strength', 0, 10, 0.1],
  ['uDensity', 'Noise density', 0, 7, 0.1],
  ['uFrequency', 'Spiral frequency', 0, 10, 0.1],
  ['uAmplitude', 'Amplitude', 0, 7, 0.1],
  ['Camera'],
  ['cAzimuthAngle', 'Azimuth', 0, 360, 1],
  ['cPolarAngle', 'Polar', 0, 180, 1],
  ['cDistance', 'Distance', 0.5, 10, 0.1],
  ['cameraZoom', 'Zoom', 0.1, 30, 0.1],
  ['Position'],
  ['positionX', 'x', -5, 5, 0.1],
  ['positionY', 'y', -5, 5, 0.1],
  ['positionZ', 'z', -5, 5, 0.1],
  ['Rotation'],
  ['rotationX', 'x', 0, 360, 1],
  ['rotationY', 'y', 0, 360, 1],
  ['rotationZ', 'z', 0, 360, 1],
  ['Light'],
  ['lightType', 'Light', ['3d', 'env']],
  ['brightness', 'Brightness', 0.1, 3, 0.05],
  ['envPreset', 'Environment', ['city', 'dawn', 'lobby']],
  ['reflection', 'Reflection', 0, 1, 0.01],
  ['Finish'],
  ['grain', 'Grain', ['on', 'off']],
  ['pixel', 'Pixel size (lower = bigger squares)', 0.1, 1.5, 0.05],
  ['strength', 'Background strength', 0, 1, 0.01],
  ['follow', 'Mouse follow', 0, 3, 0.05],
];

const tuning = new URLSearchParams(location.search).has('tune');
const KEY = 'backdrop-gradient-tune-8'; // a new name, so your old tweaks don't hide the presets
let saved = {};
if (tuning) {
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { saved = {}; }
}
const S = Object.assign({}, DEFAULTS, saved);

// ?look=indigo (or any preset name) shows that preset instead of the default, for comparing.
// The tab remembers it, so clicking from Home to About keeps the same look.
let look = new URLSearchParams(location.search).get('look');
try {
  if (look) sessionStorage.setItem('backdrop-look', look);
  else look = sessionStorage.getItem('backdrop-look');
} catch (e) { /* private mode */ }
if (look && PRESETS[look] && !tuning) Object.assign(S, BASE, PRESETS[look], { preset: look });
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// What the background looks like, as a key: a remembered frame is only reused for the same look.
const keyFor = (o) => 'backdrop-frame:' + [o.type, o.color1, o.color2, o.color3, o.cameraZoom, o.rotationZ].join(',');

// The background shows at once: a remembered frame from the last visit with this look, or until
// there is one, a soft gradient in the look's own colours. The live gradient fades in over it.
const host = document.createElement('div');
host.className = 'backdrop';
host.setAttribute('aria-hidden', 'true');
host.style.setProperty('--strength', S.strength);
const still = document.createElement('div');
still.className = 'backdrop__still';
let remembered = null;
try { Object.keys(localStorage).filter((k) => k.startsWith('backdrop-still:')).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* private mode */ }
try { remembered = localStorage.getItem(keyFor(S)); } catch (e) { /* private mode */ }
still.style.backgroundImage = remembered
  ? `url(${remembered})`
  : `radial-gradient(120% 90% at 15% 10%, ${S.color2} 0%, ${S.color3} 45%, ${S.color1} 100%)`;
const live = document.createElement('div');
live.className = 'backdrop__live';
host.append(still, live);
document.body.prepend(host);

const R = '18.3.1';
const deps = `deps=react@${R},react-dom@${R},three@0.169.0,@react-three/fiber@8.17.10`;
const [{ default: React }, { createRoot }, { ShaderGradientCanvas, ShaderGradient }] = await Promise.all([
  import(`https://esm.sh/react@${R}`),
  import(`https://esm.sh/react-dom@${R}/client?${deps}`),
  import(`https://esm.sh/@shadergradient/react@2.4.20?${deps}`),
]);

const root = createRoot(live);
const seed = Math.random() * 40; // every visit starts somewhere new in the animation

/* ---------- Mouse: the gradient leans towards the pointer, eased ---------- */

const target = { x: 0, y: 0 }; // -1 … 1 from the middle of the window
const now = { x: 0, y: 0 };
if (!calm) {
  addEventListener('pointermove', (e) => {
    target.x = (e.clientX / innerWidth) * 2 - 1;
    target.y = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { target.x = 0; target.y = 0; });
}

function render() {
  const f = S.follow;
  host.style.setProperty('--strength', S.strength);
  root.render(
    React.createElement(
      ShaderGradientCanvas,
      { style: { position: 'absolute', inset: 0 }, pixelDensity: S.pixel, fov: 45, pointerEvents: 'none', preserveDrawingBuffer: true },
      React.createElement(ShaderGradient, {
        control: 'props',
        type: S.type,
        wireframe: S.wireframe === 'on',
        animate: calm ? 'off' : S.animate,
        uTime: seed,
        uSpeed: S.uSpeed,
        uStrength: S.uStrength,
        uDensity: S.uDensity,
        uFrequency: S.uFrequency,
        uAmplitude: S.uAmplitude,
        color1: S.color1,
        color2: S.color2,
        color3: S.color3,
        lightType: S.lightType,
        brightness: S.brightness,
        envPreset: S.envPreset,
        reflection: S.reflection,
        grain: S.grain,
        cAzimuthAngle: S.cAzimuthAngle,
        cPolarAngle: S.cPolarAngle,
        cDistance: S.cDistance,
        cameraZoom: S.cameraZoom,
        positionX: S.positionX + now.x * 0.15 * f,
        positionY: S.positionY - now.y * 0.2 * f,
        positionZ: S.positionZ,
        rotationX: S.rotationX + now.y * 8 * f, // up and down tip it
        rotationY: S.rotationY,
        rotationZ: S.rotationZ + now.x * 14 * f, // left and right turn it
        enableTransition: false,
      })
    )
  );
}

function followMouse() {
  const dx = target.x - now.x;
  const dy = target.y - now.y;
  if (S.follow && (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001)) {
    now.x += dx * 0.05; // about a second to catch up
    now.y += dy * 0.05;
    render();
  }
  requestAnimationFrame(followMouse);
}

render();
if (!calm) requestAnimationFrame(followMouse);
// once the live gradient has drawn, fade it in over the still picture
(function waitForFirstFrame(tries = 0) {
  if (live.querySelector('canvas') || tries > 120) {
    setTimeout(() => live.classList.add('is-on'), 250);
    setTimeout(rememberFrame, 1500);
    setInterval(rememberFrame, 8000);
  } else requestAnimationFrame(() => waitForFirstFrame(tries + 1));
})();

// keep a small, smooth copy of the current frame, so the next visit opens straight on this look.
// It is shrunk by halves, which averages the grain away: stretched back up it reads as soft
// colour, not as big rough specks. The live gradient brings the fine grain when it fades in.
function rememberFrame() {
  const gl = live.querySelector('canvas');
  if (!gl || !gl.width) return;
  let src = gl;
  let w = gl.width;
  let h = gl.height;
  while (w > 128) {
    w = Math.max(Math.round(w / 2), 1);
    h = Math.max(Math.round(h / 2), 1);
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    c.getContext('2d').drawImage(src, 0, 0, w, h);
    src = c;
  }
  try {
    localStorage.setItem(keyFor(S), src.toDataURL('image/png'));
  } catch (e) { /* storage full or private mode: the colour gradient still covers the first moment */ }
}


/* ---------- Tuning panel (only with ?tune) -------------------------------- */

if (tuning) {
  const panel = document.createElement('aside');
  panel.className = 'tune';
  panel.setAttribute('aria-label', 'Background settings');

  let html = '<div class="tune__head"><strong>Background</strong><button type="button" data-act="hide">Hide</button></div><div class="tune__body">';
  CONTROLS.forEach(([key, label, a, b, step]) => {
    if (!label) { html += `<p class="tune__group">${key}</p>`; return; }
    if (Array.isArray(a)) {
      html += `<div class="tune__row"><span>${label}</span><div class="tune__choices" data-key="${key}">${a
        .map((c) => `<button type="button" data-val="${c}">${c}</button>`).join('')}</div></div>`;
    } else if (a === 'color') {
      html += `<label class="tune__row tune__row--color"><input type="color" data-key="${key}" data-kind="color">
        <span>${label} <em data-out="${key}"></em></span></label>`;
    } else {
      html += `<label class="tune__row"><span>${label} <em data-out="${key}"></em></span>
        <input type="range" data-key="${key}" min="${a}" max="${b}" step="${step}"></label>`;
    }
  });
  html += `</div><div class="tune__foot">
    <button type="button" data-act="copy">Copy settings</button>
    <button type="button" data-act="random">Surprise me</button>
    <button type="button" data-act="reset">Reset</button></div>`;
  panel.innerHTML = html;

  const pill = document.createElement('button');
  pill.type = 'button';
  pill.className = 'tune-pill';
  pill.textContent = 'Background';
  pill.hidden = true;
  document.body.append(panel, pill);

  const fmt = (v) => (typeof v === 'string' ? v : Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/0$/, ''));
  const sync = () => {
    panel.querySelectorAll('input[data-key]').forEach((el) => {
      el.value = S[el.dataset.key];
      panel.querySelector(`[data-out="${el.dataset.key}"]`).textContent = fmt(S[el.dataset.key]);
    });
    panel.querySelectorAll('.tune__choices').forEach((box) => {
      box.querySelectorAll('button').forEach((btn) => btn.classList.toggle('is-on', S[box.dataset.key] === btn.dataset.val));
    });
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ }
  };
  sync();

  panel.addEventListener('input', (e) => {
    const el = e.target;
    const key = el.dataset.key;
    if (!key) return;
    S[key] = el.dataset.kind === 'color' ? el.value : +el.value;
    if (S.preset) { S.preset = ''; sync(); } // now your own mix
    panel.querySelector(`[data-out="${key}"]`).textContent = fmt(S[key]);
    render();
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (err) { /* private mode */ }
  });

  const hex = () => '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');

  panel.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const box = btn.closest('.tune__choices');
    if (box && box.dataset.key === 'preset') {
      Object.assign(S, BASE, PRESETS[btn.dataset.val], { preset: btn.dataset.val });
      sync(); render(); return;
    }
    if (box) { S[box.dataset.key] = btn.dataset.val; S.preset = ''; sync(); render(); return; }
    const act = btn.dataset.act;
    if (act === 'hide') { panel.hidden = true; pill.hidden = false; }
    if (act === 'reset') { Object.assign(S, DEFAULTS); sync(); render(); }
    if (act === 'random') { // new colours and a new swirl; the camera stays put so it still fills the window
      S.color1 = hex(); S.color2 = hex(); S.color3 = hex();
      S.uStrength = +(1 + Math.random() * 6).toFixed(1);
      S.uDensity = +(0.5 + Math.random() * 3).toFixed(1);
      S.uFrequency = +(Math.random() * 8).toFixed(1);
      S.rotationZ = Math.round(Math.random() * 360);
      sync(); render();
    }
    if (act === 'copy') {
      const text = JSON.stringify(S, null, 2);
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
        .then(() => { btn.textContent = 'Copied'; setTimeout(() => (btn.textContent = 'Copy settings'), 1400); })
        .catch(() => prompt('Copy these settings:', JSON.stringify(S)));
    }
  });
  pill.addEventListener('click', () => { panel.hidden = false; pill.hidden = true; });
}
