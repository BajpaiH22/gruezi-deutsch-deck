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
  // ═══ MAIN DECK: 15 slides in four parts (9 Dec 2026) ═══════════════
  // Part 1 · Why · Part 2 · Literature & design · Part 3 · The tool · Part 4 · Next steps

  {
    type: 'title',
    kicker: 'DPE project · Grüezi Deutsch',
    title: 'Grüezi Deutsch',
    subtitle: 'Helping newcomers practise the German Switzerland actually speaks',
    poster: true,       // big left-aligned poster title; letters flip like a departure board
    agenda: partLabels, // the four parts as stations of a route
    qr: [appLink, deckLink],
    notes: `OPENING (≈ 30 s)
Grüezi and good morning. We are [names], and this is Grüezi Deutsch: an app that helps newcomers practise the High German of Switzerland.
Our goal is simple: help people integrate in Switzerland better and faster. Leaving your country and your family is brave enough. We want to make the next step a little easier.
(Optional) Two QR codes: the left one opens the app, the right one these slides.
▶ NEXT`,
  },

  {
    type: 'evidence',
    part: 1,
    title: 'Why we had this idea',
    guess: 'Guess first: how many newcomers did we talk to?', // numbers show "?" until the next click
    stats: [
      { value: 50, suffix: '+', label: 'informal conversations (not recorded)' },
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
    notes: `PART 1 · Need (≈ 5 min)
[≈ 60 s] Why did we have this idea? Because we are the users. We came to Switzerland to study and to work, and we started learning German.
We assumed that Swiss Hochdeutsch was the same as German Hochdeutsch; some of us even took classes at German institutes.
▶ ASK the room: how many newcomers do you think we talked to? ▶ NEXT: the numbers count up.
To verify the problem, we did more than 50 informal conversations, more than 10 group discussions and 6 detailed recorded interviews.
▶ NEXT`,
  },

  {
    type: 'venn',
    part: 1,
    title: 'From “CH” to Swiss High German',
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
      button: 'Quiz: what do the Swiss say?',
      heading: 'What do the Swiss say?',
      pairs: [
        { de: 'Fahrrad', ch: 'Velo', origin: 'from French: vélo' },
        { de: 'Bahnsteig', ch: 'Perron', origin: 'from French' },
        { de: 'Fahrkarte', ch: 'Billett', origin: 'from French: billet' },
        { de: 'Bürgersteig', ch: 'Trottoir', origin: 'from French' },
        { de: 'Straße', ch: 'Strasse', origin: 'ss, never ß' },
      ],
    },
    notes: `[≈ 60 s] Let me show you the difference. Why is Switzerland "CH"? It stands for Confoederatio Helvetica, the Latin name of the country. From Helvetica comes the word Helvetism: a word or usage that is typical of Switzerland.
▶ NEXT (the diagram appears)
On the left, Hochdeutsch: the standard German of courses and textbooks, for example Fahrrad or Bahnsteig.
▶ CLICK the right circle: Helvetisms, Swiss words like Velo, Perron or Billett. Many came from French.
▶ CLICK the overlap: Swiss Standard German. Standard grammar, but Swiss words, Swiss conventions, and never an ß. This overlap is what newcomers actually meet every day, and this is where our app works.
▶ CLICK "Quiz" (optional, ≈ 30 s): read the German word, ask the room for the Swiss word, then click the card to flip it. Velo, Perron, Billett: most came from French.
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
    notes: `[≈ 45 s] We could not do everything, so we set limits on purpose. Herbert Simon calls this bounded rationality: we decide within limits of time, information and brainpower. For us: one semester, interviews plus course knowledge, and four people.
(The phrase changes by itself; click it to replay.)
So we did not choose Schweizerdeutsch, the dialect. It differs from region to region and has no standard spelling. We chose Swiss Standard German: "Wo isch de Perron 3?" becomes "Wo ist der Perron 3?". We keep the Swiss word Perron, but not the dialect.
▶ DRAG the red handle back and forth: "isch" and "de" change, the red word Perron stays.
And we cover the first three CEFR levels, A1, A2 and B1: the range of the Swiss fide language tests for migrants.
▶ NEXT`,
  },

  {
    type: 'split',
    part: 1,
    size: 'small',
    title: 'A second user group, found in an interview',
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
    note: 'Emerging: one interview so far. The same design can be reused with children’s word lists and school situations (see appendix: reuse table).',
    notes: `[≈ 50 s] In one of our interviews we found a user group we had not planned for.
A mother told us that her family moved from the French-speaking part of Switzerland to the German-speaking part. Her son is in grade 3. At school and with his friends he meets Schweizerdeutsch and Swiss Standard German. The parents do not know the language, so they cannot help him practise.
Children like him need a digital tool that is very easy to use and that needs only a small vocabulary, because they can be in grade 1, 2 or 3.
It is one interview, so we call it an emerging finding, not a result. But the same design, with children's word lists and school situations, could serve this second group.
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
          ['ChatGPT and other general AI', 'No reliable level control; German-German words; nothing checks the output'],
          ['Courses and textbooks (DaF)', 'The Swiss variety is rarely taught'],
          ['fide (Swiss framework for migrants)', 'Everyday scenarios A1–B1, but no practice tool'],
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
    note: 'To our knowledge, from a first literature search, not yet a systematic review.',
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
    notes: `[≈ 45 s] Our method is Design Science Research. The six blocks are the Peffers process: problem identification, objectives, design and development, demonstration, evaluation and communication.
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
    notes: `PART 3 · THE TOOL (≈ 4 min)
[≈ 70 s] This is the architecture. The learner chooses a situation, a level and target words.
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
    guess: 'Which model passes the most dialogues? Hands up!', // bars stay hidden until the next click, then race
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
The evidence for each change is in the appendix.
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
    qr: [appLink, deckLink], // poster end slide with big QR codes
    notes: `CLOSING (≈ 20 s)
To sum up: we built a tool for a gap we lived ourselves. It works technically, and we know exactly how to test whether it helps learners.
Leaving your country and your family is brave enough; we want to make arriving a little easier.
Danke, merci, grazie. We look forward to your questions. The QR codes open the app and these slides on your phone.
(For Q&A: the appendix comes after this slide; the demo video is Appendix 1. Option+O opens the overview to jump to any slide.)`,
  },

  // ═══ APPENDIX (`backup: true`): shown after the end slide, numbered "Appendix n" (for Q&A) ═══
  // Remove `backup: true` from a slide and move it up to put it back in the main deck.

  {
    type: 'video',
    backup: true,
    title: 'Demo: registering at the Gemeinde, A1 and A2',
    src: '/demo 1.mp4', // file in the public repo: public/demo 1.mp4
    placeholder: 'Demo video goes here: public/demo 1.mp4 in the public deck repository.',
    caption: 'Screen recording of the prototype (43 s).',
    notes: `[≈ 60 s] Let me show you the prototype. The video plays muted, 43 seconds; talk over it.
(0–10 s) The learner chooses the situation, registering at the Gemeinde, level A1, and the target words. Then: generate. Instead of a spinner, the learner sees each step: plan, write, check.
(10–21 s) The A1 dialogue and its metrics: it passed after one repair loop, with 0 percent words above the level, readability 86 and 72 words.
(21–24 s) Below the dialogue: the exercises, such as sentence order and comprehension questions.
(24–27 s) "Wörter wiederholen": the target words come back for spaced review.
(27–39 s) The same situation at A2, with new target words like Ausweis, Kopie and Familienstand: ready in about 6.5 seconds, a longer dialogue, and its metrics.
(39–43 s) The benchmark page: every dialogue is logged and checked. Here, two dialogues, both passed within three loops, 9.9 seconds on average.
▶ NEXT`,
  },

  {
    type: 'table',
    backup: true,
    size: 'small',
    title: 'What exists, and what is missing',
    columns: ['Existing approach', 'What it does well', 'What is missing'],
    rows: [
      ['ChatGPT and other general AI', 'Fluent answers on any topic', 'No reliable level control; German-German words; nothing checks the output'],
      ['Courses and textbooks (DaF)', 'Structured CEFR progression', 'The Swiss variety is rarely taught: German is treated as one standard'],
      ['fide (Swiss framework for migrants)', 'Official everyday scenarios, A1–B1', 'A framework and a test, not a practice tool'],
      ['EduBot (Li et al., 2024)', 'Chat partner built from a curriculum', 'English only; no automatic checks; measured opinions, not learning'],
      ['Pedagogical AI agent (Lin & Lin, 2026)', 'Graduated hints beat plain ChatGPT', 'English speaking practice; no Swiss variety'],
      ['Grüezi Deutsch', 'Level-checked dialogues in Swiss Standard German', { text: '→ the gap we fill', reveal: true }],
    ],
    note: 'To our knowledge, from a first literature search, not yet a systematic review. CEFR prompting alone does not hold the level (Malik et al., 2024).',
    notes: `PART 2 · LITERATURE & RESEARCH DESIGN (≈ 4 min)
[≈ 50 s] Before building, we looked at what exists.
ChatGPT is fluent, but it gives German-German words, and research shows that simply asking it for a CEFR level does not keep the level.
Courses and textbooks teach a clean progression, but the Swiss variety is rarely in them.
fide, the Swiss framework for migrants, has exactly the right everyday scenarios from A1 to B1, but it is a framework and a test, not a practice tool.
EduBot, presented at SIGDIAL 2024, builds a chat partner from a textbook, but in English and without automatic checks. And Lin and Lin showed in 2026 that a designed tutor beats plain ChatGPT, also in English.
▶ NEXT (the last cell appears): nobody we found generates level-checked practice dialogues in Swiss Standard German. That is the gap we fill.
▶ NEXT`,
  },

  {
    type: 'table',
    backup: true,
    size: 'small',
    title: 'Literature',
    columns: ['Finding', 'Source', 'What it means in our tool'],
    rows: [
      ['Learners need about 95% known words to understand a text', 'Laufer (1989); Hu & Nation (2000)', '≤ 5% words above the level (≤ 3% at A1)'],
      ['New words need repeated encounters to be learned', 'Webb (2007)', 'Every target word at least twice'],
      ['Spaced review beats massed practice', 'Cepeda et al. (2006)', 'Spaced-repetition vocabulary review'],
      ['CEFR describes what learners can do at each level', 'Council of Europe (2020)', 'Levels A1–B1; level descriptors in the prompts'],
      ['Asking an LLM for a CEFR level does not hold the level', 'Malik et al. (2024)', 'Python checks the level after writing'],
      ['LLMs struggle to correct themselves without outside feedback', 'Huang et al. (2024)', 'A deterministic checker tells the repairer what is wrong'],
      ['Chaining small prompts makes LLM work controllable', 'Wu, Terry & Cai (2022)', 'Planner → writer → checker → repairer'],
      ['German is pluricentric: Swiss Standard German is a standard of its own', 'Ammon et al. (2016), Variantenwörterbuch', 'Helvetism list; ss instead of ß'],
      ['Designed AI tutors help weaker learners more than open GenAI', 'Lin & Lin (2026)', 'A tool built around the learner, not an open chat'],
    ],
   
    notes: `[≈ 60 s] Every design decision rests on research. Three examples.
First: learners need about 95 percent known words to understand a text. So at most 5 percent of the words may be above the learner's level, and at A1 we are stricter, 3 percent.
Second: new words need repeated encounters. So every target word appears at least twice, and the app schedules spaced reviews.
Third, on the AI side: asking a model for a level is not enough, and models struggle to correct their own mistakes without outside feedback. That is why Python checks every dialogue and tells the repairer exactly what is wrong.
And German is pluricentric: Swiss Standard German is a standard of its own, which is why we treat it separately.
▶ NEXT`,
  },

  {
    type: 'table',
    backup: true,
    size: 'small',
    title: 'How we measure a dialogue',
    columns: ['Metric', 'Measured with', 'A1 / A2 / B1', 'Effect'],
    rows: [
      ['Words above the level', 'spaCy lemmas vs Goethe / Hueber word lists', '≤ 3% / 5% / 5%', 'Blocks → repair'],
      ['Average sentence length', 'spaCy', '≤ 8 / 10 / 14 words', 'Blocks → repair'],
      ['Subordinate clauses per sentence', 'spaCy', '≤ 0.1 / 0.3 / 0.6', 'Blocks → repair'],
      ['Readability', 'Flesch reading ease, German (textstat)', '≥ 80 / 70 / 55', 'Blocks → repair'],
      ['Target words', 'spaCy lemma match', 'each ≥ 2× (goal: 3× in 2 forms)', 'Blocks → repair'],
      ['Grammar and spelling', 'LanguageTool, Swiss variant (de-CH)', '0 errors; Swiss words exempt', 'Blocks → repair'],
      ['Dialogue length', 'Word count', '80 / 85 / 100 words, up to +20', 'Blocks → repair'],
      ['German-German words', 'Helvetism list', 'Flagged with the Swiss word', 'Advice only'],
      ['Overuse and repetition', 'spaCy', '≤ 3 uses per target word; echo sentences', 'Advice only'],
      ['Run: pass rate, loops, time, cost', 'Call log per step and provider', '≤ 3 repair loops', 'Benchmark page'],
    ],
    note: 'Swiss spelling is applied before every check: ß becomes ss. A dialogue passes when every blocking check passes.',
    notes: `[≈ 60 s] How do we know a dialogue is good? Seven checks can block it and send it to repair.
Words above the level, measured with spaCy against the Goethe and Hueber word lists: at most 3 percent at A1, 5 percent at A2 and B1. Sentence length. Subordinate clauses. Readability. Every target word at least twice. Grammar and spelling, with LanguageTool in its Swiss variant. And the right length for the level.
Two checks only give advice: German-German words that have a Swiss counterpart, and overused target words.
For every run we also log the pass rate, the repair loops, the time and the cost. That is our benchmark page.
▶ NEXT`,
  },

  {
    type: 'table',
    backup: true,
    size: 'small',
    title: 'What we can tune, and why it is set this way',
    columns: ['Setting (src/config.py)', 'Now', 'Why: our evidence'],
    rows: [
      ['Model', 'DeepSeek V4.1 Flash', '36 / 36 dialogues passed, against 28 / 36 for Llama 8B and GPT-4o-mini'],
      ['Reasoning (“thinking”)', 'Off in every step', 'Median 63.5 s → 8.7 s; USD 0.0095 → 0.0010 per dialogue'],
      ['Provider', 'Skip Novita', 'It kept “thinking” in 5 of 5 calls; all other providers 0'],
      ['Temperature', '0.7 plan and write · 0.3 repairs', 'Varied dialogues, repeatable fixes'],
      ['Output tokens and timeout', '16–24k tokens · 240 s', 'One uncapped call ran 524 s'],
      ['Repair loops', 'Max 3; delete one sentence after 2 failed repairs', 'Stops repairs going in circles (sicher → bestimmt → sicher)'],
      ['Level thresholds', 'Off-level 3 / 5 / 5%; sentence length 8 / 10 / 14', '95% coverage research; CEFR descriptors'],
      ['Length target', '80 / 85 / 100 words, +20 allowed', 'One limit for all levels failed at B1'],
      ['Target-word uses', '2–3, never more', '“At least 3” caused overuse and repeated sentences'],
      ['Drafts per plan', '1', 'Best of 3 drafts did not raise Llama’s pass rate'],
    ],
    note: 'Each setting was changed one at a time and tested on the same inputs against the release before it was kept.',
    notes: `[≈ 60 s] Everything we tuned is one line in config.py, and every setting was tested on the same inputs before we kept it.
The model: DeepSeek, because 36 of 36 dialogues passed. Reasoning switched off: from 63.5 to 8.7 seconds, at a tenth of the cost. One provider ignored that setting, so we skip it.
Temperature 0.7 for writing, so dialogues vary, and 0.3 for repairs, so fixes are repeatable. Token caps and a timeout stop runaway calls. At most three repair loops, with a safety net. The thresholds come from the coverage research, and the length targets per level exist because one limit for all levels failed at B1.
The evidence for each change is in the appendix.
So the tool works technically. But does it help learners? That is Part 4.
▶ NEXT`,
  },

  {
    type: 'table',
    backup: true,
    title: 'Prompting techniques we use',
    size: 'small',
    columns: ['Technique', 'Purpose'],
    rows: [
      ['Role prompting', 'Tells the model what role it plays'],
      ['CEFR descriptions', 'Gives the model clear language-level requirements'],
      ['Few-shot prompting', 'Provides an example dialogue to guide output'],
      ['Prompt chaining', 'Splits planning, writing and repairing into separate tasks'],
      ['Structured JSON', 'Makes output easier for Python to process'],
      ['Target word placement', 'Tells the planner where the words should occur'],
      ['Automated feedback', 'Sends failures back to the model for correction'],
    ],
    notes: `[≈ 40 s] These are the prompting techniques we use: role prompting; CEFR descriptions spelled out in the prompt; one checked example dialogue per level as a few-shot example; prompt chaining; structured JSON, so Python can read every output; target-word placement in the plan; and automated feedback that sends failures back to the model.
The three that mattered most for quality were chaining, placement and feedback.
▶ NEXT`,
  },

  {
    type: 'benchmark',
    backup: true,
    title: 'Which model? 36 dialogues each',
    question: 'Results for 36 dialogues per model using the full loop',
    chartLabel: 'Passed after the loop',
    unit: '%',
    data: [
      { label: 'DeepSeek V4.1 Flash', value: 100, highlight: true },
      { label: 'Llama 8B', value: 78 },
      { label: 'Llama 8B, best of 3', value: 78 },
      { label: 'GPT-4o-mini', value: 78 },
    ],
    // { text, best: true } shows a value in bold green
    columns: ['', 'DeepSeek V4.1 Flash', 'Llama 8B', 'Llama 8B, best of 3 drafts', 'GPT-4o-mini'],
    rows: [
      ['First draft passed', '47%', '33%', '28%', '19%'],
      ['Passed after the loop', { text: '100%', best: true }, '78%', '78%', '78%'],
      ['Words above the level (after loop)', { text: '0.7%', best: true }, '1.9%', '2.1%', '2.0%'],
      ['Words (aim: about 80)', { text: '87', best: true }, '135', '142', '109'],
      ['Target words used 5+ times', { text: '0.28', best: true }, '0.5', '0.94', '0.44'],
      ['Seconds per dialogue', '73', { text: '6', best: true }, '13', '19'],
      ['Cost per dialogue (USD)', '0.0095', { text: '0.0003', best: true }, '0.0010', '0.0012'],
    ],
    note: "DeepSeek's planner placed all target words correctly in 36/36 dialogues (GPT-4o-mini: 4/36). Reported experimental results, not independently validated benchmarks.",
    facts: [
      'Since then (24 Nov): reasoning switched off → median 63.5 s → 8.7 s, USD 0.0095 → 0.0010 per dialogue; 114–115 of 120 still pass.',
    ],
    notes: `[≈ 45 s] Which model should write the dialogues? We ran 36 dialogues per model through the same loop.
DeepSeek passed all 36, with the fewest words above the level and closest to the target length. Llama is the fastest and cheapest, but passed 78 percent, and taking the best of three drafts did not help.
Since then, with reasoning switched off, DeepSeek needs 8.7 seconds and a tenth of a cent per dialogue, and 114 to 115 of 120 dialogues still pass.
These are our own experiments, not independent benchmarks. So the tool works technically. But does it help learners? That is Part 4.
▶ NEXT`,
  },

  {
    type: 'split',
    backup: true,
    size: 'small',
    title: 'Design: teacher know-how, measured',
    left: {
      heading: 'Teacher → our system',
      items: [
        'Knows the words per level → CEFR word lists',
        'Knows Swiss expressions → Helvetism list',
        'Judges the level → Python level checks (spaCy)',
        'Corrects → checker + targeted repair',
        'Prepares material → dialogue, exercises, spaced review',
      ],
    },
    right: {
      heading: 'A good dialogue, in numbers',
      items: [
        '≤ 3% (A1) / ≤ 5% (A2, B1) words above the level',
        'No ß · every target word at least twice',
        'About 7 s; a length that fits the level',
        'Natural, relevant Swiss dialogue (teachers judge)',
        'Words that are practised and remembered (learners judge)',
      ],
    },
    note: 'Why 5%: learners need about 95% known words to understand a text (Laufer, 1989; Hu & Nation, 2000). This mapping is our design hypothesis, not yet validated by teachers.',
    notes: `PART 3 · THE TOOL (≈ 7 min)
[≈ 45 s] We started from what a good teacher does. A teacher knows the words for each level, knows Swiss expressions, judges the level, corrects mistakes and prepares material.
Each of these became part of the system: word lists, a Helvetism list, Python level checks, a checker with targeted repair, and dialogues with exercises.
On the right is what "a good dialogue" means in numbers the code can check. The last two points, naturalness and learning, cannot be measured by code: teachers and learners have to judge them. That is Part 4.
▶ NEXT`,
  },

  {
    type: 'steps',
    backup: true,
    title: 'Prompt engineering: one job, four steps',
    question: "How do we instruct an AI to imitate the expert's process?",
    input: { heading: 'Input', sub: 'Situation + A1/A2/B1 + target words' },
    group: 'Prompt chain',
    steps: [
      { heading: '1. Planner', sub: 'Plans turns and word placement', tone: 'orange' },
      { heading: '2. Writer', sub: 'Creates the dialogue from the plan', tone: 'orange' },
      { heading: '3. Checker', sub: 'Python checks language criteria', tone: 'orange' },
      { heading: '4. Repairer', sub: 'Fixes flagged issues', tone: 'orange' },
    ],
    output: { heading: 'Output', sub: 'Improved dialogue' },
    note: 'Instead of one big prompt, the job is split into smaller tasks.',
    facts: [
      'Temperature 0.3 for repairs makes fixes repeatable.',
      'Without an output-token limit, one DeepSeek call took 9 minutes, so every call is now capped (src/config.py).',
    ],
    notes: `[≈ 45 s] Why four steps and not one big prompt? Because one prompt has to do everything at once, and then it is hard to control.
The planner decides the turns and where each target word goes. The writer writes from that plan. Python checks. The repairer fixes only what was flagged.
Two settings matter: repairs run at temperature 0.3, so fixes are repeatable, and every call has a token limit. Without one, a single call once took nine minutes.
▶ NEXT`,
  },

  {
    type: 'questions',
    backup: true,
    size: 'small',
    title: 'Research questions',
    items: [
      {
        tag: 'RQ1',
        label: 'Acceptance',
        text: 'Compared with ChatGPT, do newcomers find Grüezi Deutsch more useful, and is it easy to use?',
        howLabel: 'Variables',
        how: ['IV: tool (Grüezi Deutsch vs ChatGPT)', 'DV: perceived usefulness · usability', 'Tested by H1, H2'],
        status: [{ text: 'This prototype', tone: 'green' }],
      },
      {
        tag: 'RQ2',
        label: 'Learning and conditions',
        text: 'Does practising improve self-efficacy and vocabulary recall, and does that depend on the CEFR level and on anxiety?',
        howLabel: 'Variables',
        how: ['DV: self-efficacy, vocabulary recall', 'Moderators: CEFR level, speaking anxiety', 'H3–H6'],
        status: [{ text: 'Future work', tone: 'orange' }],
      },
      {
        tag: 'RQ3',
        label: 'Mechanism',
        text: 'Do newcomers intend to use the tool because they find it useful?',
        howLabel: 'Variables',
        how: ['Mediator (M): perceived usefulness', 'Tool → usefulness → intention (TAM)', 'H7'],
        status: [{ text: 'Future work', tone: 'orange' }],
      },
    ],
    note: 'This prototype version answers RQ1. RQ2 and RQ3 follow in later studies (roadmap, Part 4).',
    notes: `[≈ 50 s] Our research question asks: to what extent does our tool help newcomers more than ChatGPT? We split it into three, and this prototype answers the first.
RQ1, acceptance: compared with ChatGPT, do newcomers find our tool more useful, and is it easy to use? That is what we test now.
RQ2, learning and conditions: does practising improve self-efficacy and vocabulary, and does that depend on the level or on anxiety?
RQ3, the mechanism: do people intend to use the tool because they find it useful?
RQ2 and RQ3 need longer studies and more learners, so they are future work, shown in the roadmap at the end.
▶ NEXT`,
  },

  {
    type: 'table',
    backup: true,
    title: 'Hypotheses for this prototype version (RQ1)',
    columns: ['', 'Prediction', 'Variables', 'Scale (source)', 'Type'],
    rows: [
      ['H1', 'Grüezi Deutsch is rated more useful than ChatGPT', 'Tool → perceived usefulness', 'TAM usefulness (Davis, 1989)', 'Confirmatory'],
      ['H2', 'Its usability is above average', 'Usability', 'SUS > 68 (Brooke, 1996; Sauro & Lewis, 2016)', 'Confirmatory'],
    ],
    note: 'H3–H7 (RQ2: self-efficacy, vocabulary recall, CEFR level and anxiety; RQ3: usefulness → intention) are future work: see the roadmap in Part 4.',
    notes: `[≈ 35 s] For this prototype version we test two hypotheses, both with published scales.
H1: newcomers rate our tool as more useful than ChatGPT, measured with the usefulness items of the Technology Acceptance Model.
H2: its usability is above the SUS average of 68.
Everything else, learning effects, the moderators and the mechanism, is future work. Now, Part 3: the tool.
▶ NEXT`,
  },

  {
    type: 'steps',
    backup: true,
    title: 'Evaluation path (FEDS)',
    question: 'How we prove RQ1: from lab tests to real use, each step more realistic',
    input: { heading: 'Same inputs', sub: '20 situations × A1 / A2 / B1 · our tool and ChatGPT' },
    steps: [
      { heading: '1 · Lab metrics', sub: 'Same automatic checks for both. Done for our tool', tone: 'green' },
      { heading: '2 · Expert review', sub: '2 teachers rate 20 dialogue pairs blind, 1–5 scale, agreement (ICC)' },
      { heading: '3 · User study', sub: 'Learners use both tools · TAM · SUS · self-efficacy · word test' },
      { heading: '4 · Field study', sub: 'Weeks of real use. Future work', tone: 'orange' },
    ],
    note: 'Evaluation strategy after FEDS (Venable, Pries-Heje & Baskerville, 2016). Our tool is tuned to the checks, so steps 2–4 are the independent evidence.',
    facts: [
      'Still to decide: the ChatGPT app (copy and paste) or the API?',
      'Still to decide: does “better” mean meeting the criteria, beating ChatGPT, or both?',
    ],
    notes: `PART 4 · NEXT STEPS (≈ 3 min)
[≈ 50 s] For the evaluation we follow the FEDS framework: start with cheap lab tests, then move step by step to real use.
Step 1, lab metrics: both tools through the same automatic checks. That is done for our tool. But our tool is tuned to these checks, so a win there is partly built in.
That is why steps 2 to 4 are the independent evidence: a blind review by teachers, a study with learners, and later a field study over several weeks.
▶ NEXT`,
  },

  {
    type: 'steps',
    backup: true,
    title: 'How we run the learner study (studies 3 and 4)',
    question: 'Within-subjects: every learner practises with both tools',
    input: { heading: 'Week 0', sub: 'Consent · pre-test: self-efficacy, anxiety, word knowledge' },
    steps: [
      { heading: 'Session A', sub: '3 situations with tool 1, about 20 min' },
      { heading: 'Session B', sub: '3 matched situations with tool 2, about 20 min' },
      { heading: 'Right after', sub: 'TAM, SUS and self-efficacy for each tool', tone: 'orange' },
      { heading: '+1 week', sub: 'Delayed word test (VKS)', tone: 'green' },
    ],
    note: 'Half the learners start with Grüezi Deutsch, half with ChatGPT (counterbalancing). Situations are matched in level and topic, so both tools get comparable tasks.',
    facts: [
      'Analysis: paired tests per DV with effect sizes (H1, H3, H4), one-sample SUS test (H2); tool × anxiety (H6) and the TAM mediation (H7) are exploratory.',
      'Ethics: informed consent and anonymised data, as in Lin & Lin (2026).',
    ],
    notes: `[≈ 50 s] This is how studies 3 and 4 run with the same learners.
Week 0: consent and a pre-test. Session A: three situations with one tool. Session B: three matched situations with the other tool. Half of the learners start with ours and half with ChatGPT, so the order cannot decide the result.
Right after each tool: the TAM questions, SUS and self-efficacy. One week later: a word test.
We analyse each hypothesis with a paired test and an effect size, and we follow the same ethics as Lin and Lin: informed consent and anonymised data.
▶ NEXT`,
  },

  {
    type: 'evidence',
    backup: true,
    title: 'Who we built it for, and why',
    stats: [
      { value: 50, suffix: '+', label: 'informal conversations (not recorded)' },
      { value: 10, suffix: '+', label: 'group discussions' },
      { value: 6, label: 'detailed recorded interviews' },
    ],
    cards: [
      {
        heading: 'User group',
        text: 'Newcomers in Switzerland who are learning High German (A1–B1).',
      },
      {
        heading: 'Purpose',
        text: 'Make integration easier and faster by practising real Swiss everyday situations.',
      },
    ],
    footnote: 'Recorded interviews: see appendix. Why A1–B1: the Swiss fide tests cover A1–B1, and naturalisation usually asks for about B1 spoken and A2 written (cantons differ).',
    notes:
      'We talked to more than 50 people informally, ran more than 10 group discussions and did 6 detailed recorded interviews; ' +
      'I conducted one of them. From this we defined our user group and the purpose of the app. ' +
      'Why A1 to B1: the Swiss fide language tests for migrants cover A1 to B1, and naturalisation usually requires about B1 spoken and A2 written, although cantons and communes differ.',
  },

  {
    type: 'title',
    backup: true,
    kicker: 'Emergent finding · evaluation interviews',
    title: 'A new user group',
    subtitle: 'Children of families moving within Switzerland, not only adult newcomers from abroad',
    notes: `Found in our evaluation interviews:
- A mother told us the family moved from the French-speaking part to the German-speaking part of Switzerland.
- Her son is in grade 3 and is learning German at school.
- Speaking Schweizerdeutsch with friends does not give him the practice he needs.
Why Grüezi Deutsch helps:
- He can practise everyday situations with the right words and grammar.`,
  },

  {
    type: 'questions',
    backup: true,
    title: 'Our research question',
    items: [
      {
        tag: 'RQ1',
        label: 'How much better, and when?',
        text: 'To what extent, and under which conditions, can a CEFR-level-adaptive generative AI practice tool improve newcomers’ ability to practise everyday communication situations in Swiss Standard German compared to general-purpose AI tools such as ChatGPT?',
        how: [
          'Phase 1 · Interview newcomers',
          'Phase 2 · Build: the LLM writes, spaCy measures, Python decides',
          'Phase 3 · Our tool vs ChatGPT on the same inputs, with learners',
        ],
        status: [
          { text: 'Phases 1–2: done', tone: 'green' },
          { text: 'Phase 3: not started', tone: 'orange' },
        ],
      },
    ],
    note: 'Our first question, which steps the LLM, spaCy or Python should do, is now the design part of RQ1 (Phase 2). A possible new user group came up later as an emergent finding (end of the deck).',
    notes: `RQ1 is the main claim: our tool helps newcomers practise better than simply asking ChatGPT. We ask how much better, and for which levels and situations, and we want to show it with data, not opinion.
Phase 1, the interviews, is done. Phase 2, the tool, is built: 114 to 115 of 120 dialogues pass every check. Phase 3, the comparison with ChatGPT, has not run yet.
The new user group, children moving from French- to German-speaking Switzerland, is not a research question: it is an emergent finding from the evaluation interviews, shown at the end.`,
  },

  {
    type: 'table',
    backup: true,
    size: 'small',
    title: 'From RQ1 to testable hypotheses',
    columns: ['', 'Hypothesis', 'How we test it', 'Status'],
    rows: [
      ['H1', 'Newcomers struggle with Swiss Standard German in everyday situations', 'Interviews (Phase 1)', 'Supported (qualitative)'],
      ['H2', 'General AI tools do not give level-appropriate Swiss practice', 'Same inputs and checks: ChatGPT vs our tool', 'Not yet tested'],
      ['H3', 'Learners and teachers rate our dialogues as more natural and useful', 'Blind A/B rating, 1–5 scale', 'Not yet tested'],
      ['H4', 'The app is usable and learners intend to use it', 'SUS (≥ 68) and TAM questionnaire', 'Not yet tested'],
      ['H5', 'Practice improves recall of Swiss everyday words and confidence', 'Word test before, after, +1 week; confidence scale', 'Not yet tested'],
      ['H6', 'Children moving between language regions are a further user group', 'More interviews with parents and teachers', 'Emerging (1 interview)'],
    ],
    note: 'H2–H5 are the measurable parts of RQ1. H6 came up as an emergent finding.',
    notes: `RQ1 is broad, so we split it into hypotheses we can test one by one.
H1, the problem, is supported by our interviews. H2 to H5 are tested in Phase 3: first with the same checks for both tools, then with blind ratings by teachers and learners, then usability with SUS and acceptance with TAM, and a word test.
H6 is new: it came from an evaluation interview and needs more interviews before we can call it validated.`,
  },

  {
    type: 'split',
    backup: true,
    size: 'small',
    title: 'Where we stand: shown and not yet shown',
    left: {
      heading: 'Technical achievements',
      items: [
        'Dialogues for different situations and CEFR levels',
        'Swiss-specific vocabulary',
        'Automated quality checks and repair',
        'Exercises and vocabulary repetition',
        '95–100% pass rate in the DeepSeek experiments (36 and 120 dialogues)',
        'About 8 s per dialogue (was about 64 s), USD 0.001',
      ],
    },
    right: {
      heading: 'Still to validate',
      items: [
        'Better than ChatGPT on the same inputs? (RQ1)',
        'Natural and culturally appropriate, according to teachers?',
        'Useful and intuitive, according to learners?',
        'Do learners retain more words than with other methods?',
        'Is a wait of about 8 seconds acceptable to learners?',
      ],
    },
    notes: 'Technically the prototype works. Whether it helps learners is the open question for our next study.',
  },

  {
    type: 'questions',
    backup: true,
    size: 'small',
    title: 'How we answer RQ1: three phases',
    items: [
      {
        tag: 'Phase 1',
        label: 'Explore',
        text: 'Qualitative: understand the problem, the needs and the expectations.',
        howLabel: 'What we do',
        how: [
          'Interview newcomers',
          'Their challenges in everyday Swiss situations',
          'What they expect from an AI practice tool',
          'Derive design requirements',
        ],
        status: [
          { text: 'Done: 50+ talks · 10+ groups · 6 interviews', tone: 'green' },
          { text: 'Bounded: 6 interviews, not a survey' },
        ],
      },
      {
        tag: 'Phase 2',
        label: 'Design & build',
        text: 'Turn the findings into a tool.',
        howLabel: 'What we do',
        how: [
          'Develop the AI practice tool',
          'Build in the user needs',
          'Adapt situations and language to the CEFR level',
          'Exercises with feedback · spaced repetition',
        ],
        status: [
          { text: 'Built: 114–115 of 120 pass', tone: 'green' },
          { text: 'Bounded: good enough = 6 set criteria' },
        ],
      },
      {
        tag: 'Phase 3',
        label: 'Measure',
        text: 'Quantitative: test the tool empirically.',
        howLabel: 'What we do',
        how: [
          'Compare with ChatGPT on the same inputs',
          'Task performance, usefulness, confidence',
          'Differences across levels and situations',
          'How large each effect is',
        ],
        status: [
          { text: 'Not started', tone: 'orange' },
          { text: 'Bounded: 20 situations · small study' },
        ],
      },
    ],
    principle: {
      label: '⚖ Bounded rationality (Herbert Simon)',
      text: 'One semester, four people, limited information: we satisfice. Each phase stops at “good enough” against stated criteria, not at the optimum.',
    },
    note: 'An exploratory sequential mixed-methods design (Creswell & Plano Clark, 2018).',
    notes: `We answer RQ1 in three phases.
Phase 1 is qualitative: we listened to newcomers in more than 50 conversations, more than 10 group discussions and 6 recorded interviews, to learn what they struggle with and what they expect from an AI tool.
Phase 2 turns that into the tool. The five build steps later in the deck, from understand to deploy, all belong to this phase.
Phase 3 is quantitative: the same inputs go to our tool and to ChatGPT, and we measure task performance, perceived usefulness and confidence, per level and situation, with effect sizes.
Qualitative first, then build, then a quantitative test: that order is called an exploratory sequential mixed-methods design.
Herbert Simon's bounded rationality shapes every phase. With one semester, four people and limited information we cannot optimise, so we satisfice: we set criteria for "good enough" and stop when they are met. That is why Phase 1 has six recorded interviews rather than a survey, why the tool must meet six stated criteria rather than be perfect, and why Phase 3 uses 20 situations at three levels and a small learner study.`,
  },

  {
    type: 'table',
    backup: true,
    title: 'RQ1, part by part',
    columns: ['Part of RQ1', 'What it lets us measure'],
    rows: [
      ['To what extent', 'How large the difference is: task performance, perceived usefulness, confidence and task completion, as an effect size'],
      ['Under which conditions', 'Whether the difference changes with the CEFR level, the type of situation, feedback quality, task design or the learner’s needs'],
      ['Improve newcomers’ ability to practise', 'The outcome for the learner, not only whether the tool runs'],
      ['Compared to general-purpose AI tools', 'A measurable baseline: ChatGPT, given the same inputs'],
    ],
    notes: `Each part of the question tells us what to measure.
"To what extent" means we report how big the difference is, not just yes or no.
"Under which conditions" means we check whether it holds at A1, A2 and B1 and across situations.
"Improve the ability to practise" puts the learner's outcome first, not the tool.
"Compared to ChatGPT" gives us a baseline we can measure against.`,
  },

  {
    type: 'architecture',
    backup: true,
    title: 'The simplified architecture',
    top: { heading: 'Learner', sub: 'Situation · Level · Target words' },
    system: 'Grüezi Deutsch Agent System',
    blocks: [
      { heading: 'Orchestration Engine', sub: 'Controls execution and decision-making' },
      { heading: 'Reasoning Layer', sub: 'Planner → Writer → Checker → Repairer' },
      { heading: 'Tools & Language Resources', sub: 'CEFR · Helvetisms · spaCy · LanguageTool · Python checks' },
    ],
    pair: [
      { heading: 'Memory', sub: 'SQLite · SRS' },
      { heading: 'Observability', sub: 'Checks · metrics' },
    ],
    bottom: { heading: 'Personalized learning output', sub: 'Dialogue · Vocabulary explanations · Exercises' },
  },

  {
    type: 'table',
    backup: true,
    phase: 1,
    title: 'Phase 1 · From expert knowledge to a system',
    columns: ['Human expert', 'Grüezi Deutsch equivalent'],
    rows: [
      ["Teacher's vocabulary knowledge", 'CEFR vocabulary lists'],
      ['Knowledge of Swiss expressions', 'Helvetism database'],
      ["Teacher's level assessment", 'Python level-checking functions'],
      ["Teacher's correction", 'Automated checker + repair loop'],
      ["Teacher's learning materials", 'Dialogue and exercises'],
    ],
    note: "This is the expert-inspired design hypothesis.",
    notes: `Each part of the teacher's knowledge becomes a part of the system.
Be clear: this is our design hypothesis. Teachers have not yet validated how the app behaves.`,
  },

  {
    type: 'bullets',
    backup: true,
    phase: 1,
    title: 'Ideal outcome: a measurable good dialogue',
    reveal: 'click',
    items: [
      "≤ 3% (A1) / ≤ 5% (A2, B1) of words above the learner's level",
      'No ß in the displayed text',
      'Every target word used at least twice',
      'Natural, relevant Swiss dialogue',
      'Words that can be practised and remembered',
      'Fast and reliable enough to use: about 7 s, a length that fits the level',
    ],
    notes: `Instead of "it sounds good", we defined what a good dialogue is in numbers the code can check.
Points 1, 2, 3 and 6 are measured by the code; 4 and 5 still need teachers and learners to judge them.
Point 1 now shows the limits the code uses: 3% at A1, 5% at A2 and B1.
Point 6 came out of the iterations: a median of 7.2 s per dialogue, and a target length of 80, 85 and 100 words per level.
RQ1 compares our tool with ChatGPT on exactly these six criteria.`,
  },

  {
    type: 'stats',
    backup: true,
    phase: 2,
    title: 'Initial results (21 November)',
    items: [
      { value: 0, suffix: ' / 15', label: 'first drafts used every target word at least twice' },
      { value: 139, label: 'words at most per dialogue (range 41–139): too short' },
    ],
    note: 'B1 dialogues also often had very short, A1-like sentences.',
    notes: `Our first drafts were not good enough. Not one of fifteen used every target word twice, the dialogues were short, and B1 sounded like A1.
This is why the next phases matter.`,
  },

  {
    type: 'steps',
    backup: true,
    phase: 3,
    title: 'Phase 3 · Prompt evaluation',
    question: 'How do we know whether the prompts and generated dialogues are actually good?',
    steps: [
      { heading: 'Generate dialogue' },
      { heading: 'Compare against criteria', sub: 'Vocabulary level · target words · grammar · length · Swiss language' },
      { split: [
        { heading: 'Pass', sub: 'Criteria met', tone: 'green' },
        { heading: 'Fail', sub: 'Criteria not met', tone: 'red' },
      ] },
      { heading: 'Analyse results', sub: 'Find recurring weaknesses and limitations' },
    ],
    note: 'We evaluate against measurable criteria, not only whether the dialogue sounds good.',
    facts: [
      'Best prompt setup: plan with word placement plus the two repairs, with DeepSeek.',
      'Its first plan placed every target word correctly in 36 of 36 dialogues, against 4 of 36 for GPT-4o-mini.',
    ],
    notes: `Every dialogue is checked against the same criteria. Passes and fails are both analysed to find patterns.
Our best setup is planning with word placement plus the two repairs, using DeepSeek: its first plan placed every target word correctly in 36 of 36 dialogues, against 4 of 36 for GPT-4o-mini.`,
  },

  {
    type: 'split',
    backup: true,
    phase: 3,
    size: 'small',
    title: 'What evidence exists?',
    left: {
      heading: 'Existing evidence',
      items: [
        '2 AI-written gold/example dialogues',
        'B1 example: 4.8% words above level (passes)',
        'A2 example: 27.8% words above level (fails)',
        'Checker flags words like Schmerzmittel and Versicherungskarte',
      ],
    },
    right: {
      heading: 'Still missing',
      items: [
        'No teacher-labelled gold test set',
        'No completed teacher ratings',
        'No learner study',
        'No evidence yet that learners retain more vocabulary',
      ],
    },
    notes: 'Be honest here: we have technical evidence, but no teacher ratings or learner study yet.',
  },

  {
    type: 'split',
    backup: true,
    phase: 3,
    size: 'small',
    title: 'The evaluation gap',
    left: {
      heading: 'The system can measure',
      items: ['Vocabulary level', 'Word coverage', 'Length and readability', 'Grammar and other predefined checks'],
    },
    right: {
      heading: 'Humans still need to judge',
      items: ['Naturalness', 'Cultural authenticity', 'Teaching usefulness', 'Learner confidence and vocabulary retention'],
    },
    note: 'Automated evaluation measures compliance with programmed criteria. It does not yet establish pedagogical effectiveness.',
    notes: 'The left side we can measure automatically. The right side needs teachers and learners, and that is our next step.',
  },

  {
    type: 'steps',
    backup: true,
    phase: 4,
    title: 'Phase 4 · Iteration and refinement',
    question: 'How do we use evaluation results to make the system better?',
    steps: [
      { heading: '1. Generate', sub: 'Produce a dialogue' },
      { heading: '2. Measure', sub: 'Run the checks' },
      { heading: '3. Identify failures', sub: 'Missing target words, off-level words, structure', tone: 'orange' },
      { heading: '4. Refine prompts & code', sub: 'Plan, prompt, checks, parameters or model', tone: 'orange' },
      { heading: '5. Test again', sub: 'Does the new version improve?', tone: 'green' },
    ],
    loop: 'repeat the cycle',
    notes: 'This is our feedback loop: test, find weaknesses, change the system, test again.',
  },

  {
    type: 'table',
    backup: true,
    phase: 4,
    title: 'What we changed',
    size: 'small',
    columns: ['Before', 'Improvement', 'Why'],
    rows: [
      ['Speaker names counted in checks', 'Check only spoken text', 'Avoid false errors'],
      ['Target words not reliably placed', 'Plan target words per turn', 'Improve word coverage'],
      ['Missing words caused failure', 'Repair by adding new sentences', 'Keep the dialogue, add missing words'],
      ['Generic sentence structures', 'Konjunktiv II at B1', 'Better level-specific dialogue'],
      ['Inconsistent word use', 'One example sentence per target word', 'Guide model usage'],
      ['Poorly controlled output', 'Cap model output tokens', 'Prevent long generation time'],
      ['Target words sometimes missing', 'Check placement before writing', 'Catch failures earlier'],
      ['One temperature for every step', 'Temperature 0.7 for planning and writing, 0.3 for repairs', 'Natural dialogues, repeatable fixes'],
      ['Llama 3.1 8B as the default model', 'Switched to DeepSeek V4.1 Flash', 'Highest pass rate (100%) and fewest off-level words'],
    ],
    notes: `Each change came from a failure we saw in the checks.
The last two rows: planning and writing run at temperature 0.7 for natural variety, repairs at 0.3 so fixes are repeatable; and on 23 November we switched the default model from Llama 3.1 8B to DeepSeek V4.1 Flash after the model comparison.`,
  },

  {
    type: 'beforeafter',
    backup: true,
    phase: 4,
    title: 'Measured improvement',
    pairs: [
      { label: 'Target words used ≥ 2×',
        before: { value: '0 / 15', sub: 'first drafts' },
        after: { value: '100%', sub: 'reported final model outputs' } },
      { label: 'Words above level',
        before: { value: '~5%', sub: 'earlier' },
        after: { value: '0.7–2%', sub: 'refined (approx.)' } },
      { label: 'Post-office dialogue, A1',
        before: { value: '3 loops', sub: 'still did not pass' },
        after: { value: '1 loop', sub: '71 words, each target word 3×, 0% above level' } },
    ],
    note: 'Reported approximate figures. This shows a technical improvement, not yet a proven improvement in learner outcomes.',
    notes: `The same checks show clear progress: all target words now reach the minimum, fewer words are above level, and the post-office dialogue passes in one loop instead of failing after three.
It is a technical improvement; learning outcomes still need to be tested.`,
  },

  {
    type: 'timebar',
    backup: true,
    phase: 4,
    title: 'Why did one dialogue take 88 seconds?',
    question: 'A post-office dialogue (A1) on 24 November: where did the time go?',
    unit: 's',
    total: 88.1,
    segments: [
      { label: 'Plan (LLM)', value: 22.4, sub: '5,457 tokens of hidden “thinking”', tone: 'llm' },
      { label: 'Write (LLM)', value: 60.2, sub: '10,765 tokens of hidden “thinking” for a 340-token dialogue', tone: 'llm' },
      { label: 'Checks (Python)', value: 4.0, sub: 'LanguageTool about 2 s per check, spaCy 0.2 s', tone: 'check' },
      { label: 'Repair (LLM)', value: 1.5, sub: 'one line rewritten', tone: 'repair' },
    ],
    callouts: [
      '94% of what the model produced was hidden “thinking”, not dialogue.',
      'The Python checks were not the problem: about 4 of the 88 seconds.',
    ],
    notes: `This is the run that started the iterations: one dialogue took 88 seconds.
Almost all of it, 82.6 seconds, was the model "thinking" before writing: 22 seconds while planning and 60 seconds while writing. The dialogue itself is only about 340 tokens.
Our own Python checks took about 4 seconds, so the fix had to be in how we call the model.`,
  },

  {
    type: 'benchmark',
    backup: true,
    phase: 4,
    title: 'Iteration 1 · Switch the model’s “thinking” off',
    question: 'The same 36 dialogues with five reasoning settings',
    chartLabel: 'Median seconds per dialogue (lower is faster)',
    unit: ' s',
    data: [
      { label: 'On (before)', value: 63.5 },
      { label: 'Effort “low”', value: 64.8 },
      { label: 'Off: plan only', value: 68.7 },
      { label: 'Off: plan + write', value: 12.3 },
      { label: 'Off everywhere', value: 8.7, highlight: true },
    ],
    columns: ['', 'On (before)', 'Off everywhere'],
    rows: [
      ['Passed after the loop', '36 / 36', '35 / 36'],
      ['First draft passed', '47%', { text: '50%', best: true }],
      ['Seconds: median / p90', '63.5 / 117', { text: '8.7 / 11', best: true }],
      ['Cost per dialogue (USD)', '0.0095', { text: '0.0010', best: true }],
      ['Words (aim: about 80)', { text: '87', best: true }, '102'],
      ['Target words used 5+ times', { text: '0.28', best: true }, '0.64'],
    ],
    note: 'A token cap and effort “low” did not help: only switching the thinking off did. 35/36 vs 36/36 is not a significant difference (p = 1.0).',
    notes: `We tried every reasoning setting OpenRouter offers. A token cap was accepted but ignored, and effort "low" saved no time. Switching only the planner off even made the writer think more.
Switching the thinking off in every step brought the median from 63.5 to 8.7 seconds and the cost from about one cent to a tenth of a cent, with the same pass rate within what 36 dialogues can show.
The price: dialogues got longer, and target words were repeated more often.`,
  },

  {
    type: 'beforeafter',
    backup: true,
    phase: 4,
    title: 'Iteration 2 · Three small fixes',
    pairs: [
      { label: 'Plural at the start: „Ausweise sind …“',
        before: { value: 'Above A1', sub: 'cost an extra repair loop' },
        after: { value: 'On level', sub: 'read as the plural of Ausweis' } },
      { label: 'While the learner waits',
        before: { value: '1 spinner', sub: '88 s without feedback' },
        after: { value: 'Step list', sub: 'each step with its time' } },
      { label: 'Smoke test A1 / A2 / B1',
        before: { value: '88 s', sub: 'post office, A1' },
        after: { value: '6–16 s', sub: 'all passed, no repair loop' } },
    ],
    note: 'We also gave each planned turn a word budget. Without thinking, the writer ignored it in 60% of turns, so length needed a real check (iterations 4 and 6).',
    notes: `Three smaller fixes. spaCy took "Ausweise" at the start of a sentence for an adverb, so a correct A1 word cost a repair loop. The learner now sees each step and how long it took instead of one spinner. And after the change, three new situations at A1, A2 and B1 each finished in 6 to 16 seconds without a repair loop.`,
  },

  {
    type: 'steps',
    backup: true,
    phase: 4,
    title: 'Iteration 3 · A safety net for repair loops',
    question: 'What if the repair keeps swapping one hard word for another?',
    input: { heading: 'Turn 12', sub: '„Wir reparieren sie morgen. Versprochen.“' },
    steps: [
      { heading: 'Repair 1', sub: 'Versprochen → sicher: still above A1', tone: 'red' },
      { heading: 'Repair 2', sub: 'sicher → bestimmt: still above A1', tone: 'red' },
      { heading: 'Python fallback', sub: 'deletes ONE sentence: „Ganz bestimmt.“', tone: 'orange' },
      { heading: 'Check again', sub: 'every check passes', tone: 'green' },
    ],
    output: { heading: 'Turn 12', sub: '„Wir reparieren sie morgen.“' },
    note: 'Python may delete a sentence only if it holds the hard word, has no target word, is not the answer to a question, leaves the turn non-empty, and every check then passes.',
    facts: [
      '36 dialogues: it triggered once and correctly deleted nothing, because the sentence held the target word Preis.',
      '120 dialogues: it once deleted „Bahnhofstrasse 5.“, the answer to „Wo sind Sie genau?“. Since then, answers to questions are never deleted.',
    ],
    notes: `Without reasoning, the repair sometimes went in circles: sicher, bestimmt, sicher again, all above A1. So after two failed repairs on the same problem, Python may delete one sentence, under strict rules.
It is a safety net, not a fix for everything: in 36 dialogues it triggered once and correctly refused. In 120 dialogues it once deleted an important answer, an address in an emergency call. All checks passed, but the checks cannot see whether a dialogue still makes sense. So we added the rule that an answer to a question is never deleted.`,
  },

  {
    type: 'steps',
    backup: true,
    phase: 4,
    title: 'Iteration 4 · One length limit for every level',
    question: 'Length bands with 80 words for A1, A2 and B1: what happened at B1?',
    input: { heading: 'B1 draft', sub: '146 words' },
    steps: [
      { heading: 'Repair 1', sub: '103 words', tone: 'orange' },
      { heading: 'Repair 2', sub: '96 words: under the 100-word limit', tone: 'green' },
      { heading: 'Repair 3', sub: '112 words: longer again', tone: 'red' },
    ],
    output: { heading: 'Result', sub: 'failed: above 100 words' },
    note: 'A1 (83 words) and A2 (88) fitted. B1 did not: first drafts averaged 119 words, and 3 of 12 B1 dialogues stayed above 100.',
    facts: [
      'Lesson 1: B1 needs more words than A1. Its sentences may be almost twice as long.',
      'Lesson 2: a repair must never replace a better version with a worse one.',
    ],
    notes: `Our first length rule used 80 words for every level. That worked for A1 and A2, but not for B1. B1 drafts were much longer, and repairs sometimes made a dialogue longer again, like this one: 146, 103, 96 and then 112 words.
Two lessons went into iteration 6.`,
  },

  {
    type: 'providers',
    backup: true,
    phase: 4,
    title: 'Iteration 5 · Which provider kept “thinking”?',
    question: '6 of 296 calls still “thought” for 32–83 seconds, although we had switched it off',
    route: ['Grüezi Deutsch', 'OpenRouter', 'one of 38 providers'],
    providers: [
      { name: 'Novita', stat: '5 of 5 calls thought', bad: true },
      { name: 'Wafer', stat: '222 calls · 0' },
      { name: 'InferenceNet', stat: '179 calls · 0' },
      { name: 'River', stat: '105 calls · 0' },
      { name: 'Relace', stat: '98 calls · 0' },
      { name: 'Cohere', stat: '90 calls · 0' },
      { name: 'Ionstream', stat: '88 calls · 0' },
      { name: 'OpenInference', stat: '59 calls · 0' },
      { name: 'Reka', stat: '53 calls · 0' },
      { name: 'Alibaba', stat: '52 calls · 0' },
      { name: 'DigitalOcean', stat: '44 calls · 0' },
      { name: 'Fireworks', stat: '44 calls · 0' },
      { name: 'Together', stat: '18 calls · 0' },
      { name: '+ 6 more', stat: '35 calls · 0', more: true },
    ],
    result: 'Fix: our requests skip Novita. Since then, 0 of 844 calls have “thought”.',
    note: '1,092 logged calls on 24 Nov; “· 0” = no call thought. Every call now logs which provider served it.',
    notes: `OpenRouter does not run the model itself: it forwards each request to one of 38 companies that host it. We started logging which one answered each call.
The pattern was clear: all 5 calls served by Novita "thought" anyway, and none of the 1,087 calls from the other providers did. If this were chance, both strays in our first sample landing on Novita would have about a 1 in 7,000 chance.
So we tell OpenRouter to skip Novita, and since then no call has thought.`,
  },

  {
    type: 'rangedots',
    backup: true,
    phase: 4,
    title: 'Iteration 6 · A length target for each level',
    question: 'The same 120 dialogue inputs: release (80 words for every level) vs. experiment (80 / 85 / 100)',
    min: 60,
    max: 130,
    unit: ' words',
    ticks: [60, 80, 100, 120],
    legend: { before: 'Release', after: 'Experiment', target: 'Target', band: 'Accepted length' },
    rows: [
      { label: 'A1', before: 83, after: 79, target: 80, band: 90 },
      { label: 'A2', before: 96, after: 93, target: 85, band: 95 },
      { label: 'B1', before: 122, after: 110, target: 100, band: 110 },
    ],
    facts: [
      'Above the accepted length: 36 of 120 → 1 of 120. Passed: 114 → 115 of 120.',
      'Guard: a longer repair never replaces a better version. It undid 6 such repairs, e.g. 79 → 115 words.',
      'Price: +0.4 repair loops, +2.6 s at p90, +6% cost per dialogue. Not merged yet: the team decides.',
    ],
    notes: `Each level now has its own target: 80 words for A1, 85 for A2 and 100 for B1, with a band that is still accepted.
Watch the green dots: on the same 120 inputs, every level moves to its target, and B1 drops from 122 to 110 words. Only 1 of 120 dialogues is now too long, against 36 before.
A guard makes sure a repair can never replace a better version with a worse one. It costs a little time and money, and the team still has to decide whether to merge it.`,
  },

  {
    type: 'table',
    backup: true,
    phase: 4,
    title: 'Summary of iterations, evidence and decisions',
    size: 'small',
    columns: ['Iteration', 'Change', 'Evidence', 'Decision'],
    rows: [
      ['1 · Thinking off', 'Hidden reasoning off in every step', 'Median 63.5 → 8.7 s; USD 0.0095 → 0.0010; 35 / 36 passed', 'Released'],
      ['2 · Small fixes', 'Plural rule, step-by-step progress, turn budgets', 'Smoke test A1 / A2 / B1: 6–16 s, no repair loop', 'Released'],
      ['3 · Safety net', 'Delete one sentence after 2 failed repairs, strict rules', 'Replayed failure fixed; one harmful deletion → answer rule', 'Merged'],
      ['4 · 80 words for all', 'Length bands with one limit for every level', 'B1: 3 of 12 failed above 100 words', 'Replaced by 6'],
      ['5 · Provider', 'Log the provider of every call; skip Novita', 'Novita 5 / 5 thought, others 0 / 1,087; now 0 / 844', 'Merged'],
      ['6 · Length per level', 'Targets 80 / 85 / 100 and a guard', '115 vs. 114 of 120 passed; 1 vs. 36 too long', 'Team decides'],
    ],
    note: '“Merged” = in the main code, deployed with the next release. Each change was tested separately against the release on the same inputs.',
    notes: 'Six iterations in one day, each tested on its own so we know which change caused which effect.',
  },

  {
    type: 'beforeafter',
    backup: true,
    phase: 4,
    title: 'How much closer to the ideal?',
    pairs: [
      { label: 'Waiting time (median)',
        before: { value: '63.5 s', sub: 'thinking on' },
        after: { value: '8.7 s', sub: 'thinking off' } },
      { label: 'Cost per dialogue',
        before: { value: '$0.0095', sub: 'thinking on' },
        after: { value: '$0.0010', sub: 'about 90% lower' } },
      { label: 'Calls that thought anyway',
        before: { value: '6 / 296', sub: 'all providers' },
        after: { value: '0 / 844', sub: 'Novita skipped' } },
      { label: 'B1 length (target 100)',
        before: { value: '122 words', sub: 'release' },
        after: { value: '110 words', sub: 'experiment' } },
    ],
    note: 'Pass rate (95–100%) and target-word coverage (120 / 120) stayed the same. Not yet measured: naturalness and learning effect.',
    notes: `In one sentence: much faster, much cheaper, no more surprise waits, and closer to the length target, with the same pass rate.
What we still cannot say from these numbers is whether the dialogues read naturally and help learners remember words. That needs teachers and learners.`,
  },

  {
    type: 'steps',
    backup: true,
    phase: 5,
    title: 'Phase 5 · Prototype deployment',
    question: 'Can we turn the improved system into something a learner can actually use?',
    steps: [
      { heading: 'Learner', sub: 'Opens the web app' },
      { heading: 'Streamlit app', sub: 'Select situation and level' },
      { heading: 'Dialogue pipeline', sub: 'Planner · Writer · Checker · Repairer', tone: 'orange' },
      { heading: 'Learning interface', sub: 'Dialogue · exercises · vocabulary review' },
      { heading: 'Learner practises', sub: 'Repeats and reviews vocabulary', tone: 'green' },
    ],
    notes: 'The learner opens the web app, picks a situation and level, the pipeline generates the dialogue, and the learner practises with exercises and vocabulary review.',
  },

  {
    type: 'table',
    backup: true,
    phase: 5,
    title: 'Technology',
    size: 'small',
    columns: ['Component', 'Technology'],
    rows: [
      ['Frontend / app interface', 'Streamlit'],
      ['Deployment', 'Streamlit Community Cloud'],
      ['Source code', 'Private GitHub repository'],
      ['Dialogue generation', 'LLM API'],
      ['Quality control', 'Python checks'],
      ['Learning progress', 'SQLite and spaced repetition'],
      ['Evaluation', 'Benchmark page'],
    ],
    notes: 'A simple, low-cost stack: Streamlit for the app, an LLM API for generation, Python for checks, SQLite for progress.',
  },

  {
    type: 'features',
    backup: true,
    phase: 5,
    title: 'What the prototype offers',
    items: [
      { icon: '💬', heading: 'Dialogue practice', sub: "Scenario-based dialogues adapted to the learner's level" },
      { icon: '✏️', heading: 'Exercises', sub: 'Gap-fill, sentence reordering and comprehension questions' },
      { icon: '🔁', heading: 'Spaced repetition', sub: 'Review vocabulary based on learning progress' },
      { icon: '📊', heading: 'Benchmark', sub: 'View measurements from generated dialogues' },
    ],
    notes: 'Four things a learner, or a teacher, can do in the app today.',
  },

  {
    type: 'steps',
    backup: true,
    title: 'Phase 3: proving RQ1 against ChatGPT',
    question: 'How much better, and under which conditions?',
    input: { heading: 'Same inputs', sub: '20 situations × A1 / A2 / B1 × target words' },
    steps: [
      { split: [
        { heading: 'Grüezi Deutsch', sub: 'plan · write · check · repair', tone: 'green' },
        { heading: 'ChatGPT', sub: 'the prompt a learner would type', tone: 'orange' },
      ] },
      { heading: '1 · Same checks', sub: 'level · ß · target words · Swiss words · length' },
      { heading: '2 · Blind teacher rating', sub: 'naturalness, level and Swissness; source hidden' },
      { heading: '3 · Learner study', sub: 'task performance · usefulness · confidence · completion' },
    ],
    output: { heading: 'Verdict', sub: 'effect size per level and situation' },
    note: 'Our tool is tuned to the checks, so a win on them is partly built in. The teacher rating and the learner study are the independent evidence.',
    facts: [
      'Still to decide: the ChatGPT app (copy and paste) or the API?',
      'Still to decide: does “better” mean meeting the criteria, beating ChatGPT, or both?',
    ],
    notes: `This is how we will answer RQ1 with evidence, not opinion.
Both tools get exactly the same inputs: situation, level and target words. Our tool runs its normal pipeline; ChatGPT gets the prompt a learner would type.
Step 1 scores both with the same checks. Because our tool is tuned to these checks, a win there is partly built in.
So steps 2 and 3 matter most: teachers rate the dialogues without knowing which tool wrote them, and learners practise with both tools. We measure task performance, perceived usefulness, confidence and task completion, plus words remembered after a week and usability (SUS).
A paired test per input, such as the Wilcoxon test, shows whether the difference is real; the effect size shows how large it is. We report it separately for A1, A2 and B1 and for the types of situation: that is the "under which conditions" part of RQ1.`,
  },

  {
    type: 'timeline',
    backup: true,
    title: 'From expert knowledge to a prototype',
    items: [
      { when: '1 · Understand', what: 'Teacher process + criteria' },
      { when: '2 · Engineer', what: 'Plan · write · check · repair' },
      { when: '3 · Evaluate', what: 'Compare models' },
      { when: '4 · Refine', what: 'Fix failures' },
      { when: '5 · Deploy', what: 'Streamlit app' },
    ],
    notes: `We started by defining what a good language teacher would do. We then translated that process into an AI workflow, tested different models and prompts, identified weaknesses, iteratively refined the system and deployed the improved solution as a working prototype.
The technical results are promising, while the pedagogical effectiveness still needs to be validated with teachers and learners.`,
  },

  {
    type: 'quote',
    backup: true,
    text: 'The technical results are promising. The pedagogical effectiveness still needs to be validated with teachers and learners.',
    author: 'Where we stand',
  },

  {
    type: 'quote',
    backup: true,
    text: 'The strength is not just multiple agents. It is LLM generation, deterministic checks, targeted repair and Swiss language resources working together.',
    author: 'Our key insight',
  },

  {
    type: 'table',
    backup: true,
    size: 'small',
    title: 'Emergent finding · What could a new user group reuse?',
    columns: ['Design knowledge', 'Reused as is', 'Swapped for children'],
    rows: [
      ['Measure, don’t trust (DP1)', 'Check layer: spaCy measures, Python decides', 'School word lists, thresholds, length targets'],
      ['Targeted repair (DP2)', 'Repair loop, loop limit, deletion fallback', '—'],
      ['Swiss variety explicit (DP3)', 'Swiss word list, ss instead of ß', '—'],
      ['Situated target words (DP4)', 'Each word twice, exercises, spaced review', 'Situations: school, playground, after-school care'],
      ['Operations', 'Reasoning off, provider exclusion, call logging', '—'],
      ['Evaluation', 'Same inputs, criteria, ChatGPT comparison', 'Primary-school teachers as judges'],
    ],
    note: 'Designed to be reusable, not yet tested. Next: swap the data for this group, rerun the same benchmark, and count which files had to change.',
    notes: `The method stays the same; mostly the language data changes.
Only the word lists, thresholds, situations and the judges change for children. The repair loop, the Swiss rules and the operations stay as they are.
If only data files change and the pass rate holds, the reuse claim is supported. Until then we say "designed to be reusable".`,
  },

