import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const W = 1920, H = 1200;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; // PCF honours light.shadow.radius -> soft penumbra
renderer.toneMapping = THREE.NeutralToneMapping; // keeps brand colours true (ACES washes them out)
renderer.toneMappingExposure = 1.0;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.03).texture;
scene.environmentIntensity = 0.75;
const camera = new THREE.PerspectiveCamera(28, W / H, 0.1, 100);

const SUN = new THREE.Vector3(-6, 9, 7);
const sun = new THREE.DirectionalLight(0xfff4e6, 2.6);
sun.position.copy(SUN); sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096); sun.shadow.radius = 7; sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.02;
Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 45 });
scene.add(sun, new THREE.HemisphereLight(0xffffff, 0xcfd3d8, 0.55));

// invisible "window" that only casts shadow: architectural light patches like a real studio shoot
const gobo = new THREE.Group();
{
  const m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  const bar = (w, h, x, y) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.1), m); b.position.set(x, y, 0); b.castShadow = true; gobo.add(b); };
  bar(16, 30, -15.5, 0); bar(16, 30, 15.5, 0); bar(40, 8, 0, 9.4); bar(40, 8, 0, -8.6);
  bar(0.5, 10.4, 3.6, 0.4); bar(14, 0.4, 0, -2.2);
  gobo.position.copy(SUN).multiplyScalar(0.6); gobo.lookAt(0, 0, 0);
}

const room = new THREE.Group(); scene.add(room);
const matte = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, metalness: 0 });
let floor, wall;

const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('img ' + src)); i.src = src; });
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.closePath(); };
const tex = cv => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; };

// screen = black bezel + top-aligned "cover" crop of the screenshot, plus a faint glass glare
function screen(img, w, h, { bezel, radius, notch }) {
  const s = 1400 / Math.max(w, h), cw = Math.round(w * s), ch = Math.round(h * s);
  const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
  const c = cv.getContext('2d');
  c.fillStyle = '#08080a'; rr(c, 0, 0, cw, ch, radius * s); c.fill();
  const b = bezel * s, iw = cw - 2 * b, ih = ch - 2 * b;
  c.save(); rr(c, b, b, iw, ih, Math.max(radius - bezel, 0.01) * s); c.clip();
  const k = Math.max(iw / img.width, ih / img.height), dw = img.width * k, dh = img.height * k;
  c.imageSmoothingQuality = 'high'; c.drawImage(img, b + (iw - dw) / 2, b, dw, dh); c.restore();
  c.fillStyle = '#08080a';
  if (notch === 'island') { rr(c, cw / 2 - 0.12 * s, b + 0.035 * s, 0.24 * s, 0.07 * s, 0.035 * s); c.fill(); }
  if (notch === 'macbook') { rr(c, cw / 2 - 0.2 * s, 0, 0.4 * s, b + 0.04 * s, 0.05 * s); c.fill(); }
  const g = new THREE.Group();
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, toneMapped: false }));
  g.add(face);
  const gc = document.createElement('canvas'); gc.width = gc.height = 256; const x = gc.getContext('2d');
  const gr = x.createLinearGradient(0, 0, 256, 256);
  gr.addColorStop(0, 'rgba(255,255,255,0.0)'); gr.addColorStop(0.38, 'rgba(255,255,255,0.0)');
  gr.addColorStop(0.5, 'rgba(255,255,255,0.10)'); gr.addColorStop(0.62, 'rgba(255,255,255,0.0)'); gr.addColorStop(1, 'rgba(255,255,255,0.03)');
  x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
  const glare = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, depthWrite: false, toneMapped: false }));
  glare.position.z = 0.0008; g.add(glare);
  return g;
}

const metal = (col, r = 0.3) => new THREE.MeshPhysicalMaterial({ color: col, metalness: 1, roughness: r, clearcoat: 0.3, clearcoatRoughness: 0.4 });
const shadowed = m => { m.traverse(o => { if (o.isMesh && !o.material.colorWrite === false) { o.castShadow = true; o.receiveShadow = true; } }); return m; };
const box = (w, h, d, r, mat) => { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 5, r), mat); m.castShadow = m.receiveShadow = true; return m; };

