// Small UI strings that scripts write into the page. English is the default; <html lang="et"> switches.
const et = {
  'Menu': 'Menüü',
  'Close': 'Sulge',
  'Pixels: on': 'Pikslid: sees',
  'Pixels: off': 'Pikslid: väljas',
  'The circuit is closed. The bells are ringing.': 'Vooluring on suletud. Kellad helisevad.',
  'The circuit is open.': 'Vooluring on lahti.',
  'Play': 'Esita',
  'Pause': 'Peata',
  'video': 'video',
  'Enlarged image': 'Suurendatud pilt',
  'Enlarge: ': 'Suurenda: ',
  'image': 'pilt',
  ' Click to enlarge.': ' Klõpsa suurendamiseks.',
};
export const isEt = document.documentElement.lang === 'et';
export const tr = (s) => (isEt ? et[s] ?? s : s);