/* ── HIDDEN SLIDE: five-phases overview (replaced by the DSR slide) ──
   To show it again, delete this line and the closing line below.

  {
    type: 'phases',
    title: 'How we built it: five phases',
    phases: [
      { heading: 'Solution Understanding', question: 'What does a good expert do?', verb: 'Understand',
        logic: 'define what good language-learning support looks like.' },
      { heading: 'Prompt Engineering', question: 'How do we teach AI to do it?', verb: 'Engineer',
        logic: 'turn that knowledge into prompts, instructions and a workflow.' },
      { heading: 'Prompt Evaluation', question: 'How well does AI perform?', verb: 'Evaluate',
        logic: "measure the AI's performance against evidence and criteria." },
      { heading: 'Iteration & Refinement', question: 'How do we improve it?', verb: 'Refine',
        logic: 'identify failure patterns and improve prompts, code and models.' },
      { heading: 'Prototype Deployment', question: 'Can learners use it?', verb: 'Deploy',
        logic: 'make the improved system accessible as an app.' },
    ],
    loopLabel: 'Future improvements',
    hint: 'Understand what a good expert does → teach AI to imitate it → test → improve → put it into a working app. Click a phase.',
    notes: `Grüezi Deutsch follows a cycle: understand what a good human expert does, teach AI to imitate that process, test how well it performs, improve it, and put it into a working app.
Each phase has evidence behind it, and some things still await validation. Click each box to show its one-line logic.`,
  },
── END HIDDEN SLIDE ─────────────────────────────────────────────── */