function phone(img, o) {
  const w = 0.78, h = 1.62, d = 0.09, g = new THREE.Group();
  const body = metal(0x2d2d30, 0.28);
  g.add(box(w, h, d, 0.13, body));
  for (const [y, hh] of [[0.32, 0.2], [0.05, 0.12], [-0.12, 0.12]]) { const b = box(0.02, hh, 0.05, 0.01, body); b.position.set(-w / 2 - 0.004, y, 0); g.add(b); }
  const pb = box(0.02, 0.28, 0.05, 0.01, body); pb.position.set(w / 2 + 0.004, 0.2, 0); g.add(pb);
  const scr = screen(img, w - 0.014, h - 0.014, { bezel: 0.03, radius: 0.12, notch: o.notch === false ? null : 'island' });
  scr.position.z = d / 2 + 0.001; g.add(scr);
  return { obj: g, h, w, d };
}
function tablet(img, o) {
  const w = o.portrait ? 1.62 : 2.3, h = o.portrait ? 2.3 : 1.62, d = 0.07, g = new THREE.Group();
  g.add(box(w, h, d, 0.1, metal(0xc4c6cb, 0.3)));
  const scr = screen(img, w - 0.012, h - 0.012, { bezel: 0.075, radius: 0.1 });
  scr.position.z = d / 2 + 0.001; g.add(scr);
  return { obj: g, h, w, d };
}
function keyboardTex() {
  const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 1024; const c = cv.getContext('2d');
  c.fillStyle = '#6f7177'; c.fillRect(0, 0, 2048, 1024);
  c.fillStyle = '#0c0c0e'; rr(c, 90, 70, 1868, 580, 26); c.fill();
  c.fillStyle = '#26262b';
  [14, 14, 14, 13, 12].forEach((n, r) => { const kw = 1868 / 14.4; for (let i = 0; i < n; i++) { rr(c, 112 + i * kw + (r === 3 ? 22 : r === 4 ? 44 : 0), 92 + r * 106, kw - 12, 94, 10); c.fill(); } });
  rr(c, 560, 92 + 5 * 106, 820, 90, 10); c.fill();
  c.fillStyle = '#65676d'; rr(c, 670, 700, 710, 290, 22); c.fill(); c.strokeStyle = '#575a60'; c.lineWidth = 3; c.stroke();
  const t = tex(cv); return t;
}
function laptop(img) {
  const w = 3.3, dep = 2.25, bt = 0.07, lh = 2.1, g = new THREE.Group();
  const al = metal(0x7e8087, 0.34);
  const base = box(w, bt, dep, 0.03, al); base.position.y = bt / 2; g.add(base);
  const deck = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, dep - 0.1), new THREE.MeshStandardMaterial({ map: keyboardTex(), metalness: 0.4, roughness: 0.55 }));
  deck.rotation.x = -Math.PI / 2; deck.position.y = bt + 0.001; deck.receiveShadow = true; g.add(deck);
  const hinge = new THREE.Group(); hinge.position.set(0, bt, -dep / 2 + 0.02); hinge.rotation.x = -0.27; g.add(hinge);
  const lid = box(w, lh, 0.05, 0.025, al); lid.position.y = lh / 2; hinge.add(lid);
  const scr = screen(img, w - 0.02, lh - 0.02, { bezel: 0.075, radius: 0.04, notch: 'macbook' });
  scr.position.set(0, lh / 2, 0.0265); hinge.add(scr);
  return { obj: g, h: 0, w, d: dep };
}
// framed print with white passepartout; aspect follows the picture
function print(img) {
  const hh = 2.4, ww = hh * img.width / img.height, m = 0.16, f = 0.05, g = new THREE.Group();
  g.add(box(ww + 2 * m + 2 * f, hh + 2 * m + 2 * f, 0.07, 0.01, new THREE.MeshStandardMaterial({ color: 0xe9e4da, roughness: 0.55 })));
  const mat = new THREE.Mesh(new THREE.PlaneGeometry(ww + 2 * m, hh + 2 * m), new THREE.MeshStandardMaterial({ color: 0xfbfaf7, roughness: 0.9 }));
  mat.position.z = 0.036; mat.receiveShadow = true; g.add(mat);
  const t = new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.needsUpdate = true;
  const p = new THREE.Mesh(new THREE.PlaneGeometry(ww, hh), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); p.position.z = 0.0365; g.add(p);
  return { obj: g, h: hh + 2 * m + 2 * f, w: ww + 2 * m + 2 * f, d: 0.07 };
}
const makers = { phone, tablet, laptop, print };

