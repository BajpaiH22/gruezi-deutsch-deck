import { Deck, Slide, Notes, FlexBox, Box, FullScreen, fadeTransition } from 'spectacle';
import { slides, deckTitle, phaseLabels, partLabels } from './content.js';
import { MotionGlobalConfig } from 'motion/react';
import { layouts, PhaseTracker, RouteLine, STATIC } from './components/layouts.jsx';

// Print mode (?exportMode=true): every animation jumps to its end state, and live-only controls are hidden.
if (STATIC) {
  MotionGlobalConfig.skipAnimations = true;
  document.documentElement.classList.add('static');
}
import { theme } from './theme.js';

// `deck`: the slide list; kind 'backup' = the separate backup deck (backup.html), numbered "Backup n / N".
export default function App({ deck = slides, title = deckTitle, kind = 'main' }) {
  document.title = title;
  // `hidden: true` keeps a slide in the file without showing it.
  // `backup: true` moves a slide to the appendix after the end slide (main deck only).
  const visible = deck.filter((s) => !s.hidden);
  const main = kind === 'backup' ? visible : visible.filter((s) => !s.backup);
  const backup = kind === 'backup' ? [] : visible.filter((s) => s.backup);
  const shown = [...main, ...backup];
  return (
    <Deck
      theme={theme}
      template={() => (
        // only the full-screen button: the route line (bottom right) and page number replace the progress dots
        <FlexBox justifyContent="space-between" position="absolute" bottom={0} width={1}>
          <Box padding="0 1em"><FullScreen color="#6B6A64" /></Box>
        </FlexBox>
      )}
      transition={fadeTransition}
    >
      {shown.map((s, i) => {
        const { type, notes, background, phase, part, hidden, backup: isBackup, ...props } = s;
        const Layout = layouts[type];
        return (
          <Slide key={i} backgroundColor={background || 'tertiary'}>
            {Layout ? (
              <Layout {...props} />
            ) : (
              <p className="error">Unknown slide type: “{type}”</p>
            )}
            {part && <RouteLine part={part} labels={partLabels} />}
            {!part && phase && <PhaseTracker phase={phase} labels={phaseLabels} />}
            <div className="page-number">
              {kind === 'backup' ? `Backup ${i + 1} / ${main.length}`
                : isBackup ? `Appendix ${i - main.length + 1} / ${backup.length}` : `${i + 1} / ${main.length}`}
            </div>
            {notes && (
              <Notes>
                {/* one paragraph per line, so the script stays readable in presenter view */}
                {String(notes).split('\n').filter((line) => line.trim()).map((line, n) => <p key={n}>{line}</p>)}
              </Notes>
            )}
          </Slide>
        );
      })}
    </Deck>
  );
}
