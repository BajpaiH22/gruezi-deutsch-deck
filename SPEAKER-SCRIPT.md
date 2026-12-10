# Grüezi Deutsch — speaker script

Generated from the speaker notes in `src/content.js` (run `node scripts-speaker.mjs` after editing them).
16 slides · about 2312 words · about 18 minutes at a calm pace.

## How to open the deck with speaker notes

1. **Audience window:** open https://bajpaih22.github.io/gruezi-deutsch-deck/ on the projector screen and make it full screen (the icon bottom left, or Ctrl+Cmd+F on a Mac).
2. **Presenter window:** in the same browser, open https://bajpaih22.github.io/gruezi-deutsch-deck/?presenterMode=true on your laptop. It shows the notes, a timer, the current and the next slide. Both windows stay in sync.
3. Use the presenter window to move: → or Space for next, ← for back. Option+O shows an overview of all slides, including the appendix after the end slide (references, resources, design links, acknowledgement and the six interviews). The demo video is slide 10. The older backup slides are a separate deck: https://bajpaih22.github.io/gruezi-deutsch-deck/backup.html
4. One screen only: press Option+P (Alt+P on Windows) to switch between the slide and the presenter view.
5. On a Mac, set the projector to **extended display** (System Settings → Displays), not mirroring, so the notes stay on your laptop.

Cues in the script: **▶ NEXT** = press → · **▶ CLICK** = click on the slide **in the audience window** (move the mouse onto the projector screen). Clicks on the Venn diagram, the DSR cycles and the H1–H7 buttons are not mirrored from the presenter window; arrow keys are.

### 1 · Grüezi Deutsch

OPENING (≈ 30 s)

Grüezi and good morning. We are [names], and this is Grüezi Deutsch: an app that helps newcomers practise the High German of Switzerland.

Our goal is simple: help people integrate in Switzerland better and faster. Leaving your country and your family is brave enough. We want to make the next step a little easier.

(Optional) The QR code opens these slides on your phone.

**▶ NEXT**


---

## Part 1 · Why

### 2 · Why we had this idea

PART 1 · Need (≈ 5 min)

[≈ 60 s] Why did we have this idea? Because we are the users. We came to Switzerland to study and to work, and we started learning German.

We assumed that Swiss Hochdeutsch was the same as German Hochdeutsch; some of us even took classes at German institutes.

▶ ASK the room: how many newcomers do you think we talked to? **▶ NEXT**: the numbers count up.

To verify the problem, we did more than 50 informal conversations, more than 10 group discussions and 6 detailed recorded interviews.

**▶ NEXT**

### 3 · From “CH” to Swiss High German

[≈ 60 s] Let me show you the difference. Why is Switzerland "CH"? It stands for Confoederatio Helvetica, the Latin name of the country. From Helvetica comes the word Helvetism: a word or usage that is typical of Switzerland.

**▶ NEXT** (the diagram appears)

On the left, Hochdeutsch: the standard German of courses and textbooks, for example Fahrrad or Bahnsteig.

**▶ CLICK** the right circle: Helvetisms, Swiss words like Velo, Perron or Billett. Many came from French.

**▶ CLICK** the overlap: Swiss Standard German. Standard grammar, but Swiss words, Swiss conventions, and never an ß. This overlap is what newcomers actually meet every day, and this is where our app works.

**▶ CLICK** "Quiz" (optional, ≈ 30 s): read the German word, ask the room for the Swiss word, then click the card to flip it. Velo, Perron, Billett: most came from French.

**▶ NEXT**

### 4 · Scope

[≈ 45 s] We could not do everything, so we set limits on purpose. Herbert Simon calls this bounded rationality: we decide within limits of time, information and brainpower. For us: one semester, interviews plus course knowledge, and four people.

(The phrase changes by itself; click it to replay.)

So we did not choose Schweizerdeutsch, the dialect. It differs from region to region and has no standard spelling. We chose Swiss Standard German: "Wo isch de Perron 3?" becomes "Wo ist der Perron 3?". We keep the Swiss word Perron, but not the dialect.

▶ DRAG the red handle back and forth: "isch" and "de" change, the red word Perron stays.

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

### 7 · What exists, what we did, and why

PART 2 · LITERATURE & RESEARCH DESIGN (≈ 3 min)