function blob(w, d, op) { // soft contact shadow under a footprint
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, `rgba(0,0,0,${op})`); gr.addColorStop(0.55, `rgba(0,0,0,${op * 0.35})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.004; return m;
}
const mix = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t);

let root, cfg;
window.setup = async c => {
  cfg = c;
  if (root) scene.remove(root); root = new THREE.Group(); scene.add(root);
  room.clear();
  const wallCol = mix(c.color, '#f4f2ee', c.tint ?? 0.5), floorCol = wallCol.clone().multiplyScalar(0.94);
  scene.background = wallCol;
  floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), matte(floorCol)); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; room.add(floor);
  if (c.mode !== 'flat') { wall = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), matte(wallCol)); wall.position.set(0, 20, c.wallZ ?? -3.4); wall.receiveShadow = true; room.add(wall); }
  if (c.window) scene.add(gobo); else scene.remove(gobo);
  for (const d of c.devices) {
    const img = await loadImg(d.img); const { obj, h, w, d: dep } = makers[d.type](img, d);
    const sc = d.scale ?? 1, holder = new THREE.Group();
    if (c.mode === 'flat') { // lying on the table, seen from above
      obj.rotation.x = -Math.PI / 2; obj.position.y = dep / 2; holder.add(obj);
      holder.position.set(d.pos[0], 0, d.pos[2]); holder.rotation.y = d.ry ?? 0; holder.scale.setScalar(sc);
      const b = blob(w * 1.5, h * 1.35, 0.5); b.position.y = 0.003; holder.add(b);
    } else {
      if (d.type === 'laptop') holder.add(obj); else { obj.position.y = h / 2; const lean = new THREE.Group(); lean.add(obj); lean.rotation.x = -(d.lean ?? 0.1); holder.add(lean); }
      holder.position.set(d.pos[0], 0, d.pos[2]); holder.rotation.y = d.ry ?? 0; holder.scale.setScalar(sc);
      const b = blob(w * 1.35, d.type === 'laptop' ? dep * 1.25 : 0.9, d.type === 'laptop' ? 0.55 : 0.6); holder.add(b);
    }
    root.add(holder);
  }
  window.render(0);
};
window.render = t => { // t in [0,1): gentle looping orbit
  const cam = cfg.cam, a = Math.sin(t * Math.PI * 2) * (cfg.sway ?? 0.14) + (cam.yaw ?? 0);
  camera.position.set(Math.sin(a) * cam.dist + (cam.x ?? 0), cam.y, Math.cos(a) * cam.dist);
  camera.lookAt(...cam.look);
  renderer.render(scene, camera);
};
window.ready = true;

// browser preview: index.html?scene=olly  (add &t=0.25 to move the camera, &list to see names)
const q = new URLSearchParams(location.search);
if (q.has('scene') || q.has('list')) {
  const { scenes } = await import('./scenes.js');
  if (q.has('list')) document.body.insertAdjacentHTML('afterbegin', '<p style="font:16px sans-serif;padding:20px">' + Object.keys(scenes).map(n => `<a href="?scene=${n}">${n}</a>`).join(' · ') + '</p>');
  else { await window.setup(scenes[q.get('scene')]); window.render(+(q.get('t') ?? 0)); }
}
