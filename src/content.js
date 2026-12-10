// ─────────────────────────────────────────────────────────────
//  SLIDE CONTENT — this is the only file you need to edit.
//
//  Each object in the array is one slide. Pick a `type`, fill in
//  its fields, and save: the browser updates instantly.
//
//  Standard types:
//    title · bullets · stats · chart · split · code · quote
//    timeline · image · end
//  Grüezi Deutsch types (fields shown by the slides below):
//    origin     CH → Confoederatio Helvetica → Helvetism
//    venn       two circles + overlap; click a region for examples
//    evidence   count-up numbers + two numbered cards
//    scope      constraints + "from" crossed out → "to" (click to toggle)
//    table      rows slide in; size: 'normal' | 'small'
//    agentflow  conceptual agent diagram with repair loop
//    layers     clickable list A, B, C… with a detail panel
//    architecture  learner → system blocks → output
//  Development-process types:
//    phases       the 5 phases as a snake; click a phase for its detail
//    steps        boxes left → right; optional input, output, group frame,
//                 loop line, tone: 'orange' | 'green' | 'red', split: [a, b]
//    benchmark    bar chart + numbers table
//    beforeafter  rows of Before → After numbers
//    features     cards with an emoji icon
//    dsr          Peffers DSR activities + relevance/rigor/design cycles
//  Iteration types (24 Nov):
//    timebar      one bar split into parts that fill in order (where the seconds went);
//                 segment tone: 'llm' | 'check' | 'repair'
//    providers    request route + one tile per provider; `bad: true` turns a tile red
//    rangedots    rows on one scale: accepted band, target tick, before dot → after dot
//  Research-question type:
//    model        conceptual research model: nodes (IV, M, DV, W) + paths; H chips highlight a path
//    questions    one card per RQ (or phase): tag, label, text, how[] under howLabel
//                 (default "How we answer it") and status[{text, tone}]; size: 'small' for 3 cards;
//                 principle: {label, text} adds a callout under the cards
//  venn takes an optional origin: {letters, expansion, result, note} (the CH → Helvetism strip)
//  and reveal: 'click' (the Venn diagram appears on the next click).
//  `question:` adds the green guiding question under a title.
//  `part: 1…4` shows the part tracker (Why · Literature & design · The tool · Next steps) top right;
//  `phase: 1…5` shows the build-phase tracker on appendix slides.
//
//  Optional on every slide:
//    hidden: true   // keep the slide here but do not show it
//    notes: 'Speaker notes (press Alt/Option+P for presenter view)'
//    background: '#1e1b4b'   // override the slide background colour
// ─────────────────────────────────────────────────────────────

export const deckTitle = 'Grüezi Deutsch — How the app works';

// Names in the phase tracker (top right of the development-process slides).
export const phaseLabels = ['Understand', 'Engineer', 'Evaluate', 'Refine', 'Deploy'];

// The four parts of the talk, shown top right on main slides with `part: 1…4`.
export const partLabels = ['Why', 'Literature & design', 'The tool', 'Next steps'];

// QR codes on the title and end slides: the app (Streamlit) and this deck.
const appLink = { url: 'https://gruezi-deutsch-bbqsavgpef2gthsxzqz6kn.streamlit.app/', label: 'Try the app' };
const deckLink = { url: 'https://bajpaih22.github.io/gruezi-deutsch-deck/', label: 'Open the slides' };

