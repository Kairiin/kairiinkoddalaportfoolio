// Scene definitions for the CSS mockups (classic script so it also works from file://).
// Offsets x/y are px from the stage centre (stage = 1920x1200). s = device scale. t = extra CSS transform.
const R = '../../../public/img/', S = '../screens/';
const SCENES = {
  // isometric flat-lay: devices tiled on a tilted plane (like reference 1)
  // upright phones in a fan, like the slides: the welcome screen in front, bigger than the rest
  'ole-valmis': { color: '#f2b2a4', tint: 0.5, layout: 'stack', devices: [
    { type: 'phone', img: S + 'ov-home.jpg', x: -690, y: 50, s: 1.12, t: 'rotateY(24deg)', notch: true },
    { type: 'phone', img: S + 'ov-ask.jpg', x: -360, y: 30, s: 1.22, t: 'rotateY(14deg) translateZ(40px)' },
    { type: 'phone', img: S + 'ov-stocks.jpg', x: 360, y: 30, s: 1.22, t: 'rotateY(-14deg) translateZ(40px)' },
    { type: 'phone', img: S + 'ov-people.jpg', x: 690, y: 50, s: 1.12, t: 'rotateY(-24deg)' },
    { type: 'phone', img: S + 'ov-welcome.jpg', x: 0, y: 0, s: 1.4, t: 'translateZ(120px)' }] },
  // laptop + tablet stack with perspective
  'transparent': { color: '#2f5d63', tint: 0.62, layout: 'stack', devices: [
    { type: 'laptop', img: S + 'tr-landing.jpg', x: -170, y: -30, s: 1.28, t: 'rotateY(14deg) rotateX(3deg)' },
    { type: 'tablet', img: S + 'tr-tool.jpg', ar: 1.6, x: 540, y: 200, s: 1.05, t: 'rotateY(-12deg) translateZ(80px)' }] },
  // motion scene (see render-video.mjs): one laptop, orbiting camera, screens crossfade
  'transparent-motion': { color: '#2f5d63', tint: 0.62, layout: 'stack', devices: [
    { type: 'laptop', img: R + 'tr/kit.webp', img2: R + 'tr/tool.webp', x: 0, y: -20, s: 1.5, t: 'rotateX(3deg)' }] },
  'olly': { color: '#f2c14e', tint: 0.5, layout: 'stack', devices: [
    { type: 'laptop', img: S + 'olly-home-d.jpg', x: -40, y: -60, s: 1.3, t: 'rotateY(-10deg) rotateX(3deg)' },
    { type: 'tablet', img: S + 'olly-tooted-d.jpg', ar: 1.6, x: -640, y: 250, s: 1.0, t: 'rotateY(14deg) translateZ(80px)' },
    { type: 'phone', img: S + 'olly-home-m.jpg', x: 690, y: 170, s: 1.1, t: 'rotateY(-14deg) translateZ(100px)' }] },
  'sheldcube': { color: '#c9dcc0', tint: 0.3, layout: 'stack', devices: [
    { type: 'tablet', img: S + 'sc-products-d.jpg', ar: 1.6, x: -640, y: 250, s: 1.0, t: 'rotateY(14deg) translateZ(80px)' },
    { type: 'laptop', img: S + 'sc-home-d.jpg', x: -10, y: -60, s: 1.3, t: 'rotateY(-10deg) rotateX(3deg)' },
    { type: 'phone', img: S + 'sc-home-m.jpg', x: 690, y: 170, s: 1.1, t: 'rotateY(-14deg) translateZ(100px)' }] },
  // social media posts as flat tiles on an isometric plane
  'sheldcube-social': { color: '#c9dcc0', tint: 0.3, layout: 'plane', plane: 'translateY(0px) rotateX(48deg) rotateZ(-30deg) scale(1.3)', devices: [
    { type: 'tile', img: S + 'sp-1.jpg', x: -380, y: -190, w: 32 }, { type: 'tile', img: S + 'sp-2.jpg', x: 0, y: -190, w: 32 }, { type: 'tile', img: S + 'sp-3.jpg', x: 380, y: -190, w: 32 },
    { type: 'tile', img: S + 'sp-4.jpg', x: -380, y: 190, w: 32 }, { type: 'tile', img: S + 'sp-5.jpg', x: 0, y: 190, w: 32 }, { type: 'tile', img: S + 'sp-6.jpg', x: 380, y: 190, w: 32 }] },
  // MTA duty calculator: three phones in a fan (mobile screens of the live calculator)
  'mta': { color: '#0b2540', tint: 0.72, layout: 'stack', devices: [
    { type: 'phone', img: S + 'mta-m-0.png', x: -420, y: 40, s: 1.2, t: 'rotateY(26deg)' },
    { type: 'phone', img: S + 'mta-m-1.png', x: 0, y: 0, s: 1.35, t: 'translateZ(90px)' },
    { type: 'phone', img: S + 'mta-m-2.png', x: 420, y: 40, s: 1.2, t: 'rotateY(-26deg)' }] },
  // photo project: framed print + two phone screens, softly fanned
  'mullast': { color: '#c9ad62', tint: 0.5, layout: 'stack', devices: [
    { type: 'print', img: R + 'mullast.webp', x: -250, y: -20, s: 1.5, t: 'rotateY(12deg)' },
    { type: 'phone', img: R + 'cs/ml-touch.webp', x: 330, y: 110, s: 1.05, t: 'rotateY(-10deg) translateZ(60px)' },
    { type: 'phone', img: R + 'cs/ml-walk.webp', x: 660, y: 60, s: 1.05, t: 'rotateY(-18deg)' }] },
  // fan layout of three phones
  'filter': { color: '#a53355', tint: 0.62, layout: 'stack', devices: [
    { type: 'phone', img: S + 'filter-0.png', x: -420, y: 40, s: 1.2, t: 'rotateY(26deg)' },
    { type: 'phone', img: R + 'filter-poster.webp', x: 0, y: 0, s: 1.35, t: 'translateZ(90px)' },
    { type: 'phone', img: S + 'filter-1.png', x: 420, y: 40, s: 1.2, t: 'rotateY(-26deg)' }] },
  'more': { color: '#d9d4ca', tint: 0.2, layout: 'stack', devices: [
    { type: 'laptop', img: S + 'heritage.jpg', x: 130, y: -20, s: 1.35, t: 'rotateY(-10deg) rotateX(3deg)' },
    { type: 'print', img: R + 'poster.webp', x: -640, y: 130, s: 1.1, t: 'rotateY(14deg) translateZ(80px)' }] },
};
