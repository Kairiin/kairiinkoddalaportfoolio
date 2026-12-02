import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const W = 1920, H = 1200;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.7;
const camera = new THREE.PerspectiveCamera(30, W / H, 0.1, 100);

const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(-4, 8, 5); sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096); sun.shadow.radius = 9; sun.shadow.bias = -0.0004;
Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 30 });
scene.add(sun, new THREE.AmbientLight(0xffffff, 0.35));

const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.22 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.closePath(); };

// canvas -> screen texture with bezel; top-aligned "cover" crop of the screenshot
function screenTex(img, w, h, { bezel, radius, notch }) {
  const s = 1024 / Math.max(w, h), cw = Math.round(w * s), ch = Math.round(h * s);
  const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
  const c = cv.getContext('2d');
  c.fillStyle = '#0a0a0b'; rr(c, 0, 0, cw, ch, radius * s); c.fill();
  const b = bezel * s, ix = b, iy = b, iw = cw - 2 * b, ih = ch - 2 * b;
  c.save(); rr(c, ix, iy, iw, ih, Math.max(radius - bezel, 0.01) * s); c.clip();
  const k = Math.max(iw / img.width, ih / img.height);
  const dw = img.width * k, dh = img.height * k;
  c.drawImage(img, ix + (iw - dw) / 2, iy, dw, dh); c.restore();
  c.fillStyle = '#0a0a0b';
  if (notch === 'island') { rr(c, cw / 2 - 0.12 * s, iy + 0.035 * s, 0.24 * s, 0.07 * s, 0.035 * s); c.fill(); }
  if (notch === 'macbook') { rr(c, cw / 2 - 0.2 * s, 0, 0.4 * s, b + 0.05 * s, 0.05 * s); c.fill(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false });
}

const metal = (col, r = 0.35) => new THREE.MeshStandardMaterial({ color: col, metalness: 0.9, roughness: r });
const shadowed = m => { m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return m; };

function phone(img) {
  const w = 0.78, h = 1.62, d = 0.09, g = new THREE.Group();
  g.add(shadowed(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 6, 0.13), metal(0x2a2b2e, 0.3))));
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.012, h - 0.012), screenTex(img, w - 0.012, h - 0.012, { bezel: 0.028, radius: 0.12, notch: 'island' }));
  scr.position.z = d / 2 + 0.001; g.add(scr);
  return { obj: g, h };
}
function tablet(img) {
  const w = 2.3, h = 1.62, d = 0.07, g = new THREE.Group();
  g.add(shadowed(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 6, 0.1), metal(0xb9bbc0, 0.35))));
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.01, h - 0.01), screenTex(img, w - 0.01, h - 0.01, { bezel: 0.07, radius: 0.1 }));
  scr.position.z = d / 2 + 0.001; g.add(scr);
  return { obj: g, h };
}
function keyboardTex() {
  const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 1024; const c = cv.getContext('2d');
  c.fillStyle = '#9a9ca3'; c.fillRect(0, 0, 2048, 1024);
  c.fillStyle = '#111114'; rr(c, 90, 70, 1868, 560, 24); c.fill();
  c.fillStyle = '#2a2a2f';
  const rows = [14, 14, 14, 13, 12];
  rows.forEach((n, r) => { const kw = 1868 / 14.4, kh = 92; for (let i = 0; i < n; i++) { rr(c, 110 + i * kw + (r === 3 ? 20 : r === 4 ? 40 : 0), 90 + r * 104, kw - 12, kh, 9); c.fill(); } });
  rr(c, 560, 90 + 5 * 104 - 4, 820, 88, 9); c.fill();
  c.fillStyle = '#85878e'; rr(c, 670, 690, 710, 300, 22); c.fill();
  c.strokeStyle = '#7a7c83'; c.lineWidth = 3; c.stroke();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function laptop(img) {
  const w = 3.3, dep = 2.25, bt = 0.07, lh = 2.1, g = new THREE.Group();
  const al = metal(0xc9cacf, 0.32);
  const base = new THREE.Mesh(new RoundedBoxGeometry(w, bt, dep, 4, 0.03), al); base.position.y = bt / 2; g.add(shadowed(base));
  const deck = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, dep - 0.1), new THREE.MeshStandardMaterial({ map: keyboardTex(), metalness: 0.5, roughness: 0.5 }));
  deck.rotation.x = -Math.PI / 2; deck.position.y = bt + 0.001; g.add(deck);
  const hinge = new THREE.Group(); hinge.position.set(0, bt, -dep / 2 + 0.02); hinge.rotation.x = -0.27; g.add(hinge);
  const lid = new THREE.Mesh(new RoundedBoxGeometry(w, lh, 0.05, 4, 0.025), al); lid.position.y = lh / 2; hinge.add(shadowed(lid));
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.02, lh - 0.02), screenTex(img, w - 0.02, lh - 0.02, { bezel: 0.07, radius: 0.04, notch: 'macbook' }));
  scr.position.set(0, lh / 2, 0.0265); hinge.add(scr);
  return { obj: g, h: 0 };
}
function poster(img) {
  const s = 1.9, g = new THREE.Group();
  g.add(shadowed(new THREE.Mesh(new THREE.BoxGeometry(s + 0.12, s + 0.12, 0.05), new THREE.MeshStandardMaterial({ color: 0x1b1b1d, roughness: 0.6 }))));
  const t = new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; t.anisotropy = 8;
  const p = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
  p.position.z = 0.026; g.add(p);
  return { obj: g, h: s + 0.12 };
}
const makers = { phone, tablet, laptop, poster };

const mix = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t);

let root, cfg;
window.setup = async c => {
  cfg = c; if (root) scene.remove(root); root = new THREE.Group(); scene.add(root);
  const bg = mix(c.color, '#f5f3ef', c.tint ?? 0.45);
  scene.background = bg;
  for (const d of c.devices) {
    const img = await loadImg(d.img); const { obj, h } = makers[d.type](img);
    const holder = new THREE.Group(); // pivot at bottom edge for upright devices
    if (d.type === 'laptop') { holder.add(obj); }
    else { obj.position.y = h / 2; holder.add(obj); holder.rotation.x = -(d.lean ?? 0.1); }
    holder.position.set(...d.pos); holder.rotation.y = d.ry ?? 0; holder.scale.setScalar(d.scale ?? 1);
    root.add(holder);
  }
  window.render(0);
};
window.render = t => { // t in [0,1): gentle looping orbit
  const a = Math.sin(t * Math.PI * 2) * 0.16, r = cfg.dist ?? 12.5, cy = cfg.camY ?? 3.2;
  camera.position.set(Math.sin(a + (cfg.yaw ?? 0)) * r, cy, Math.cos(a + (cfg.yaw ?? 0)) * r);
  camera.lookAt(...(cfg.look ?? [0, 1.1, 0]));
  renderer.render(scene, camera);
};
window.ready = true;
