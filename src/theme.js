// ─────────────────────────────────────────────────────────────
//  THEME — change colours and fonts for the whole deck here.
//  Swiss poster palette: paper, black ink, one Swiss red.
//  Keep in sync with the :root variables in styles.css.
// ─────────────────────────────────────────────────────────────
export const theme = {
  colors: {
    primary: '#111111',     // main text (ink)
    secondary: '#111111',   // headings
    tertiary: '#F7F5F0',    // slide background (paper)
    quaternary: '#DA291C',  // highlights: Swiss red
    quinary: '#ECE9E2',     // subtle panels
    muted: '#6B6A64',
  },
  fonts: {
    header: '"Inter", "Helvetica Neue", Helvetica, Arial, sans-serif',
    text: '"Inter", "Helvetica Neue", Helvetica, Arial, sans-serif',
    monospace: '"JetBrains Mono", "Fira Code", Menlo, monospace',
  },
  fontSizes: {
    h1: '72px',
    h2: '52px',
    h3: '36px',
    text: '30px',
    monospace: '22px',
  },
};
