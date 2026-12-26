// Console plastic colours: top, underside, then a matching soft part and lettering (chosen, not original parts).
// Super Nintendo greys and blue, and the NES red, follow samples published at raphnet.net/design/console_colors.
// Every other value is an eye estimate: old plastic yellows, so hold your filament next to the console.
export const PALETTES = {
  NES: { top: '#c4c2bd', under: '#6e6c6a', flex: '#2a2a2c', accent: '#c1121c' },
  'Super Nintendo': { top: '#b2b4b2', under: '#b2b4b2', flex: '#54585a', accent: '#00387b' },
  'Nintendo 64': { top: '#3b3c40', under: '#3b3c40', flex: '#1f2022', accent: '#0a7a3c' },
  GameCube: { top: '#4b4587', under: '#4b4587', flex: '#1f1f24', accent: '#2f2a66' },
  'Master System': { top: '#1c1c1e', under: '#1c1c1e', flex: '#c1121c', accent: '#c1121c' },
  'Mega Drive': { top: '#1b1b1d', under: '#1b1b1d', flex: '#3a3a3d', accent: '#c1121c' },
  Saturn: { top: '#1f2023', under: '#1f2023', flex: '#4a4c52', accent: '#1f4fa3' },
  Dreamcast: { top: '#e7e6e1', under: '#e7e6e1', flex: '#8b8d90', accent: '#1f5fae' },
  PlayStation: { top: '#b7b5b0', under: '#b7b5b0', flex: '#5b5c60', accent: '#d0202e' },
  'PlayStation 2': { top: '#17181b', under: '#17181b', flex: '#2c2e33', accent: '#2b55b5' },
  Xbox: { top: '#1a1b1c', under: '#1a1b1c', flex: '#3d8b22', accent: '#2f7d1c' },
  'Atari 2600': { top: '#1d1b1a', under: '#1d1b1a', flex: '#7a4a2a', accent: '#c94a17' },
  '3DO': { top: '#2b2c30', under: '#2b2c30', flex: '#55565a', accent: '#a87a1e' },
  'PC Engine': { top: '#e8e4da', under: '#e8e4da', flex: '#4a4a4c', accent: '#c8321e' }
};
export const consoleOf = preset => Object.keys(PALETTES).filter(k => preset.startsWith(k) && !(k === 'PlayStation 2')).sort((a, b) => b.length - a.length)[0] || '';
