# Grüezi Deutsch — speaker script

Generated from the speaker notes in `src/content.js` (run `node scripts-speaker.mjs` after editing them).
23 slides · about 2545 words · about 20 minutes at a calm pace.

## How to open the deck with speaker notes

1. **Audience window:** open https://bajpaih22.github.io/gruezi-deutsch-deck/ on the projector screen and make it full screen (the icon bottom left, or Ctrl+Cmd+F on a Mac).
2. **Presenter window:** in the same browser, open https://bajpaih22.github.io/gruezi-deutsch-deck/?presenterMode=true on your laptop. It shows the notes, a timer, the current and the next slide. Both windows stay in sync.
3. Use the presenter window to move: → or Space for next, ← for back. Option+O shows an overview of all slides (also the backup slides after the end).
4. One screen only: press Option+P (Alt+P on Windows) to switch between the slide and the presenter view.
5. On a Mac, set the projector to **extended display** (System Settings → Displays), not mirroring, so the notes stay on your laptop.

Cues in the script: **▶ NEXT** = press → · **▶ CLICK** = click on the slide **in the audience window** (move the mouse onto the projector screen). Clicks on the Venn diagram, the DSR cycles and the H1–H7 buttons are not mirrored from the presenter window; arrow keys are.

### 1 · Grüezi Deutsch

OPENING (≈ 30 s)

Grüezi and good morning. We are [names], and this is Grüezi Deutsch: an app that helps newcomers practise the German that Switzerland actually speaks.

Our big goal is simple: help people integrate in Switzerland better and faster. Leaving your country and your family is brave enough. We want to make the next step a little easier.

We will go through four parts: why we built it, the literature and our research design, the tool itself, and what comes next.

**▶ NEXT**


---

## Part 1 · Why

### 2 · Why we had this idea

PART 1 · Need (≈ 5 min)

[≈ 60 s] Why did we have this idea? Because we are the users. We came to Switzerland to study and to work, and we started learning German.

We assumed that Swiss Hochdeutsch was the same as German Hochdeutsch; some of us even took classes at German institutes. Then we noticed: the Hochdeutsch at the station, at the Gemeinde or at the doctor's is not exactly the Hochdeutsch of our courses.

Why did we choose this idea? We asked other newcomers: more than 50 informal conversations, more than 10 group discussions and 6 detailed recorded interviews. They told us the same thing, and the tools they use, courses, textbooks and ChatGPT, all teach German as it is spoken in Germany.

Why did we keep going? The interviews confirmed the need, a first prototype for the levels A1 to B1 fits into one semester, and one interview showed us a second user group. I will come back to that in a moment.

**▶ NEXT**

### 3 · From “CH” to Swiss High German

[≈ 60 s] Let me show you the difference. Why is Switzerland "CH"? It stands for Confoederatio Helvetica, the Latin name of the country. From Helvetica comes the word Helvetism: a word or usage that is typical of Switzerland.

**▶ NEXT** (the diagram appears)

On the left, Hochdeutsch: the standard German of courses and textbooks, for example Fahrrad or Bahnsteig.

**▶ CLICK** the right circle: Helvetisms, Swiss words like Velo, Perron or Billett. Many came from French.

**▶ CLICK** the overlap: Swiss Standard German. Standard grammar, but Swiss words, Swiss conventions, and never an ß. This overlap is what newcomers actually meet every day, and this is where our app works.

**▶ NEXT**

### 4 · Scope

[≈ 45 s] We could not do everything, so we set limits on purpose. Herbert Simon calls this bounded rationality: we decide within limits of time, information and brainpower. For us: one semester, interviews plus course knowledge, and four people.

(The phrase changes by itself; click it to replay.)

So we did not choose Schweizerdeutsch, the dialect. It differs from region to region and has no standard spelling. We chose Swiss Standard German: "Wo isch de Perron 3?" becomes "Wo ist der Perron 3?". We keep the Swiss word Perron, but not the dialect.