[≈ 90 s] On the left, what already exists. ChatGPT is fluent, but it gives German-German words, and research shows that asking it for a CEFR level does not keep the level. Courses teach a clean progression, but rarely the Swiss variety. fide, the Swiss framework for migrants, has the right everyday scenarios from A1 to B1, but it is not a practice tool. EduBot and Lin and Lin's pedagogical agent are designed tools, but for English.

**▶ NEXT** (the last cell appears): nobody we found generates level-checked practice dialogues in Swiss Standard German. That is the gap we fill.

On the right, what we did in the tool, and why, with the literature behind each decision. (**▶ CLICK** a card to turn it over, or "Show all reasons".) At most 5 percent of words above the level, because learners need about 95 percent known words to understand a text. Every target word at least twice, because new words need repeated encounters, plus spaced review. Python checks the level after writing, because asking a model for a level is not enough, and models struggle to fix their own mistakes without outside feedback; so the checker tells the repairer exactly what is wrong. And a Helvetism list, because Swiss Standard German is a standard variety of its own.

**▶ NEXT**

### 8 · How we built it: research process (DSR)

[≈ 45 s] Our method is Design Science Research. The six blocks are the Peffers process: problem identification, objectives, design and development, demonstration, evaluation and communication.

Around them are Hevner's three cycles. **▶ CLICK** the relevance cycle: it connects us to real users and the Swiss context. **▶ CLICK** the rigor cycle: CEFR and the literature. **▶ CLICK** the design cycle: our build, test, refine loop.

Today we stand between demonstration and evaluation.

**▶ NEXT**

### 9 · Research questions, model and hypotheses

[≈ 70 s] Our research question asks: to what extent does our tool help newcomers more than ChatGPT? This slide puts the questions, the model and the hypotheses together.

On the left, the independent variable: the tool, ours or ChatGPT. Every learner uses both.

RQ1, acceptance, is what this prototype tests: compared with ChatGPT, do newcomers find our tool more useful, and is it easy to use?

**▶ CLICK** H1: newcomers rate it as more useful than ChatGPT, measured with the usefulness items of the Technology Acceptance Model.

**▶ CLICK** H2: its usability is above the SUS average of 68.

RQ2, the mechanism, is future work: do people intend to use the tool because they find it useful? **▶ CLICK** H3: the faded path from usefulness to intention. It is a mediation and needs about 70 learners, so it comes later, together with learning effects, level and anxiety.

Now, Part 3: the tool.

**▶ NEXT**


---

## Part 3 · The tool

### 10 · Demo: registering at the Gemeinde, A1 and A2

PART 3 · THE TOOL (≈ 5 min)

[≈ 60 s] Let me show you the prototype. The video plays muted, 43 seconds; talk over it.

(0–10 s) The learner chooses the situation, registering at the Gemeinde, level A1, and the target words. Then: generate. Instead of a spinner, the learner sees each step: plan, write, check.

(10–21 s) The A1 dialogue and its metrics: it passed after one repair loop, with 0 percent words above the level, readability 86 and 72 words.

(21–24 s) Below the dialogue: the exercises, such as sentence order and comprehension questions.

(24–27 s) "Wörter wiederholen": the target words come back for spaced review.

(27–39 s) The same situation at A2, with new target words like Ausweis, Kopie and Familienstand: ready in about 6.5 seconds, a longer dialogue, and its metrics.

(39–43 s) The benchmark page: every dialogue is logged and checked. Here, two dialogues, both passed within three loops, 9.9 seconds on average.

**▶ NEXT**

### 11 · Architecture: one job, four steps

[≈ 70 s] Behind what you just saw: this is the architecture. The learner chooses a situation, a level and target words.

Why four steps and not one big prompt? Because one prompt has to do everything at once, and then it is hard to control. So the orchestrator, pipeline.py, runs four roles: the planner decides the turns and where each target word goes; the writer writes from that plan; a deterministic checker, in Python, measures the dialogue; and the repairer fixes only the lines the checker flagged, at most three times.

**▶ CLICK** "Run one dialogue" (top right of the box) and narrate as it runs: plan, write, the checker turns red, repair, the checker turns green, output. About 13 seconds.

Then the output controller adds exercises and comprehension questions. Underneath: the language resources, SQLite memory for each learner's progress, and logging for evaluation.

Two settings matter: repairs run at temperature 0.3, so fixes are repeatable, and every call has a token limit. Without one, a single call once took nine minutes.

This is a conceptual view: not every box is a separate agent in the code.

**▶ NEXT**

