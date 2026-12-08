# English Level Test

A free English placement test that estimates your level on the CEFR scale (A1 to C2). It runs entirely in the browser: no account, no server, no AI service. Interface in **English and Arabic** (عربي).

## What's inside

| Part | What you do |
|---|---|
| Grammar and vocabulary | 30 multiple-choice questions, 5 per level, picked at random from a bank of 120 |
| Reading | Two texts (one easier, one harder) picked from 6, with 4 questions each |
| Listening | Two recordings picked from 5, read aloud by the browser, 2 plays each |
| Writing | One task (A2, B1 or B2–C1), checked by the built-in grader, with a model answer |
| Speaking | Speak into the microphone (Chrome / Edge), then the transcript is checked the same way |

**Challenges:** a path of six level quizzes (8/10 unlocks the next level, up to 3 stars), a daily challenge, and a review of every question you got wrong. Every answer is corrected instantly with an explanation in English or Arabic. Correct answers earn XP and daily practice builds a streak.

**Progress:** your level over time, XP, streak, accuracy and every test you have taken. Saved in your browser only (localStorage).

## The built-in writing and speaking grader

`js/grader.js` has no AI. It:

- finds about 60 kinds of common learner mistakes (he go, people is, I am agree, more better, I have 20 years, a apple, didn't went…) and explains each one in English and Arabic;
- measures vocabulary range, linking words, sentence structures (relative clauses, passive, perfect tenses, conditionals, inversion…) and length;
- turns these into scores out of 5 and an estimated CEFR level.

It cannot understand meaning, so its level is an estimate.

## How the level is calculated

- **Multiple choice:** you reach a level when you get at least 3 of its 5 questions right.
- **Reading and listening:** your score on the easier and harder text places you between their two levels.
- **Overall:** the average of the levels of the parts you completed.

This is an estimate, not an official certificate.

## Files

```
index.html        page shell
css/style.css     styles (light and dark, right-to-left for Arabic)
js/data.js        questions, texts, recordings, tasks and model answers
js/i18n.js        English and Arabic interface texts
js/grader.js      writing and speaking checker
js/app.js         the app
```

To add questions, append them to the end of `QCM` in `js/data.js` (ids are array positions saved in people's progress).

## Run it

No build step. Open `index.html` through any web server, or visit the GitHub Pages site for this repository.