And we cover the first three CEFR levels, A1, A2 and B1: the range of the Swiss fide language tests for migrants.

**▶ NEXT**

### 5 · A second user group, found in an interview

[≈ 50 s] In one of our interviews we found a user group we had not planned for.

A mother told us that her family moved from the French-speaking part of Switzerland to the German-speaking part. Her son is in grade 3. At school and with his friends he meets Schweizerdeutsch and Swiss Standard German. The parents do not know the language, so they cannot help him practise.

Children like him need a digital tool that is very easy to use and that needs only a small vocabulary, because they can be in grade 1, 2 or 3.

It is one interview, so we call it an emerging finding, not a result. But the same design, with children's word lists and school situations, could serve this second group.

**▶ NEXT**

### 6 · Why it is innovative: exaptation

[≈ 60 s] So why is this innovative? Gregor and Hevner sort design research into four boxes, by whether the problem is known or new, and whether the solution is known or new.

Our techniques are known: prompt chains, CEFR word lists, spaced repetition. Our problems are new: level-checked practice in Swiss Standard German for newcomers, and for children who move between language regions.

That box, bottom right, is called exaptation: carrying a known solution into a new problem. Yes, both groups are small. But no tool we found serves either of them, and exaptation is a recognised research contribution.

And our key insight: it is not the number of agents that makes it work. It is LLM generation, deterministic checks, targeted repair and Swiss language resources working together.

That brings us to Part 2: what already exists.

**▶ NEXT**


---

## Part 2 · Literature & design

### 7 · What exists, and what is missing

PART 2 · LITERATURE & RESEARCH DESIGN (≈ 5 min)

[≈ 50 s] Before building, we looked at what exists.

ChatGPT is fluent, but it gives German-German words, and research shows that simply asking it for a CEFR level does not keep the level.

Courses and textbooks teach a clean progression, but the Swiss variety is rarely in them.

fide, the Swiss framework for migrants, has exactly the right everyday scenarios from A1 to B1, but it is a framework and a test, not a practice tool.

EduBot, presented at SIGDIAL 2024, builds a chat partner from a textbook, but in English and without automatic checks. And Lin and Lin showed in 2026 that a designed tutor beats plain ChatGPT, also in English.

**▶ NEXT** (the last cell appears): nobody we found generates level-checked practice dialogues in Swiss Standard German. That is the gap we fill.

**▶ NEXT**

### 8 · Literature

[≈ 60 s] Every design decision rests on research. Three examples.

First: learners need about 95 percent known words to understand a text. So at most 5 percent of the words may be above the learner's level, and at A1 we are stricter, 3 percent.

Second: new words need repeated encounters. So every target word appears at least twice, and the app schedules spaced reviews.

Third, on the AI side: asking a model for a level is not enough, and models struggle to correct their own mistakes without outside feedback. That is why Python checks every dialogue and tells the repairer exactly what is wrong.

And German is pluricentric: Swiss Standard German is a standard of its own, which is why we treat it separately.

**▶ NEXT**

### 9 · How we built it: research process (DSR)

[≈ 45 s] Our method is Design Science Research. The six blocks are the Peffers process: problem identification, objectives, design and development, demonstration, evaluation and communication.

Around them are Hevner's three cycles. **▶ CLICK** the relevance cycle: it connects us to real users and the Swiss context. **▶ CLICK** the rigor cycle: CEFR and the literature. **▶ CLICK** the design cycle: our build, test, refine loop.

Today we stand between demonstration and evaluation.

**▶ NEXT**

### 10 · Research questions

[≈ 50 s] Our research question asks: to what extent does our tool help newcomers more than ChatGPT? We split it into three, and this prototype answers the first.

RQ1, acceptance: compared with ChatGPT, do newcomers find our tool more useful, and is it easy to use? That is what we test now.

RQ2, learning and conditions: does practising improve self-efficacy and vocabulary, and does that depend on the level or on anxiety?

RQ3, the mechanism: do people intend to use the tool because they find it useful?