### 12 · Prompting techniques and model choice

[≈ 75 s] Two engineering choices make the dialogues good: how we prompt, and which model writes.

On the left, our prompting techniques: role prompting; the CEFR level described in the prompt; one checked example dialogue per level; prompt chaining, so planning, writing and repairing are separate calls; structured JSON, so Python can read every output; target-word placement in the plan; and automated feedback, which sends failed checks back to the model. Chaining, placement and feedback mattered most.

On the right, the model. ▶ ASK: which model passes the most dialogues? Hands up for DeepSeek, Llama, GPT-4o-mini. **▶ NEXT**: the bars race. We ran 36 dialogues per model through the same loop. DeepSeek passed all 36, with the fewest words above the level. Llama is the fastest and cheapest but passed 78 percent, and taking the best of three drafts did not help.

Since then, with reasoning switched off, DeepSeek needs 8.7 seconds and a tenth of a cent per dialogue, and 114 to 115 of 120 dialogues still pass.

These are our own experiments, not independent benchmarks.

**▶ NEXT**

### 13 · How we measure and tune the tool

[≈ 90 s] On the left: how we know a dialogue is good. (**▶ CLICK** A1, then B1, top right: the limits get looser as the level rises.) Seven checks can block a dialogue and send it to repair: words above the level, measured with spaCy against the Goethe and Hueber word lists, at most 3 percent at A1 and 5 percent at A2 and B1; sentence length; subordinate clauses; readability; every target word at least twice; grammar and spelling with LanguageTool in its Swiss variant; and the length for the level. Two checks only give advice, and every run logs pass rate, loops, time and cost.

On the right: what we can tune. Each setting is one line in config.py and was tested on the same inputs before we kept it. DeepSeek for quality. Reasoning off: from 63.5 to 8.7 seconds and 90 percent cheaper. One provider ignored that setting, so we skip it. Temperature 0.7 for writing, 0.3 for repairs. Token caps, at most three repair loops, length targets per level, and two to three uses per target word.

The evidence for each change is in the backup slides.

So the tool works technically. But does it help learners? That is Part 4.

**▶ NEXT**


---

## Part 4 · Next steps

### 14 · Future work: how the study grows

PART 4 · NEXT STEPS (≈ 3 min)

[≈ 60 s] Here is how the study grows. We have done the interviews and built the prototype, and it passes our own checks.

The next study tests this prototype, RQ1: newcomers use our tool and ChatGPT, and we measure H1 and H2, usefulness and usability.

Then each study adds hypotheses. Study 3: teachers rate the dialogues blind, which tests H4, whether our advantage in level fit is largest at A1. Study 4 runs over weeks with 70 to 100 learners: RQ2, whether usefulness explains the intention to use, and the learning effects, self-efficacy, vocabulary recall, and whether anxious learners gain most.

Study 5 brings in the new user group, children, with their own word lists and school situations.

The order follows the FEDS framework: from cheap, artificial tests towards real use.

**▶ NEXT**

### 15 · Five studies, and how to run them

[≈ 60 s] And this is how to run each study.

Study 1, the interviews, is done.

(Study 2 is highlighted; click another row to focus it, or click the highlighted row to show all.)

Study 2 tests this prototype, RQ1: newcomers use both tools in counterbalanced order, compared the way Lin and Lin compared a tutor with ChatGPT. We measure usefulness and ease of use with the Technology Acceptance Model, and usability with SUS.

Study 3: two German teachers rate twenty dialogue pairs without knowing which tool wrote them, on a 1-to-5 rubric, and we report how well they agree.

Study 4, over several weeks with 70 to 100 learners: the intention to use the tool for RQ2, plus self-efficacy, speaking anxiety as Lin and Lin measured it, and word knowledge before, after and one week later.

Study 5: interviews with parents and teachers for the children's group, then children's word lists and the same benchmark.

**▶ NEXT**

### 16 · Danke · Merci · Grazie

CLOSING (≈ 20 s)

To sum up: we built a tool for a gap we lived ourselves. It works technically, and we know exactly how to test whether it helps learners.

Leaving your country and your family is brave enough; we want to make arriving a little easier.

Danke, merci, grazie. We look forward to your questions. The QR code opens the app: try it yourself.

(For Q&A: the appendix after this slide has the references, resources, design links, acknowledgement and the six interviews. The older backup slides are a separate deck: backup.html. Option+O opens the overview.)

