# Daily Speaking content

- `workbook.md`: the reference workbook. `# PART` starts a group, `## ` starts a section.
- `lessons/YYYY-MM-DD.md`: one file per day. It appears on the page by itself, newest first.

Lesson format:

```
# Lesson title
**Focus:** topics, comma separated
**Suggested practice time:** 15–20 minutes
**Goal:** one sentence

### 1. Topic
#### Model answer          -> text with Listen, can be hidden
#### Useful expressions    -> table: | Expression | Meaning |
#### Speaking prompt       -> highlighted question
### 2. Corrections         -> table: | Your original attempt | Corrected version |
### 3. Self-check          -> "- [ ] ..." items, ticks are saved in the browser
```

Any `> quote` is also shown as a model answer.

Each lesson is laid out as book pages. The illustration is picked from words in the title
(see `RULES` in `src/components/Watercolor.jsx`), so use a title that names the topic.

After adding a lesson, add IPA for its new words and record it: see `tools/audio/README.md`.

After pushing, GitHub Actions publishes the site (`.github/workflows/pages.yml`) to https://meskillminh.github.io/ielts-app/. Check that the "Publish site" run passed.