RQ2 and RQ3 need longer studies and more learners, so they are future work, shown in the roadmap at the end.

**▶ NEXT**

### 11 · Conceptual model

[≈ 45 s] Here are the variables. On the left, the independent variable: the tool, ours or ChatGPT; every learner uses both.

The bright part is what this prototype tests, RQ1: **▶ CLICK** H1, the tool should feel more useful, measured with the Technology Acceptance Model; **▶ CLICK** H2, its usability should be above the SUS average.

The faded boxes stay in the model on purpose: intention to use, self-efficacy, vocabulary recall, level fit and the moderators. They belong to RQ2 and RQ3 and are added in later studies.

**▶ NEXT**

### 12 · Hypotheses for this prototype version (RQ1)

[≈ 35 s] For this prototype version we test two hypotheses, both with published scales.

H1: newcomers rate our tool as more useful than ChatGPT, measured with the usefulness items of the Technology Acceptance Model.

H2: its usability is above the SUS average of 68.

Everything else, learning effects, the moderators and the mechanism, is future work. Now, Part 3: the tool.

**▶ NEXT**


---

## Part 3 · The tool

### 13 · Design: teacher know-how, measured

PART 3 · THE TOOL (≈ 7 min)

[≈ 45 s] We started from what a good teacher does. A teacher knows the words for each level, knows Swiss expressions, judges the level, corrects mistakes and prepares material.

Each of these became part of the system: word lists, a Helvetism list, Python level checks, a checker with targeted repair, and dialogues with exercises.

On the right is what "a good dialogue" means in numbers the code can check. The last two points, naturalness and learning, cannot be measured by code: teachers and learners have to judge them. That is Part 4.

**▶ NEXT**

### 14 · Architecture: a task-specific agent system

[≈ 50 s] This is the architecture.

The learner chooses a situation, a level and target words. The orchestrator, pipeline.py, runs four roles: a planner, a writer, a deterministic checker and a repairer.

If the checker finds a problem, the repairer fixes only the lines it flagged, at most three times. Then the output controller adds exercises and comprehension questions.

Underneath: the language resources, SQLite memory for each learner's progress, and logging for evaluation.

To be honest: this is a conceptual view. Not every box is a separate agent in the code.

**▶ NEXT**

### 15 · Prompt engineering: one job, four steps

[≈ 45 s] Why four steps and not one big prompt? Because one prompt has to do everything at once, and then it is hard to control.

The planner decides the turns and where each target word goes. The writer writes from that plan. Python checks. The repairer fixes only what was flagged.

Two settings matter: repairs run at temperature 0.3, so fixes are repeatable, and every call has a token limit. Without one, a single call once took nine minutes.

**▶ NEXT**

### 16 · Prompting techniques we use

[≈ 40 s] These are the prompting techniques we use: role prompting; CEFR descriptions spelled out in the prompt; one checked example dialogue per level as a few-shot example; prompt chaining; structured JSON, so Python can read every output; target-word placement in the plan; and automated feedback that sends failures back to the model.

The three that mattered most for quality were chaining, placement and feedback.

**▶ NEXT**

### 17 · How we measure a dialogue

[≈ 60 s] How do we know a dialogue is good? Seven checks can block it and send it to repair.

Words above the level, measured with spaCy against the Goethe and Hueber word lists: at most 3 percent at A1, 5 percent at A2 and B1. Sentence length. Subordinate clauses. Readability. Every target word at least twice. Grammar and spelling, with LanguageTool in its Swiss variant. And the right length for the level.

Two checks only give advice: German-German words that have a Swiss counterpart, and overused target words.

For every run we also log the pass rate, the repair loops, the time and the cost. That is our benchmark page.

**▶ NEXT**

### 18 · What we can tune, and why it is set this way

[≈ 60 s] Everything we tuned is one line in config.py, and every setting was tested on the same inputs before we kept it.

