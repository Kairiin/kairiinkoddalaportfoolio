// Scene definitions for the CSS mockups (classic script so it also works from file://).
// Offsets x/y are px from the stage centre (stage = 1920x1200). s = device scale. t = extra CSS transform.
const R = '../../../public/img/', S = '../screens/';
const SCENES = {
  // isometric flat-lay: devices tiled on a tilted plane (like reference 1)
  'ole-valmis': { color: '#f2b2a4', tint: 0.5, layout: 'plane', plane: 'translateY(-30px) rotateX(60deg) rotateZ(-36deg) scale(1.0)', devices: [
    { type: 'phone', img: S + 'ov-welcome.png', x: -390, y: -340, s: 1.05, notch: false },
    { type: 'phone', img: S + 'ov-start.png', x: 0, y: -340, s: 1.05, notch: false },
    { type: 'phone', img: S + 'ov-progress.png', x: 390, y: -340, s: 1.05, notch: false },
    { type: 'phone', img: S + 'ov-trashbag.png', x: -390, y: 340, s: 1.05, notch: false },
    { type: 'phone', img: S + 'ov-welcome.png', x: 0, y: 340, s: 1.05, notch: false },
    { type: 'phone', img: S + 'ov-start.png', x: 390, y: 340, s: 1.05, notch: false }] },
  // laptop + tablet stack with perspective
  'transparent': { color: '#2f5d63', tint: 0.62, layout: 'stack', devices: [
    { type: 'laptop', img: R + 'tr/land.jpg', x: -170, y: -30, s: 1.28, t: 'rotateY(14deg) rotateX(3deg)' },
    { type: 'tablet', img: R + 'tr/tool.jpg', ar: 1.6, x: 540, y: 200, s: 1.05, t: 'rotateY(-12deg) translateZ(80px)' }] },
  'olly': { color: '#f2c14e', tint: 0.5, layout: 'stack', devices: [
    { type: 'laptop', img: R + 'olly/after-home.jpg', x: 120, y: -50, s: 1.4, t: 'rotateY(-12deg) rotateX(3deg)' },
    { type: 'tablet', img: R + 'olly/after-compare.jpg', ar: 1.58, x: -560, y: 230, s: 1.1, t: 'rotateY(14deg) translateZ(80px)' }] },
  'sheldcube': { color: '#c9dcc0', tint: 0.3, layout: 'plane', plane: 'translateY(-10px) rotateX(55deg) rotateZ(-34deg) scale(.9)', devices: [
    { type: 'laptop', img: R + 'sc/cards-after.jpg', x: -250, y: -230, s: 1.25 },
    { type: 'tablet', img: R + 'sc/price-sheets.jpg', ar: 0.7, x: 600, y: -120, s: 1.15, portrait: true },
    { type: 'tablet', img: R + 'sc/cards-before.jpg', ar: 1.3, x: -80, y: 400, s: 1.2 }] },
  'mta': { color: '#0b2540', tint: 0.72, layout: 'stack', devices: [
    { type: 'laptop', img: R + 'cs/mta-home.jpg', x: -170, y: -30, s: 1.28, t: 'rotateY(14deg) rotateX(3deg)' },
    { type: 'tablet', img: R + 'cs/mta-tree.jpg', ar: 1.7, x: 540, y: 200, s: 1.05, t: 'rotateY(-12deg) translateZ(80px)' }] },
  // photo project: framed print + two phone screens, softly fanned
  'mullast': { color: '#c9ad62', tint: 0.5, layout: 'stack', devices: [
    { type: 'print', img: R + 'mullast.jpg', x: -250, y: -20, s: 1.5, t: 'rotateY(12deg)' },
    { type: 'phone', img: R + 'cs/ml-touch.jpg', x: 330, y: 110, s: 1.05, t: 'rotateY(-10deg) translateZ(60px)' },
    { type: 'phone', img: R + 'cs/ml-walk.jpg', x: 660, y: 60, s: 1.05, t: 'rotateY(-18deg)' }] },
  // fan layout of three phones
  'filter': { color: '#a53355', tint: 0.62, layout: 'stack', devices: [
    { type: 'phone', img: S + 'filter-0.png', x: -420, y: 40, s: 1.2, t: 'rotateY(26deg)' },
    { type: 'phone', img: R + 'filter-poster.jpg', x: 0, y: 0, s: 1.35, t: 'translateZ(90px)' },
    { type: 'phone', img: S + 'filter-1.png', x: 420, y: 40, s: 1.2, t: 'rotateY(-26deg)' }] },
  'more': { color: '#d9d4ca', tint: 0.2, layout: 'stack', devices: [
    { type: 'print', img: R + 'poster.jpg', x: 0, y: 0, s: 1.9, t: 'rotateY(-8deg) rotateX(2deg)' }] },
};
