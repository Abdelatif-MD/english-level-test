# English Level Test

A free, single-page English placement test that estimates your level on the CEFR scale (A1 to C2).

## Parts

| Part | What you do |
|---|---|
| Grammar and vocabulary | 30 multiple-choice questions, 5 per level from A1 to C2 |
| Reading | Two texts (B1 and C1) with 4 questions each |
| Listening | Two recordings read aloud by the browser, 2 plays each |
| Writing | One task (A2, B1 or B2–C1), then copy it with grading instructions into Claude |
| Speaking | Speak into the microphone (Chrome / Edge), then get it graded the same way |

At the end you get an overall level, a level per skill, and a review of every mistake with the correct answer and an explanation. Results are saved in your browser only (localStorage).

## How the level is calculated

- **Multiple choice:** you reach a level when you get at least 3 of its 5 questions right.
- **Reading and listening:** your score on the easier and harder text places you between their two levels.
- **Overall:** the average of the levels of the parts you completed.

This is an estimate, not an official certificate.

## Run it

It is one file with no build step. Open `index.html` in a browser, or visit the GitHub Pages site for this repository.

Browser voice and speech recognition work best in Chrome or Edge.
