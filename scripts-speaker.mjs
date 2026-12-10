// Writes SPEAKER-SCRIPT.md from the speaker notes in src/content.js.
// Run: node scripts-speaker.mjs   (re-run after editing notes)
import { writeFileSync } from 'node:fs';
import { slides, partLabels } from './src/content.js';

const main = slides.filter((s) => !s.hidden && !s.backup);
const words = (s) => (s.notes || '').split(/\s+/).filter(Boolean).length;
const total = main.reduce((a, s) => a + words(s), 0);

let md = `# Grüezi Deutsch — speaker script

Generated from the speaker notes in \`src/content.js\` (run \`node scripts-speaker.mjs\` after editing them).
${main.length} slides · about ${total} words · about ${Math.round(total / 130)} minutes at a calm pace.

## How to open the deck with speaker notes

1. **Audience window:** open https://bajpaih22.github.io/gruezi-deutsch-deck/ on the projector screen and make it full screen (the icon bottom left, or Ctrl+Cmd+F on a Mac).
2. **Presenter window:** in the same browser, open https://bajpaih22.github.io/gruezi-deutsch-deck/?presenterMode=true on your laptop. It shows the notes, a timer, the current and the next slide. Both windows stay in sync.
3. Use the presenter window to move: → or Space for next, ← for back. Option+O shows an overview of all slides, including the appendix after the end slide (references, resources, design links, acknowledgement and the six interviews). The demo video is slide 10. The older backup slides are a separate deck: https://bajpaih22.github.io/gruezi-deutsch-deck/backup.html
4. One screen only: press Option+P (Alt+P on Windows) to switch between the slide and the presenter view.
5. On a Mac, set the projector to **extended display** (System Settings → Displays), not mirroring, so the notes stay on your laptop.

Cues in the script: **▶ NEXT** = press → · **▶ CLICK** = click on the slide **in the audience window** (move the mouse onto the projector screen). Clicks on the Venn diagram, the DSR cycles and the H1–H7 buttons are not mirrored from the presenter window; arrow keys are.

`;
let part = null;
main.forEach((s, i) => {
  if (s.part && s.part !== part) {
    part = s.part;
    md += `\n---\n\n## Part ${part} · ${partLabels[part - 1]}\n\n`;
  }
  md += `### ${i + 1} · ${s.title || s.text}\n\n`;
  md += String(s.notes || '').split('\n').filter((l) => l.trim())
    .map((l) => l.replace(/▶ (NEXT|CLICK)/g, '**▶ $1**')).join('\n\n') + '\n\n';
});
writeFileSync(new URL('./SPEAKER-SCRIPT.md', import.meta.url), md); // always next to this script
console.log(`SPEAKER-SCRIPT.md: ${main.length} slides, ${total} words`);
