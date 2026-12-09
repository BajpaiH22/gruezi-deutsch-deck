import { Deck, Slide, Notes, DefaultTemplate, fadeTransition } from 'spectacle';
import { slides, deckTitle, phaseLabels, partLabels } from './content.js';
import { layouts, PhaseTracker } from './components/layouts.jsx';
import { theme } from './theme.js';

export default function App() {
  document.title = deckTitle;
  // `hidden: true` keeps a slide in content.js without showing it.
  // `backup: true` moves a slide to the backup section after the main deck (for Q&A).
  const main = slides.filter((s) => !s.hidden && !s.backup);
  const backup = slides.filter((s) => !s.hidden && s.backup);
  const shown = [...main, ...backup];
  return (
    <Deck
      theme={theme}
      template={() => <DefaultTemplate color="#94a3b8" />}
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
            {part && <PhaseTracker phase={part} labels={partLabels} />}
            {!part && phase && <PhaseTracker phase={phase} labels={phaseLabels} />}
            <div className="page-number">
              {isBackup ? `Appendix ${i - main.length + 1} / ${backup.length}` : `${i + 1} / ${main.length}`}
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