The model: DeepSeek, because 36 of 36 dialogues passed. Reasoning switched off: from 63.5 to 8.7 seconds, at a tenth of the cost. One provider ignored that setting, so we skip it.

Temperature 0.7 for writing, so dialogues vary, and 0.3 for repairs, so fixes are repeatable. Token caps and a timeout stop runaway calls. At most three repair loops, with a safety net. The thresholds come from the coverage research, and the length targets per level exist because one limit for all levels failed at B1.

The evidence for each change is in the backup slides.

**▶ NEXT**

### 19 · Demo: registering at the Gemeinde, A1 and A2

[≈ 60 s] Let me show you the prototype. The video plays muted, 43 seconds; talk over it.

(0–10 s) The learner chooses the situation, registering at the Gemeinde, level A1, and the target words: anmelden, Formular, ausfüllen, Adresse, unterschreiben. Then: generate.

(5–12 s) Instead of a spinner, the learner sees each step: plan, write, check. The checker finds problems and the repairer rewrites the flagged lines. Done in about 14 seconds.

(12–18 s) The metrics report: 0 percent words above the level, readability 86, 72 words, no grammar errors.

(18–28 s) Then the exercises: sentence order and comprehension questions.

(28–43 s) And the same situation at A2, with new target words like Ausweis, Kopie and Familienstand: a longer dialogue with longer sentences.

**▶ NEXT**

### 20 · Which model? 36 dialogues each

[≈ 45 s] Which model should write the dialogues? We ran 36 dialogues per model through the same loop.

DeepSeek passed all 36, with the fewest words above the level and closest to the target length. Llama is the fastest and cheapest, but passed 78 percent, and taking the best of three drafts did not help.

Since then, with reasoning switched off, DeepSeek needs 8.7 seconds and a tenth of a cent per dialogue, and 114 to 115 of 120 dialogues still pass.

These are our own experiments, not independent benchmarks. So the tool works technically. But does it help learners? That is Part 4.

**▶ NEXT**


---

## Part 4 · Next steps

### 21 · Future work: how the study grows

PART 4 · NEXT STEPS (≈ 3 min)

[≈ 60 s] Here is how the study grows. We have done the interviews and built the prototype, and it passes our own checks.

The next study tests this prototype, RQ1: newcomers use our tool and ChatGPT, and we measure H1 and H2, usefulness and usability.

Then each study adds hypotheses. Study 3: teachers rate the dialogues blind, which tests H5, whether our advantage in level fit is largest at A1. Study 4 runs over weeks with 70 to 100 learners: self-efficacy and vocabulary recall, whether anxious learners gain most, and whether usefulness explains the intention to use. That answers RQ2 and RQ3.

Study 5 brings in the new user group, children, with their own word lists and school situations.

The order follows the FEDS framework: from cheap, artificial tests towards real use.

**▶ NEXT**

### 22 · Five studies, and how to run them

[≈ 60 s] And this is how to run each study.

Study 1, the interviews, is done.

Study 2 tests this prototype, RQ1: newcomers use both tools in counterbalanced order, compared the way Lin and Lin compared a tutor with ChatGPT. We measure usefulness and ease of use with the Technology Acceptance Model, and usability with SUS.

Study 3: two German teachers rate twenty dialogue pairs without knowing which tool wrote them, on a 1-to-5 rubric, and we report how well they agree.

Study 4, over several weeks with 70 to 100 learners: self-efficacy, speaking anxiety as Lin and Lin measured it, word knowledge before, after and one week later, and the intention to use the tool.

Study 5: interviews with parents and teachers for the children's group, then children's word lists and the same benchmark.

**▶ NEXT**

### 23 · Danke · Merci · Grazie

CLOSING (≈ 20 s)

To sum up: we built a tool for a gap we lived ourselves. It works technically, and we know exactly how to test whether it helps learners.

Leaving your country and your family is brave enough; we want to make arriving a little easier.

Danke, merci, grazie. We look forward to your questions.

(For Q&A: the backup slides come after this one. Option+O opens the overview to jump to any slide.)