/* ── HIDDEN SLIDES: Agentic AI reference-architecture mapping ──────────
   Kept here but not shown. To show them again, delete this line
   and the closing line below.

  {
    type: 'bullets',
    title: 'Does it fit the Agentic AI Reference Architecture?',
    reveal: 'click',
    items: [
      'Yes, quite well, but Grüezi Deutsch is a more constrained, task-specific agent system',
      'It doesn’t have to match every box',
      'We map our existing components to the architectural layers',
      'Strongest matches: Reasoning Layer, Orchestration Engine, Agents, Tools, Memory, Observability',
    ],
    notes: 'Press the right arrow to reveal each point.',
  },

  {
    type: 'table',
    title: 'Mapping (1/2): user, reasoning, agents',
    size: 'small',
    columns: ['Reference architecture', 'Grüezi Deutsch', 'What it does'],
    rows: [
      ['User', 'Learner', 'Selects situation, CEFR level and target words'],
      ['User Goal', 'A suitable Swiss Standard German dialogue', 'Practise a real-life situation at their level'],
      ['Reasoning Layer', 'Planner + Writer + Repairer', 'Plans, generates and improves the dialogue'],
      ['Task decomposition', 'Planner', 'Breaks the dialogue into roles, turns, target words and structure'],
      ['Agent 1', 'Planner', 'Creates a dialogue plan'],
      ['Agent 2', 'Writer', 'Generates the dialogue based on the plan'],
      ['Agent 3', 'Repairer', 'Fixes the specific problems the checker found'],
      ['Orchestration Engine', 'Pipeline / controller (pipeline.py)', 'Controls order, loops, decisions and stopping'],
    ],
  },

  {
    type: 'table',
    title: 'Mapping (2/2): tools, memory, output',
    size: 'small',
    columns: ['Reference architecture', 'Grüezi Deutsch', 'What it does'],
    rows: [
      ['Orchestration Schema', 'Structured plans, JSON outputs, check reports', 'Defines what each step produces and passes on'],
      ['Tools 1, 2', 'Word lists, Helvetism lookup, CEFR resources, checks', 'Factual resources and deterministic validation'],
      ['Systems 1–3', 'Local code, SQLite, language-checking tools', 'Supporting software and data'],
      ['Integration Layer', 'Python functions, model API, Streamlit', 'Connects the components and the external model'],
      ['Agent-to-Agent APIs', 'Planner → Writer → Checker → Repairer', 'Hands structured outputs and issues between steps'],
      ['Memory Management', 'SQLite, review history, spaced repetition', 'Stores word progress and exercise results'],
      ['Observability', 'Check reports, loop history, benchmark, logs', 'Tracks quality, failures, loops and performance'],
      ['Response Personalization', 'Level, situation, target words, Swiss resources', 'Adapts the dialogue to the learner'],
      ['Task Output', 'Dialogue, Swiss-word explanations, exercises', 'A practice experience for the learner'],
    ],
  },
 {
    type: 'layers',
    title: 'What each layer means in our project',
    hint: 'Click a layer to see the detail.',
    layers: [
      {
        letter: 'A', name: 'User & User Goal',
        lead: 'Adult learner of German in Switzerland who wants to practise a real situation at their CEFR level.',
        items: ['Situation (e.g. Arzttermin)', 'Level: A1, A2 or B1', 'Target vocabulary', 'Optional custom situation'],
      },
      {
        letter: 'B', name: 'Reasoning Layer',
        lead: 'Where the LLM-driven roles live.',
        items: ['Planner: roles, structure, goals, target words, key phrases', 'Writer: the dialogue at the right level and in Swiss context', 'Repairer: rewrites only the lines the checker flagged'],
        note: 'Conceptual roles: in the code they are model calls, not independent autonomous agents.',
      },
      {
        letter: 'C', name: 'Orchestration Engine',
        lead: 'pipeline.py is the conductor. It does not write the dialogue, it controls the others.',
        items: ['Which step runs first', 'When the checker runs', 'Whether the Repairer is activated', 'When to stop (max 3 loops)', 'Which dialogue is returned'],
      },
      {
        letter: 'D', name: 'Tools & Systems',
        lead: 'Resources the roles can use.',
        items: ['CEFR word lists · Helvetism list', 'LanguageTool (de-CH) · spaCy', 'Readability and validation functions', 'Systems: Python, Streamlit, SQLite, LLM provider'],
        note: 'Many tools are local Python functions rather than external APIs, but they play the same role.',
      },
      {
        letter: 'E', name: 'Integration Layer',
        lead: 'Connects the components.',
        items: ['Planner output becomes Writer input', 'Check report becomes Repairer input', 'Structured JSON outputs and model API', 'Streamlit ↔ backend ↔ SQLite'],
      },
      {
        letter: 'F', name: 'Memory Management',
        lead: 'Persistent application data and learner progress.',
        items: ['System memory: dialogues, review history, word progress', 'Learner memory: which words to practise again, and when'],
        note: 'No long-running conversational memory between agents; this is app data, not an autonomous agent’s memory.',
      },
      {
        letter: 'G', name: 'Observability',
        lead: 'Checker reports and the benchmark page.',
        items: ['Off-level vocabulary %, sentence complexity', 'Target-word coverage, grammar errors', 'Swiss vocabulary use', 'Loop count, pass/fail, latency, benchmark'],
        note: 'Full per-call logging and traces are proposed improvements.',
      },
      {
        letter: 'H', name: 'Response Personalization',
        lead: 'Built into generation, not a separate agent.',
        items: ['CEFR level and situation', 'Target words and sentence patterns', 'Swiss vocabulary', 'Exercises and spaced repetition'],
      },
    ],
  },

  {
    type: 'table',
    title: 'How we adapt the generic architecture',
    size: 'small',
    columns: ['Generic component', 'For Grüezi Deutsch'],
    rows: [
      ['Agent 1, 2, 3', 'Name them Planner, Writer and Repairer'],
      ['Reasoning Layer', 'Keep it, containing the agent workflow'],
      ['Orchestration Schema', 'Structured outputs, JSON schemas, contracts between modules'],
      ['Orchestration Engine', 'pipeline.py as the central controller'],
      ['Integration Layer', 'Python, model connection and hand-offs'],
      ['Tools', 'CEFR lists, Helvetisms, spaCy, LanguageTool, validation functions'],
      ['Systems 1–3', 'Named supporting systems instead of numbered boxes'],
      ['Memory Management', 'SQLite and spaced-repetition progress'],
      ['Observability', 'Checker, metrics, loop history, benchmark'],
      ['Response Personalization', 'Level, situation, target words, Swiss context'],
      ['Human-in-the-loop', 'Only if a teacher actually reviews output in the workflow'],
    ],
  },

── END HIDDEN SLIDES ─────────────────────────────────────────────── */
];
