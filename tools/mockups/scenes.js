// Scene definitions shared by the browser preview (index.html?scene=name) and render.mjs
const I = n => '/public/img/' + n, S = n => '/tools/mockups/screens/' + n;

const stand = { dist: 11.5, y: 2.7, look: [0.2, 1.05, 0] };
export const scenes = {
  // phones lying on the table, shot from above at an angle (reference 1)
  'ole-valmis': { color: '#f2b2a4', tint: 0.55, mode: 'flat', sway: 0.06, cam: { dist: 6.5, y: 9.5, look: [0, 0, 0] }, devices: [
    { type: 'phone', img: S('ov-welcome.png'), pos: [-3.6, 0, 0.5], ry: 0.5, scale: 1.4, notch: false },
    { type: 'phone', img: S('ov-start.png'), pos: [-1.2, 0, -0.4], ry: 0.5, scale: 1.4, notch: false },
    { type: 'phone', img: S('ov-progress.png'), pos: [1.2, 0, 0.5], ry: 0.5, scale: 1.4, notch: false },
    { type: 'phone', img: S('ov-trashbag.png'), pos: [3.6, 0, -0.4], ry: 0.5, scale: 1.4, notch: false }] },
  // laptop in window light against a wall (reference 2)
  'transparent': { color: '#2f5d63', tint: 0.62, window: true, cam: stand, devices: [
    { type: 'laptop', img: I('tr/land.jpg'), pos: [-1.0, 0, -0.9], ry: 0.12, scale: 1.2 },
    { type: 'tablet', img: I('tr/tool.jpg'), pos: [3.3, 0, 1.1], ry: -0.3, scale: 0.9, lean: 0.14 }] },
  'olly': { color: '#f2c14e', tint: 0.5, window: true, cam: stand, devices: [
    { type: 'tablet', img: I('olly/after-compare.jpg'), pos: [-3.4, 0, 1.0], ry: 0.3, scale: 0.9, lean: 0.14 },
    { type: 'laptop', img: I('olly/after-home.jpg'), pos: [0.8, 0, -0.9], ry: -0.1, scale: 1.2 }] },
  'sheldcube': { color: '#c9dcc0', tint: 0.3, window: true, cam: stand, devices: [
    { type: 'laptop', img: I('sc/cards-after.jpg'), pos: [-1.1, 0, -0.9], ry: 0.1, scale: 1.2 },
    { type: 'tablet', img: I('sc/price-sheets.jpg'), pos: [3.4, 0, 1.0], ry: -0.28, scale: 0.9, lean: 0.14, portrait: true }] },
  'mta': { color: '#0b2540', tint: 0.72, window: true, cam: stand, devices: [
    { type: 'laptop', img: I('cs/mta-home.jpg'), pos: [-1.0, 0, -0.9], ry: 0.12, scale: 1.2 },
    { type: 'tablet', img: I('cs/mta-tree.jpg'), pos: [3.3, 0, 1.1], ry: -0.3, scale: 0.9, lean: 0.14 }] },
  // photo project: framed print + the two screens from the installation
  'mullast': { color: '#c9ad62', tint: 0.5, window: true, cam: stand, devices: [
    { type: 'print', img: I('mullast.jpg'), pos: [-1.2, 0, -1.6], ry: 0.1, scale: 1.1, lean: 0.07 },
    { type: 'phone', img: I('cs/ml-touch.jpg'), pos: [2.5, 0, 0.6], ry: -0.28, scale: 1.25 },
    { type: 'phone', img: I('cs/ml-walk.jpg'), pos: [3.9, 0, 0.1], ry: -0.4, scale: 1.25 }] },
  'filter': { color: '#a53355', tint: 0.62, window: true, cam: { dist: 10.5, y: 2.3, look: [0, 1.0, 0] }, devices: [
    { type: 'phone', img: S('filter-0.png'), pos: [-2.4, 0, -0.2], ry: 0.3, scale: 1.45 },
    { type: 'phone', img: I('filter-poster.jpg'), pos: [0, 0, 0.5], ry: 0, scale: 1.6 },
    { type: 'phone', img: S('filter-1.png'), pos: [2.4, 0, -0.2], ry: -0.3, scale: 1.45 }] },
  'more': { color: '#d9d4ca', tint: 0.2, window: true, cam: { dist: 10.5, y: 2.3, look: [0, 1.4, 0] }, devices: [
    { type: 'print', img: I('poster.jpg'), pos: [0, 0, -1.4], ry: 0.12, scale: 1.25, lean: 0.07 }] },
};