export const slides = [
  // ═══ MAIN DECK: 16 slides in four parts (10 Dec 2026) ═══════════════
  // Part 1 · Why · Part 2 · Literature & design · Part 3 · The tool · Part 4 · Next steps

  {
    type: 'title',
    kicker: 'DPE project · Grüezi Deutsch',
    title: 'Grüezi Deutsch',
    subtitle: 'Helping newcomers practise the German Switzerland actually speaks',
    authors: ['Atakan Can', 'Bajpai Harshita', 'Bettschen Ana Estefania', 'Rabemanantsoa Anjarairina Minohasina Harivola'],
    poster: true,       // big left-aligned poster title; letters flip like a departure board
    agenda: partLabels, // the four parts as stations of a route
    qr: deckLink,       // QR code: open these slides
    notes: `OPENING (≈ 15 s)
Grüezi and good morning. We are [names], and this is Grüezi Deutsch: an app that helps newcomers practise the High German of Switzerland.
Our goal is simple: help people integrate in Switzerland better and faster. Leaving your country and your family is brave enough. We want to make the next step a little easier.
(Optional) The QR code opens these slides on your phone.
▶ NEXT`,
  },

  {
    type: 'evidence',
    part: 1,
    title: 'Why we had this idea',
    guess: 'Any guesses : how many newcomers did we talk to?', // numbers show "?" until the next click
    stats: [
      { value: 40, suffix: '+', label: 'informal conversations (not recorded)' },
      { value: 10, suffix: '+', label: 'group discussions' },
      { value: 6, label: 'detailed recorded interviews' },
    ],
    cards: [
      {
        heading: 'Where it came from',
        text: 'We are newcomers: we assumed Swiss Hochdeutsch was the same as German Hochdeutsch; some of us even took classes at German institutes.',
      },
      {
        heading: 'Why we chose it',
        text: 'Other newcomers said the same. ChatGPT often taught German Hochdeutsch.',
      },
      {
        heading: 'Why we kept going',
        text: 'The need was confirmed, an A1–B1 prototype fits one semester, and a second user group appeared.',
      },
    ],
    footnote: 'Interviews in the appendix.',
    notes: `PART 1 · Need (≈  15 sec)
[≈ 60 s] Why did we have this idea? Because we are the users. We came to Switzerland to study and to work, and we started learning German.
We assumed that Swiss Hochdeutsch was the same as German Hochdeutsch; some of us even took classes at German institutes.
▶ ASK the room: how many newcomers do you think we talked to? ▶ NEXT: the numbers count up.
To verify the problem, we did more than 40 informal conversations, more than 10 group discussions and 6 detailed recorded interviews.
▶ NEXT`,
  },

  {
    type: 'venn',
    part: 1,
    title: '“CH” to Swiss High German',
    reveal: 'click', // first the CH → Helvetism strip; the next click shows the Venn diagram
    origin: {
      letters: ['C', 'H'],
      expansion: ['Confoederatio', 'Helvetica'],
      result: 'Helvetism',
      note: 'A Helvetism is a word or usage typical of Switzerland: the Latin name of the country lives on in it.',
    },
    left: {
      heading: 'Hochdeutsch',
      sub: 'Standard German',
      text: 'The standard language taught in courses and textbooks. This is what Lena learned for her A1 exam.',
      examples: ['Fahrrad', 'Bahnsteig', 'Fahrkarte', 'Bürgersteig', 'Straße (ß)'],
    },
    right: {
      heading: 'Helvetisms',
      sub: 'Swiss-specific features',
      text: 'Swiss-specific words and usages. Many came into Swiss High German from French (Französisch) or Italian.',
      examples: ['Velo (FR vélo)', 'Perron (FR)', 'Billett (FR billet)', 'Trottoir (FR)', 'Glace (FR)', 'Natel', 'Abwart'],
    },
    overlap: {
      heading: 'Swiss High German',
      sub: 'our focus',
      text: 'Standard High German grammar with Swiss vocabulary, conventions and characteristics: no ß, Swiss words, Swiss context.',
      examples: ['„Der Zug fährt ab Perron 3.“', '„Mein Velo ist weg.“', 'Strasse (ss, never ß)', '„Grüezi“'],
    },
    caption: 'Click a circle or the overlap to see examples. Grüezi Deutsch works in the overlap.',
    // quiz: the audience guesses the Swiss word, a click flips the card (words from the examples above)
    quiz: {
      button: 'What do the Swiss say?',
      heading: 'What do the Swiss say?',
      pairs: [
        { de: 'Fahrrad', ch: 'Velo', origin: 'from French: vélo' },
        { de: 'Bahnsteig', ch: 'Perron', origin: 'from French' },
        { de: 'Fahrkarte', ch: 'Billett', origin: 'from French: billet' },
        { de: 'Bürgersteig', ch: 'Trottoir', origin: 'from French' },
        { de: 'Straße', ch: 'Strasse', origin: 'ss, never ß' },
      ],
    },
    notes: `[≈ 20 s] Do you know why is Switzerland "CH"? It stands for Confoederatio Helvetica, the Latin name of the country. From Helvetica comes the word Helvetism: which is the base of our application.
    Let me show you the difference.
▶ NEXT (the diagram appears)
On the left, you see Hochdeutsch: the standard German which has words like Fahrrad or Bahnsteig.
▶ CLICK the right circle: next are the Helvetisms, Swiss words like Velo, Perron or Billett. Many came from French.
▶ CLICK the overlap: Swiss Standard German.is the combination of helvitisms with Hoch Deutsch and it makes swiss hoch deutsch
▶ CLICK 
▶ NEXT`,
  },

  {
    type: 'scope',
    part: 1,
    title: 'Scope',
    author: 'Herbert Simon: we decide within limits of time, information and brainpower',
    constraints: [
      { label: 'Time = one semester' },
      { label: 'Information = user interviews, course & AI knowledge' },
      { label: 'Brainpower = 4 people' },
    ],
    from: 'Schweizerdeutsch',
    to: 'Swiss Hochdeutsch',
    example: {
      from: '„Wo isch de Perron 3?“',
      to: '„Wo ist der Perron 3?“',
      note: 'We keep the Swiss words (Perron) but not the dialect. Dialects differ by region and are out of scope for this prototype.',
      keep: ['Perron'], // marked red in the slider: the Swiss word stays
    },
    levels: {
      label: 'Levels in the app:',
      items: [
        { code: 'A1', name: 'Beginner' },
        { code: 'A2', name: 'Elementary' },
        { code: 'B1', name: 'Intermediate' },
      ],
    },
    notes: `[≈ 5 s] We decide within the boundaries the scope of the prototype we devlop , that included only written practise of dialogues  for levels - A1, A2 and B1
▶ NEXT`,
  },

  {
    type: 'split',
    part: 1,
    size: 'small',
    title: 'New emergent user group: found',
    // families move from French- or Italian-speaking cantons to German-speaking Switzerland
    move: {
      label: 'families move',
      regions: [
        { code: 'FR', name: 'French-speaking cantons' },
        { code: 'DE', name: 'German-speaking Switzerland', target: true },
        { code: 'IT', name: 'Italian-speaking cantons' },
      ],
    },
    left: {
      heading: 'Who they are',
      items: [
        'Children in grades 1–3 whose families move from French- or Italian-speaking cantons to German-speaking Switzerland',
        'At school and with friends they meet Schweizerdeutsch and Swiss Standard German',
        'Their parents often do not know the language and cannot help them practise',
      ],
    },
    right: {
      heading: 'What they need',
      items: [
        'A tool that is very easy to use',
        'A small vocabulary: school and everyday words',
        'The right words and grammar, without needing a parent who speaks German',
      ],
    },
    note: 'Emerging: one interview so far. The same design can be reused with children’s word lists and school situations.',
    notes: `[≈ 15 s] In one of our interviews, while depicting the prototype , we found a user group we had not planned for.
A mother told us that her family moved from the French-speaking part of Switzerland to the German-speaking part. Her son is in grade 3 and this tool could be useful to him. 
▶ NEXT`,
  },

  {
    type: 'quadrant',
    part: 1,
    title: 'Why it is innovative: exaptation',
    xLabel: 'Problem (application domain)',
    yLabel: 'Solution',
    columns: ['Known problem', 'New problem'],
    rows: ['New solution', 'Known solution'],
    carry: 'Known techniques', // a chip moves from "known problem" into the new-problem box, then Exaptation lights up
    cells: [
      { label: 'Improvement', text: 'new solution for a known problem' },
      { label: 'Invention', text: 'new solution for a new problem' },
      { label: 'Routine design', text: 'not a research contribution' },
      { label: 'Exaptation', text: 'known techniques, new problems: newcomers and children moving between regions', on: true },
    ],
    statement: 'Both groups are small, and no tool we found serves either of them. We carry known techniques (prompt chains, CEFR word lists, spaced repetition) with deterministic checks and targeted repair into these new problems.',
    insight: 'The strength is not just multiple agents: it is LLM generation, deterministic checks, targeted repair and Swiss language resources working together.',
    citation: 'Gregor, S., & Hevner, A. R. (2013). Positioning and presenting design science research for maximum impact. MIS Quarterly, 37(2), 337–355.',
    notes: `[≈ 60 s] So why is this innovative? Gregor and Hevner sort design research into four boxes, by whether the problem is known or new, and whether the solution is known or new.
Our techniques are known: prompt chains, CEFR word lists, spaced repetition. Our problems are new: level-checked practice in Swiss Standard German for newcomers, and for children who move between language regions.
That box, bottom right, is called exaptation: carrying a known solution into a new problem. Yes, both groups are small. But no tool we found serves either of them, and exaptation is a recognised research contribution.
And our key insight: it is not the number of agents that makes it work. It is LLM generation, deterministic checks, targeted repair and Swiss language resources working together.
That brings us to Part 2: what already exists.
▶ NEXT`,
  },

  {
    type: 'tables',
    part: 2,
    title: 'What exists, what we did, and why',
    tables: [
      {
        heading: 'What exists, and what is missing',
        width: 0.75,
        wrap: true,
        columns: ['Existing approach', 'What is missing'],
        rows: [
          ['ChatGPT and other general AI', 'No reliable level control; German-German words; misses deterministic language checks'],
          ['Courses and textbooks (DaF)', 'The Swiss variety'],
          ['fide (Swiss framework for migrants)', 'Everyday scenarios A1–B1, but no situation-wise practice tool'],
          ['EduBot (Li et al., 2024)', 'English only; no automatic checks'],
          ['Pedagogical AI agent (Lin & Lin, 2026)', 'English; no Swiss variety'],
          ['Grüezi Deutsch', { text: '→ the gap we fill', reveal: true }],
        ],
      },
      {
        heading: 'What we did in the tool → why (literature)',
        width: 1.25,
        wrap: true,
        flip: { all: 'Show all reasons', hide: 'Hide the reasons' }, // cards: front = what we did, back = why
        columns: ['What we did', 'Why: literature support'],
        rows: [
          ['≤ 5% words above the level (≤ 3% at A1)', 'Learners need about 95% known words to understand a text (Laufer, 1989; Hu & Nation, 2000)'],
          ['Each target word at least twice; spaced review', 'Words need repeated, spaced encounters (Webb, 2007; Cepeda et al., 2006)'],
          ['Levels A1–B1, descriptors in the prompts', 'CEFR level descriptors (Council of Europe, 2020)'],
          ['Python checks the level and tells the repairer what is wrong', 'Prompting alone does not hold a level (Malik et al., 2024); LLMs struggle to self-correct (Huang et al., 2024)'],
          ['Plan → write → check → repair', 'Chained prompts make LLM work controllable (Wu, Terry & Cai, 2022)'],
          ['Helvetism list; ss instead of ß', 'Swiss Standard German is a standard variety (Ammon et al., 2016)'],
          ['A designed tool, not an open chat', 'Designed tutors help weaker learners more (Lin & Lin, 2026)'],
        ],
      },
    ],
   
    notes: `PART 2 · LITERATURE & RESEARCH DESIGN (≈ 3 min)
[≈ 90 s] On the left, what already exists. ChatGPT is fluent, but it gives German-German words, and research shows that asking it for a CEFR level does not keep the level. Courses teach a clean progression, but rarely the Swiss variety. fide, the Swiss framework for migrants, has the right everyday scenarios from A1 to B1, but it is not a practice tool. EduBot and Lin and Lin's pedagogical agent are designed tools, but for English.
▶ NEXT (the last cell appears): nobody we found generates level-checked practice dialogues in Swiss Standard German. That is the gap we fill.
On the right, what we did in the tool, and why, with the literature behind each decision. (▶ CLICK a card to turn it over, or "Show all reasons".) At most 5 percent of words above the level, because learners need about 95 percent known words to understand a text. Every target word at least twice, because new words need repeated encounters, plus spaced review. Python checks the level after writing, because asking a model for a level is not enough, and models struggle to fix their own mistakes without outside feedback; so the checker tells the repairer exactly what is wrong. And a Helvetism list, because Swiss Standard German is a standard variety of its own.
▶ NEXT`,
  },

  {
    type: 'dsr',
    part: 2,
    title: 'How we built it: research process (DSR)',
    activities: [
      { id: 'a1', heading: 'Problem identification', sub: 'Newcomers lack Swiss Standard German practice',
        detail: 'Explore newcomer difficulties and the potential gap in Swiss-specific learning resources. (Relevance cycle)' },
      { id: 'a2', heading: 'Objectives', sub: 'Practical, level-adapted Swiss everyday dialogues',
        detail: 'Define what the solution should achieve: practical dialogues, level adaptation and Swiss vocabulary.' },
      { id: 'a3', heading: 'Design & development', sub: 'Planner → Writer → Checker → Repairer',
        detail: 'Build the AI workflow, prompts, checks, exercises and prototype. (Design cycle)' },
      { id: 'a4', heading: 'Demonstration', sub: 'Scenarios, e.g. post office, doctor',
        detail: 'Use the prototype in real-life scenarios to show how it solves the problem.' },
      { id: 'a5', heading: 'Evaluation', sub: 'Benchmarks, teacher review, user testing',
        detail: 'Measure performance and assess quality; refine the artifact based on results.' },
      { id: 'a6', heading: 'Communication', sub: 'Report, prototype & presentation',
        detail: 'Share the problem, artifact, methodology, results and limitations.' },
    ],
    // links = which activities (1–6) each cycle feeds; clicking a cycle highlights them
    cycles: [
      { id: 'relevance', heading: 'Relevance cycle', sub: 'Real users · Needs · Swiss context', links: [1, 4, 5],
        detail: 'Real-world problem, user needs, newcomer context.' },
      { id: 'rigor', heading: 'Rigor cycle', sub: 'CEFR · Literature · Existing knowledge', links: [2, 3, 5],
        detail: 'Existing knowledge, CEFR, research and methods.' },
      { id: 'design', heading: 'Design cycle', sub: 'Build · Test · Refine', links: [3, 5],
        detail: 'Build, evaluate and iteratively refine the prototype.' },
    ],
    hint: 'Six DSR activities (Peffers) with three cycles around them (Hevner). Click any block.',
    here: { after: 4, label: 'We are here' }, // pin between activity 4 (Demonstration) and 5 (Evaluation)
    citation: 'Sources: Peffers, K., Tuunanen, T., Rothenberger, M. A., & Chatterjee, S. (2007). A Design Science Research Methodology for Information Systems Research. Journal of Management Information Systems, 24(3), 45–77. · Hevner, A. R. (2007). A Three Cycle View of Design Science Research. Scandinavian Journal of Information Systems, 19(2), 87–92.',
    notes: `[≈ 45 s] Our method is Design Science Research. The six blocks are the Peffers process: where we identify the problem , list down the objectives, design and development, demonstration, evaluation and communication.
Around them are Hevner's three cycles. ▶ CLICK the relevance cycle: it connects us to real users and the Swiss context. ▶ CLICK the rigor cycle: CEFR and the literature. ▶ CLICK the design cycle: our build, test, refine loop.
Today we stand between demonstration and evaluation.
▶ NEXT`,
  },

  {
    type: 'model',
    part: 2,
    title: 'Research questions, model and hypotheses',
    width: 1180,
    height: 205,
    // kind: iv · m · dv · bench; future: true draws a box or path faded and dashed
    nodes: [
      { id: 'iv', kind: 'iv', tag: 'IV', x: 0, y: 55, w: 250, h: 95, heading: 'Tool', sub: 'Grüezi Deutsch vs ChatGPT, each learner uses both' },
      { id: 'm', kind: 'm', tag: 'RQ1 DV · RQ2 M', x: 440, y: 0, w: 300, h: 80, heading: 'Perceived usefulness', sub: 'TAM (Davis, 1989)' },
      { id: 'sus', kind: 'dv', tag: 'RQ1 DV', x: 440, y: 120, w: 300, h: 80, heading: 'Usability (SUS)', sub: 'Benchmark: average 68' },
      { id: 'dv1', kind: 'dv', tag: 'LATER · RQ2 DV', future: true, x: 880, y: 0, w: 300, h: 80, heading: 'Intention to use', sub: 'TAM2 (Venkatesh & Davis, 2000)' },
    ],
    edges: [
      { id: 'iv-m', kind: 'iv', d: 'M250 102 H340 V40 H436' },
      { id: 'iv-sus', kind: 'iv', d: 'M250 102 H340 V160 H436' },
      { id: 'm-dv1', kind: 'm', future: true, d: 'M740 40 H876' },
    ],
    hypotheses: [
      { id: 'H1', type: 'Confirmatory', nodes: ['iv', 'm'], edges: ['iv-m'], text: 'Learners rate Grüezi Deutsch as more useful than ChatGPT.' },
      { id: 'H2', type: 'Confirmatory', nodes: ['iv', 'sus'], edges: ['iv-sus'], text: 'Usability is above the SUS average of 68.' },
      { id: 'H3', type: 'Exploratory', nodes: ['iv', 'm', 'dv1'], edges: ['iv-m', 'm-dv1'], text: 'Usefulness explains the intention to use the tool.' },
    ],
    // one panel per research question; click a row to highlight its path in the model
    panels: [
      {
        tag: 'RQ1', label: 'Acceptance', status: 'now', statusText: 'This prototype',
        question: 'Compared with ChatGPT, do newcomers find Grüezi Deutsch more useful, and is it easy to use?',
        rows: [
          { id: 'H1', prediction: 'Rated more useful than ChatGPT', scale: 'TAM usefulness (Davis, 1989)', type: 'Confirmatory' },
          { id: 'H2', prediction: 'Usability above average', scale: 'SUS > 68 (Brooke, 1996; Sauro & Lewis, 2016)', type: 'Confirmatory' },
        ],
      },
      {
        tag: 'RQ2', label: 'Mechanism', status: 'later', statusText: 'Future work',
        question: 'Do newcomers intend to use the tool because they find it useful?',
        rows: [
          { id: 'H3', prediction: 'Usefulness explains the intention to use', scale: 'TAM2 intention (Venkatesh & Davis, 2000)', type: 'Exploratory' },
        ],
      },
    ],
    note: 'Click a hypothesis to see its path. Learning effects, CEFR level and anxiety are further future work (roadmap, Part 4).',
    notes: `[≈ 70 s] Our research question asks: to what extent does our tool help newcomers more than ChatGPT? This slide puts the questions, the model and the hypotheses together.
On the left, the independent variable: the tool, ours or ChatGPT. Every learner uses both.
RQ1, acceptance, is what this prototype tests: compared with ChatGPT, do newcomers find our tool more useful, and is it easy to use?
▶ CLICK H1: newcomers rate it as more useful than ChatGPT, measured with the usefulness items of the Technology Acceptance Model.
▶ CLICK H2: its usability is above the SUS average of 68.
RQ2, the mechanism, is future work: do people intend to use the tool because they find it useful? ▶ CLICK H3: the faded path from usefulness to intention. It is a mediation and needs about 70 learners, so it comes later, together with learning effects, level and anxiety.
Now, Part 3: the tool.
▶ NEXT`,
  },

  {
    type: 'video',
    part: 3,
    title: 'Demo: registering at the Gemeinde, A1 and A2',
    src: '/demo 1.mp4', // file in the public repo: public/demo 1.mp4
    watch: 'https://bajpaih22.github.io/gruezi-deutsch-deck/demo%201.mp4', // link shown under the video in the PDF
    placeholder: 'Demo video goes here: public/demo 1.mp4 in the public deck repository.',
    caption: 'Screen recording of the prototype (43 s).',
    notes: `PART 3 · THE TOOL (≈ 5 min)
[≈ 60 s] Let me show you the prototype. The video plays muted, 43 seconds; talk over it.
(0–10 s) The learner chooses the situation, registering at the Gemeinde, level A1, and the target words. Then: generate. Instead of a spinner, the learner sees each step: plan, write, check.
(10–21 s) The A1 dialogue and its metrics: it passed after two repair loops, in about 14 seconds, with 0 percent words above the level, readability 86 and 72 words.
(21–24 s) Below the dialogue: the exercises, such as sentence order and comprehension questions.
(24–27 s) "Wörter wiederholen": the target words come back for spaced review.
(27–39 s) The same situation at A2, with new target words like Ausweis, Kopie and Familienstand: ready in about 6.5 seconds, a longer dialogue, and its metrics.
(39–43 s) The benchmark page: every dialogue is logged and checked. Here, two dialogues, both passed within three loops, 9.9 seconds on average.
▶ NEXT`,
  },

  {
    type: 'agentflow',
    part: 3,
    title: 'Architecture: one job, four steps',
    systemLabel: 'Orchestration Engine · pipeline.py',
    learner: 'Learner',
    goal: 'Goal: practise an everyday situation in Swiss Standard German',
    chain: ['Planner Agent', 'Writer Agent', 'Deterministic Checker', 'Repair Agent'],
    loop: 'Issues found → back to Repair · passed or 3 loops reached → Output Controller',
    controller: 'Output Controller',
    outputs: ['Exercise Generator', 'Comprehension Questions'],
    resources: [
      'Language resources: CEFR · word lists · Helvetisms · situations · examples',
      'Memory: SQLite progress & reviews',
      'Observability & evaluation',
    ],
    output: 'Dialogue + Swiss vocabulary explanations',
    note: 'Conceptual view.',
    // "Run one dialogue": walks one dialogue through the pipeline, one step every `delay` ms
    run: {
      button: 'Run one dialogue',
      delay: 1900,
      steps: [
        { at: 0, text: 'Planner: decides the turns and where each target word goes' },
        { at: 1, text: 'Writer: writes the dialogue from the plan' },
        { at: 2, state: 'fail', text: 'Checker: measures the dialogue in Python and flags the lines that break a rule' },
        { at: 3, text: 'Repairer: fixes only the flagged lines (loop 1 of at most 3)' },
        { at: 2, state: 'pass', text: 'Checker: every check passes' },
        { at: 'controller', text: 'Output Controller: adds exercises and comprehension questions' },
        { at: 'outputs', state: 'pass', text: 'Ready: dialogue, exercises and questions for the learner' },
      ],
    },
    facts: [
      'Not one big prompt: plan the target words → write → check in Python → repair only the flagged lines.',
      'Repairs at temperature 0.3, so fixes repeat; every call has a token cap (one uncapped call took 9 minutes).',
    ],
    notes: `[≈ 70 s] Behind what you just saw: this is the architecture. The learner chooses a situation, a level and target words.
Why four steps and not one big prompt? Because one prompt has to do everything at once, and then it is hard to control. So the orchestrator, pipeline.py, runs four roles: the planner decides the turns and where each target word goes; the writer writes from that plan; a deterministic checker, in Python, measures the dialogue; and the repairer fixes only the lines the checker flagged, at most three times.
▶ CLICK "Run one dialogue" (top right of the box) and narrate as it runs: plan, write, the checker turns red, repair, the checker turns green, output. About 13 seconds.
Then the output controller adds exercises and comprehension questions. Underneath: the language resources, SQLite memory for each learner's progress, and logging for evaluation.
Two settings matter: repairs run at temperature 0.3, so fixes are repeatable, and every call has a token limit. Without one, a single call once took nine minutes.
This is a conceptual view: not every box is a separate agent in the code.
▶ NEXT`,
  },

  {
    type: 'benchmark',
    part: 3,
    title: 'Prompting techniques and model choice',
    list: {
      heading: 'Prompting techniques',
      items: [
        { name: 'Role prompting', text: 'tells the model what role it plays' },
        { name: 'CEFR descriptions', text: 'clear level requirements in the prompt' },
        { name: 'Few-shot', text: 'one checked example dialogue per level' },
        { name: 'Prompt chaining', text: 'plan, write and repair as separate calls', key: true },
        { name: 'Structured JSON', text: 'Python can read every output' },
        { name: 'Target-word placement', text: 'the planner decides where each word goes', key: true },
        { name: 'Automated feedback', text: 'failed checks go back to the model', key: true },
      ],
    },
    chartLabel: 'Which model? Passed after the loop · 36 dialogues each',
    guess: 'Which model passes the most dialogues?', // bars stay hidden until the next click, then race
    unit: '%',
    data: [
      { label: 'DeepSeek V4.1 Flash', value: 100, highlight: true },
      { label: 'Llama 8B', value: 78 },
      { label: 'Llama 8B, best of 3', value: 78 },
      { label: 'GPT-4o-mini', value: 78 },
    ],
    // { text, best: true } shows a value in bold green
    columns: ['', 'DeepSeek', 'Llama 8B', 'Llama, best of 3', 'GPT-4o-mini'],
    rows: [
      ['First draft passed', '47%', '33%', '28%', '19%'],
      ['Words above the level', { text: '0.7%', best: true }, '1.9%', '2.1%', '2.0%'],
      ['Seconds per dialogue', '73', { text: '6', best: true }, '13', '19'],
      ['Cost per dialogue (USD)', '0.0095', { text: '0.0003', best: true }, '0.0010', '0.0012'],
    ],
    note: "DeepSeek's planner placed all target words in 36/36 dialogues (GPT-4o-mini: 4/36). Our own experiments.",
    facts: [
      'Reasoning off since 24 Nov: 63.5 → 8.7 s and USD 0.0095 → 0.0010 per dialogue; 114–115 of 120 pass.',
    ],
    notes: `[≈ 75 s] Two engineering choices make the dialogues good: how we prompt, and which model writes.
On the left, our prompting techniques: role prompting; the CEFR level described in the prompt; one checked example dialogue per level; prompt chaining, so planning, writing and repairing are separate calls; structured JSON, so Python can read every output; target-word placement in the plan; and automated feedback, which sends failed checks back to the model. Chaining, placement and feedback mattered most.
On the right, the model. ▶ ASK: which model passes the most dialogues? Hands up for DeepSeek, Llama, GPT-4o-mini. ▶ NEXT: the bars race. We ran 36 dialogues per model through the same loop. DeepSeek passed all 36, with the fewest words above the level. Llama is the fastest and cheapest but passed 78 percent, and taking the best of three drafts did not help.
Since then, with reasoning switched off, DeepSeek needs 8.7 seconds and a tenth of a cent per dialogue, and 114 to 115 of 120 dialogues still pass.
These are our own experiments, not independent benchmarks.
▶ NEXT`,
  },

  {
    type: 'tables',
    part: 3,
    title: 'How we measure and tune the tool',
    // level switch: cells with byLevel show only the chosen level's value
    levels: { label: 'Show level', items: ['A1', 'A2', 'B1'] },
    tables: [
      {
        heading: 'How we measure a dialogue (fail → repair)',
        width: 1,
        columns: ['Check', { text: 'A1 / A2 / B1', byLevel: ['A1', 'A2', 'B1'] }],
        rows: [
          ['Words above the level (spaCy vs Goethe / Hueber lists)', { text: '≤ 3% / 5% / 5%', byLevel: ['≤ 3%', '≤ 5%', '≤ 5%'] }],
          ['Average sentence length', { text: '≤ 8 / 10 / 14 words', byLevel: ['≤ 8 words', '≤ 10 words', '≤ 14 words'] }],
          ['Subordinate clauses per sentence', { text: '≤ 0.1 / 0.3 / 0.6', byLevel: ['≤ 0.1', '≤ 0.3', '≤ 0.6'] }],
          ['Readability (Flesch, German)', { text: '≥ 80 / 70 / 55', byLevel: ['≥ 80', '≥ 70', '≥ 55'] }],
          ['Every target word', '≥ 2 uses'],
          ['Grammar and spelling (LanguageTool de-CH)', '0 errors'],
          ['Dialogue length', { text: '80 / 85 / 100 words, +20', byLevel: ['80 words, +20', '85 words, +20', '100 words, +20'] }],
          { muted: true, cells: ['Advice only: German-German words, overused target words', '—'] },
          { muted: true, cells: ['Logged per run: pass rate, loops, time, cost', 'benchmark'] },
        ],
      },
      {
        heading: 'What we tune (src/config.py)',
        width: 1.15,
        columns: ['Setting', 'Now', 'Why: our evidence'],
        rows: [
          ['Model', 'DeepSeek V4.1 Flash', '36 / 36 passed, others 28 / 36'],
          ['Reasoning', 'Off', 'Median 63.5 → 8.7 s; 90% cheaper'],
          ['Provider', 'Skip Novita', 'It kept “thinking” in 5 / 5 calls'],
          ['Temperature', '0.7 write · 0.3 repair', 'Varied dialogues, repeatable fixes'],
          ['Token cap · timeout', '16–24k · 240 s', 'One uncapped call ran 524 s'],
          ['Repair loops', 'Max 3 + fallback', 'Stops repairs going in circles'],
          ['Length target', { text: '80 / 85 / 100 words', byLevel: ['80 words', '85 words', '100 words'] }, 'One limit for all failed at B1'],
          ['Target-word uses', '2–3, never more', '“At least 3” caused overuse'],
          ['Drafts per plan', '1', 'Best of 3 did not help'],
        ],
      },
    ],
    note: 'ß becomes ss before checking. Every setting was tested on the same inputs before it was kept.',
    notes: `[≈ 90 s] On the left: how we know a dialogue is good. (▶ CLICK A1, then B1, top right: the limits get looser as the level rises.) Seven checks can block a dialogue and send it to repair: words above the level, measured with spaCy against the Goethe and Hueber word lists, at most 3 percent at A1 and 5 percent at A2 and B1; sentence length; subordinate clauses; readability; every target word at least twice; grammar and spelling with LanguageTool in its Swiss variant; and the length for the level. Two checks only give advice, and every run logs pass rate, loops, time and cost.
On the right: what we can tune. Each setting is one line in config.py and was tested on the same inputs before we kept it. DeepSeek for quality. Reasoning off: from 63.5 to 8.7 seconds and 90 percent cheaper. One provider ignored that setting, so we skip it. Temperature 0.7 for writing, 0.3 for repairs. Token caps, at most three repair loops, length targets per level, and two to three uses per target word.
The evidence for each change is in the backup slides.
So the tool works technically. But does it help learners? That is Part 4.
▶ NEXT`,
  },

  {
    type: 'roadmap',
    part: 4,
    title: 'Future work: how the study grows',
    question: 'Each study adds hypotheses: from RQ1 (H1, H2) in this prototype to RQ2 (H3) and further work (H4–H7)',
    stages: [
      { tag: 'Done ✔', status: 'done', heading: 'Interviews and prototype',
        text: '50+ talks, 10+ groups, 6 interviews; the tool is built; 114–115 of 120 dialogues pass the checks.' },
      { tag: 'Study 2 · this prototype', status: 'now', heading: 'Acceptance (RQ1)',
        text: 'Newcomers use our tool and ChatGPT, in counterbalanced order; TAM usefulness and SUS.',
        adds: [
          { id: 'H1', text: 'more useful than ChatGPT' },
          { id: 'H2', text: 'usability above average' },
        ] },
      { tag: 'Study 3', status: 'later', heading: 'Expert review',
        text: '2 German teachers rate 20 dialogue pairs blind, on a 1–5 scale.',
        adds: [{ id: 'H4', text: 'level-fit advantage larger at A1 than at B1' }] },
      { tag: 'Study 4', status: 'later', heading: 'Mechanism and learning (RQ2 and more)',
        text: 'Pre-test → practice → post-test → +1 week, with 70–100 learners.',
        adds: [
          { id: 'H3', text: 'usefulness → intention (RQ2)' },
          { id: 'H5', text: 'self-efficacy rises more' },
          { id: 'H6', text: 'more words recalled' },
          { id: 'H7', text: 'anxious learners gain more' },
        ] },
      { tag: 'Study 5', status: 'later', heading: 'New user group',
        text: 'Interviews with parents and primary teachers; children’s word lists and school situations; the same benchmark.' },
    ],
    growth: 'Lab metrics (done) → RQ1 with learners (H1, H2) → teachers (H4) → mechanism and learning over weeks (H3, H5–H7) → children',
    note: 'The order follows FEDS (Venable et al., 2016): from cheap, artificial tests towards real use.',
    notes: `PART 4 · NEXT STEPS (≈ 3 min)
[≈ 60 s] Here is how the study grows. We have done the interviews and built the prototype, and it passes our own checks.
The next study tests this prototype, RQ1: newcomers use our tool and ChatGPT, and we measure H1 and H2, usefulness and usability.
Then each study adds hypotheses. Study 3: teachers rate the dialogues blind, which tests H4, whether our advantage in level fit is largest at A1. Study 4 runs over weeks with 70 to 100 learners: RQ2, whether usefulness explains the intention to use, and the learning effects, self-efficacy, vocabulary recall, and whether anxious learners gain most.
Study 5 brings in the new user group, children, with their own word lists and school situations.
The order follows the FEDS framework: from cheap, artificial tests towards real use.
▶ NEXT`,
  },

  {
    type: 'table',
    part: 4,
    size: 'small',
    title: 'Five studies, and how to run them',
    focus: 1, // Study 2 highlighted, the others dimmed; click a row to focus it
    columns: ['Study', 'Who', 'How', 'Measures (source)'],
    rows: [
      ['1 · Interviews ✔', 'Newcomers: 50+ talks, 10+ groups, 6 recorded', 'Done: problems, needs, expectations', 'Qualitative'],
      ['2 · Acceptance (RQ1: H1, H2)', '12–34 newcomers, A1–B1', 'Both tools, counterbalanced: comparison design after Lin & Lin (2026)', 'TAM usefulness and ease of use (Davis, 1989); SUS (Brooke, 1996)'],
      ['3 · Expert review (H4)', '2 German teachers', 'Rate 20 dialogue pairs (ours vs ChatGPT), source hidden', 'Rubric 1–5: naturalness, level, Swissness, usefulness, accuracy; agreement ICC (Koo & Li, 2016)'],
      ['4 · Mechanism and learning (RQ2: H3; H5–H7)', '70–100 learners, 2–4 weeks', 'Pre-test → practice → post-test → +1 week', 'Self-efficacy (Bandura, 2006); speaking anxiety (Woodrow, 2006); VKS (Wesche & Paribakht, 1996); TAM2 intention (Venkatesh & Davis, 2000)'],
      ['5 · New user group', 'Parents, primary teachers, children grades 1–3', 'More interviews; then children’s word lists and the same benchmark', 'Needs; pass rate with the children’s lists'],
    ],
    note: 'Study 2 tests this prototype version (RQ1: H1, H2); studies 3–5 cover RQ2 and further future work.',
    notes: `[≈ 60 s] And this is how to run each study.
Study 1, the interviews, is done.
(Study 2 is highlighted; click another row to focus it, or click the highlighted row to show all.)
Study 2 tests this prototype, RQ1: newcomers use both tools in counterbalanced order, compared the way Lin and Lin compared a tutor with ChatGPT. We measure usefulness and ease of use with the Technology Acceptance Model, and usability with SUS.
Study 3: two German teachers rate twenty dialogue pairs without knowing which tool wrote them, on a 1-to-5 rubric, and we report how well they agree.
Study 4, over several weeks with 70 to 100 learners: the intention to use the tool for RQ2, plus self-efficacy, speaking anxiety as Lin and Lin measured it, and word knowledge before, after and one week later.
Study 5: interviews with parents and teachers for the children's group, then children's word lists and the same benchmark.
▶ NEXT`,
  },

  {
    type: 'end',
    title: 'Danke · Merci · Grazie',
    subtitle: 'Questions?',
    contact: 'Grüezi Deutsch · DPE project, BFH',
    qr: appLink, // poster end slide with a big QR code: try the app
    notes: `CLOSING (≈ 20 s)
To sum up: we built a tool for a gap we lived ourselves. It works technically, and we know exactly how to test whether it helps learners.
Leaving your country and your family is brave enough; we want to make arriving a little easier.
Danke, merci, grazie. We look forward to your questions. The QR code opens the app: try it yourself.
(For Q&A: the appendix after this slide has the references, resources, design links, acknowledgement and the six interviews. The older backup slides are a separate deck: backup.html. Option+O opens the overview.)`,
  },

  // ═══ APPENDIX (`backup: true`): shown after the end slide, numbered "Appendix n" ═══
  // References, resources, design links, acknowledgement and the six interviews.
  // The older backup slides are a separate deck: src/backup-slides.js → backup.html.

  {
    type: 'questionnaire',
    backup: true,
    kicker: 'Study 2 · tests Hypothesis 2 (H2): usability above average, SUS > 68',
    title: 'Sample: the System Usability Scale (SUS)',
    intro: 'Filled in right after a learner has used the tool. Record your immediate response to each item; if you cannot respond to an item, mark the centre point (3).',
    // items and scale exactly as in Brooke (1996); "system" = the tool being rated
    scale: { points: 5, left: 'Strongly disagree', right: 'Strongly agree' },
    items: [
      'I think that I would like to use this system frequently.',
      'I found the system unnecessarily complex.',
      'I thought the system was easy to use.',
      'I think that I would need the support of a technical person to be able to use this system.',
      'I found the various functions in this system were well integrated.',
      'I thought there was too much inconsistency in this system.',
      'I would imagine that most people would learn to use this system very quickly.',
      'I found the system very cumbersome to use.',
      'I felt very confident using the system.',
      'I needed to learn a lot of things before I could get going with this system.',
    ],
    note: 'Scoring (Brooke, 1996): items 1, 3, 5, 7, 9 count the answer − 1; items 2, 4, 6, 8, 10 count 5 − the answer; the sum × 2.5 is the SUS score (0–100). H2 is supported if the learners’ mean is above 68, the average SUS across studies (Sauro & Lewis, 2016), in a one-sided one-sample test.',
    source: 'Items and scale: Brooke, J. (1996). SUS: A “quick and dirty” usability scale. https://doi.org/10.1201/9781498710411-35 · “system” = the tool being rated (Grüezi Deutsch, then ChatGPT).',
  },

  {
    type: 'references',
    backup: true,
    title: 'References (1/2)',
    // doi: shown as https://doi.org/… ; DOIs checked against Crossref and doi.org on 10 Dec 2026
    items: [
      { text: 'Amstad, T. (1978). Wie verständlich sind unsere Zeitungen? [Doctoral dissertation, University of Zurich]. (German Flesch formula used by textstat.)' },
      { text: 'Ammon, U., Bickel, H., & Lenz, A. N. (Eds.). (2016). Variantenwörterbuch des Deutschen (2nd ed.). De Gruyter.', doi: '10.1515/9783110245448' },
      { text: 'Bandura, A. (2006). Guide for constructing self-efficacy scales. In F. Pajares & T. Urdan (Eds.), Self-efficacy beliefs of adolescents (pp. 307–337). Information Age Publishing.' },
      { text: 'Brooke, J. (1996). SUS: A “quick and dirty” usability scale. In P. W. Jordan, B. Thomas, B. A. Weerdmeester, & I. L. McClelland (Eds.), Usability evaluation in industry (pp. 207–212). Taylor & Francis.', doi: '10.1201/9781498710411-35' },
      { text: 'Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380.', doi: '10.1037/0033-2909.132.3.354' },
      { text: 'Council of Europe. (2020). Common European Framework of Reference for Languages: Learning, teaching, assessment. Companion volume. Council of Europe Publishing.', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages' },
      { text: 'Creswell, J. W., & Plano Clark, V. L. (2018). Designing and conducting mixed methods research (3rd ed.). SAGE.' },
      { text: 'Davis, F. D. (1989). Perceived usefulness, perceived ease of use, and user acceptance of information technology. MIS Quarterly, 13(3), 319–340.', doi: '10.2307/249008' },
      { text: 'Flesch, R. (1948). A new readability yardstick. Journal of Applied Psychology, 32(3), 221–233.', doi: '10.1037/h0057532' },
      { text: 'Gregor, S., & Hevner, A. R. (2013). Positioning and presenting design science research for maximum impact. MIS Quarterly, 37(2), 337–355.', doi: '10.25300/MISQ/2013/37.2.01' },
      { text: 'Hevner, A. R. (2007). A three cycle view of design science research. Scandinavian Journal of Information Systems, 19(2), 87–92.', url: 'https://aisel.aisnet.org/sjis/vol19/iss2/4' },
      { text: 'Hu, M., & Nation, I. S. P. (2000). Unknown vocabulary density and reading comprehension. Reading in a Foreign Language, 13(1), 403–430.', doi: '10.64152/10125/66973' },
      { text: 'Huang, J., Chen, X., Mishra, S., Zheng, H. S., Yu, A. W., Song, X., & Zhou, D. (2024). Large language models cannot self-correct reasoning yet. ICLR 2024.', doi: '10.48550/arXiv.2310.01798' },
      { text: 'Koo, T. K., & Li, M. Y. (2016). A guideline of selecting and reporting intraclass correlation coefficients for reliability research. Journal of Chiropractic Medicine, 15(2), 155–163.', doi: '10.1016/j.jcm.2016.02.012' },
    ],
  },

  {
    type: 'references',
    backup: true,
    title: 'References (2/2)',
    items: [
      { text: 'Laufer, B. (1989). What percentage of text-lexis is essential for comprehension? In C. Laurén & M. Nordman (Eds.), Special language: From humans thinking to thinking machines (pp. 316–323). Multilingual Matters.' },
      { text: 'Li, Y., Qu, S., Shen, J., Min, S., & Yu, Z. (2024). Curriculum-driven EduBot: A framework for developing language learning chatbots through synthesizing conversational data. In Proceedings of SIGDIAL 2024 (pp. 400–419). ACL.', doi: '10.18653/v1/2024.sigdial-1.35' },
      { text: 'Lin, C.-C., & Lin, V. (2026). Tool or tutor? A dynamic assessment-informed comparison of pedagogical AI agents and general-purpose GenAI for EFL speaking development and anxiety. System, 143, Article 104157.', doi: '10.1016/j.system.2026.104157' },
      { text: 'Malik, A., Mayhew, S., Piech, C., & Bicknell, K. (2024). From Tarzan to Tolkien: Controlling the language proficiency level of LLMs for content generation. In Findings of ACL 2024 (pp. 15670–15693). ACL.', doi: '10.18653/v1/2024.findings-acl.926' },
      { text: 'Peffers, K., Tuunanen, T., Rothenberger, M. A., & Chatterjee, S. (2007). A design science research methodology for information systems research. Journal of Management Information Systems, 24(3), 45–77.', doi: '10.2753/MIS0742-1222240302' },
      { text: 'Sauro, J., & Lewis, J. R. (2016). Quantifying the user experience: Practical statistics for user research (2nd ed.). Morgan Kaufmann. ISBN 978-0-12-802308-2.' },
      { text: 'Simon, H. A. (1955). A behavioral model of rational choice. The Quarterly Journal of Economics, 69(1), 99–118.', doi: '10.2307/1884852' },
      { text: 'Venable, J., Pries-Heje, J., & Baskerville, R. (2016). FEDS: A framework for evaluation in design science research. European Journal of Information Systems, 25(1), 77–89.', doi: '10.1057/ejis.2014.36' },
      { text: 'Venkatesh, V., & Davis, F. D. (2000). A theoretical extension of the technology acceptance model: Four longitudinal field studies. Management Science, 46(2), 186–204.', doi: '10.1287/mnsc.46.2.186.11926' },
      { text: 'Webb, S. (2007). The effects of repetition on vocabulary knowledge. Applied Linguistics, 28(1), 46–65.', doi: '10.1093/applin/aml048' },
      { text: 'Wesche, M., & Paribakht, T. S. (1996). Assessing second language vocabulary knowledge: Depth versus breadth. The Canadian Modern Language Review, 53(1), 13–40.', doi: '10.3138/cmlr.53.1.13' },
      { text: 'Woodrow, L. (2006). Anxiety and speaking English as a second language. RELC Journal, 37(3), 308–328.', doi: '10.1177/0033688206071315' },
      { text: 'Wu, T., Terry, M., & Cai, C. J. (2022). AI chains: Transparent and controllable human-AI interaction by chaining large language model prompts. In Proceedings of CHI 2022 (pp. 1–22). ACM.', doi: '10.1145/3491102.3517582' },
    ],
    note: 'DOIs checked against Crossref and doi.org (10 Dec 2026). Sources without a DOI are listed with a link or without one.',
  },

  {
    type: 'references',
    backup: true,
    title: 'Resources and tools',
    columns: 3,
    groups: [
      {
        heading: 'Our tool and slides',
        items: [
          { text: 'Grüezi Deutsch app (Streamlit)', url: 'https://gruezi-deutsch-bbqsavgpef2gthsxzqz6kn.streamlit.app/' },
          { text: 'These slides', url: 'https://bajpaih22.github.io/gruezi-deutsch-deck/' },
          { text: 'Backup slides (for Q&A)', url: 'https://bajpaih22.github.io/gruezi-deutsch-deck/backup.html' },
          { text: 'Slide source code', url: 'https://github.com/BajpaiH22/gruezi-deutsch-deck' },
        ],
      },
      {
        heading: 'Language data and frameworks',
        items: [
          { text: 'fide: Swiss framework for the language learning of migrants (SEM)', url: 'https://www.fide-service.ch' },
          { text: 'CEFR level descriptors (Council of Europe)', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages' },
          { text: 'Goethe-Institut word lists (Goethe-Zertifikat A1–B1)', url: 'https://www.goethe.de' },
          { text: 'Hueber word lists', url: 'https://www.hueber.de' },
          { text: 'Helvetisms: Variantenwörterbuch des Deutschen (Ammon et al., 2016)' },
        ],
      },
      {
        heading: 'Software and models',
        items: [
          { text: 'spaCy (German lemmas)', url: 'https://spacy.io' },
          { text: 'LanguageTool (de-CH grammar and spelling)', url: 'https://languagetool.org' },
          { text: 'textstat (German Flesch reading ease)', url: 'https://github.com/textstat/textstat' },
          { text: 'Streamlit (app) and SQLite (progress)', url: 'https://streamlit.io' },
          { text: 'OpenRouter: DeepSeek V4.1 Flash, Llama 8B, GPT-4o-mini', url: 'https://openrouter.ai' },
        ],
      },
    ],
  },

  {
    type: 'references',
    backup: true,
    title: 'How these slides were designed',
    columns: 2,
    groups: [
      {
        heading: 'Design inspiration',
        items: [
          { text: 'Swiss Style (International Typographic Style)', url: 'https://en.wikipedia.org/wiki/Swiss_Style_(design)' },
          { text: 'Lessons from Swiss Style graphic design (Smashing Magazine)', url: 'https://www.smashingmagazine.com/2009/07/lessons-from-swiss-style-graphic-design/' },
          { text: 'Hans Rosling: The best stats you’ve ever seen (TED)', url: 'https://www.ted.com/talks/hans_rosling_shows_the_best_stats_you_ve_ever_seen' },
          { text: 'Bringing data to life: lessons from Hans Rosling (Ethos3)', url: 'https://ethos3.com/bringing-data-to-life-lessons-from-hans-rosling/' },
          { text: 'Bret Victor: Explorable Explanations', url: 'https://worrydream.com/ExplorableExplanations/' },
          { text: 'Nicky Case: Explorable Explanations', url: 'https://blog.ncase.me/explorable-explanations' },
          { text: 'Interactive presentation ideas (Visme)', url: 'https://visme.co/blog/interactive/interactive-presentation-ideas/' },
          { text: 'Prezi Awards 2018 winners', url: 'https://prezi.com/blog/prezi-awards-2018-winners/' },
        ],
      },
      {
        heading: 'Built with',
        items: [
          { text: 'Claude Code (Anthropic): generated the slide code', url: 'https://claude.com/claude-code' },
          { text: 'React', url: 'https://react.dev' },
          { text: 'Vite', url: 'https://vite.dev' },
          { text: 'Spectacle (slide framework)', url: 'https://github.com/FormidableLabs/spectacle' },
          { text: 'Motion (animations)', url: 'https://motion.dev' },
          { text: 'node-qrcode (QR codes)', url: 'https://github.com/soldair/node-qrcode' },
          { text: 'GitHub Pages (hosting)', url: 'https://pages.github.com' },
        ],
      },
    ],
  },

  {
    type: 'split',
    backup: true,
    size: 'small',
    title: 'Acknowledgement',
    left: {
      heading: 'The slides: made with Claude Code',
      items: [
        'Claude Code built the slide layout, the Swiss poster design, the animations and the code.',
      ],
    },
    right: {
      heading: 'The content: our own work',
      items: [
        'The content of this presentation is our own and was not created by Claude.',
        'The research idea, the interviews, the literature, the Grüezi Deutsch tool, the experiments and the results are the work of our team.',
      ],
    },
  },

  {
    type: 'table',
    backup: true,
    size: 'xsmall', // compact table: 6 participants × 7 columns
    title: 'The six recorded interviews (P01–P06)',
    columns: ['ID', 'Level', 'Native language', 'Situations they described', 'Unknown words: everyday / formal text', 'Biggest problem', 'Wants in a tool'],
    rows: [
      ['P01', 'B2', 'Turkish', 'Teaching a music lesson; serious discussions (interviews, politics); official letters', '0 / 1', 'Precise words for complex thoughts; unfamiliar words', 'Translations, related words and synonyms; audio for Swiss words; speaking practice'],
      ['P02', 'B2, working towards C1', 'Turkish', 'Supermarket; career event; group conversations', '0 / 0', 'Finding people to speak German with; fast Swiss German', 'Everyday Swiss dialogues, exercises, useful phrases, words reused in new texts'],
      ['P03', 'A2', 'Malayalam', 'Meeting new people; ticket inspection; asking the way; job interview; permit form', '0 / 2', 'Irregular classes; scattered learning resources', 'Dialogues for their situation, level control, translation, optional audio, new words highlighted'],
      ['P04', 'A2, preparing for B1', 'Swahili', 'Emergency department; B1 exam; professional conversations', '0 / 2', 'Almost nobody to practise with; texts too hard or too repetitive', 'Level test, words with pictures, words in context, step-by-step progress'],
      ['P05', 'B1', 'Russian', 'Bank visit with account questions', '0 / 4', 'Fear of speaking and making mistakes; Swiss German', 'Choose role and situation; Standard German and Swiss German side by side'],
      ['P06', 'A1.3', 'Hindi', 'Library; phone call to a hospital; job emails; German class', '0 / not counted', 'Unexpected questions in Swiss German; switching to English', 'Dialogues at their level for real situations, explanations, local Swiss words'],
    ],
    note: 'About 30–47 minutes each, October 2026. Anonymised: participant IDs only, places and personal details removed; answers edited for clarity, not verbatim.',
  },

  {
    type: 'tables',
    backup: true,
    size: 'xsmall',
    title: '18 real situations from the interviews',
    tables: [
      {
        heading: 'Situations 1–9',
        wrap: true,
        columns: ['Who', 'Situation', 'What was difficult'],
        rows: [
          ['P01', 'Music lesson with a Swiss student', 'Some specific words; context helped'],
          ['P01', 'Serious discussion (interview, politics)', 'Not precise enough words'],
          ['P01', 'Letters from an authority', 'Official words; checks with a translator'],
          ['P02', 'Supermarket: asking staff for a product', 'Fast speech, local expressions'],
          ['P02', 'Career event: CV and motivation', 'Professional vocabulary'],
          ['P02', 'Group conversation', 'Fast talk, Swiss German expressions'],
          ['P03', 'First meeting with new people', 'Dialect and filler words, articles, Sie/du'],
          ['P03', 'Ticket inspection: Swiss pass forgotten', 'Finding the words to explain'],
          ['P03', 'Asking the way in a building', 'Older speakers, tenses, phrasing a request'],
        ],
      },
      {
        heading: 'Situations 10–18',
        wrap: true,
        columns: ['Who', 'Situation', 'What was difficult'],
        rows: [
          ['P03', 'University job interview', 'Introducing oneself in basic German'],
          ['P03', 'Residence permit renewal form', 'Formal administrative wording'],
          ['P04', 'Emergency department', 'Staff started in Swiss German, then switched'],
          ['P04', 'B1 exam preparation', 'Exam anxiety, advanced language'],
          ['P05', 'Bank: account and finance questions', 'A few words; fast speech'],
          ['P06', 'Library: all books on one card', 'Dialect; asked for Standard German'],
          ['P06', 'Phone call to a hospital reception', 'Unexpected question; switched to English'],
          ['P06', 'Job-application emails', 'Translation too direct; local conventions'],
          ['P06', 'German class', 'Swiss words differ from course German'],
        ],
      },
    ],
    note: 'One row per concrete situation. These situations are input examples for the dialogues the tool generates.',
  },
];
