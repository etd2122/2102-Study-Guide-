# STAT 2102 Study Guide

Your study guide for the **Python half** of the course (Py 14 to Py 23) as a regular website: lecture entries with slides, run code and explanations, a **20-question quiz after every lecture** (written like HW 4 to HW 6, answers hidden until you click), the Python homework and recitations, and "Remember for the test" points. The R material from the first half was removed in December 2026; it is still in this repository's history if you ever need it.

## What's in this folder

```
index.html        the website
data/entries.js   all your entries (titles, code, comments, notes)
files/            the PDFs and images the entries point to
```

Keep these three together. If you move `index.html` away from `data` and `files`, the page can't find your content.

## Open it on your own computer

Double-click `index.html`. It opens in your browser and works offline (fonts and code colors need internet, everything else doesn't).

## Put it online for free (GitHub Pages)

1. Make a free account at github.com if you don't have one.
2. Click **+** (top right) → **New repository**. Name it `stat2102-study-guide`, set it to **Public**, and create it.
3. On the new repository page, click **uploading an existing file**. Drag in `index.html`, `README.md`, and the `data` and `files` folders. Click **Commit changes**.
4. Go to **Settings → Pages**. Under "Branch," pick `main` and `/ (root)`, then **Save**.
5. After a minute or two your site is live at `https://YOUR-USERNAME.github.io/stat2102-study-guide/`.

A public repository means anyone with the link can see the site, including the solution PDFs. Check your course's policy on sharing solutions before you publish. If you'd rather keep it private, skip GitHub and just open `index.html` from your computer or from a synced folder like Google Drive or Dropbox.

## Adding and editing your own stuff

On the site:

- **+ New entry** adds a homework, recitation, lecture or exam practice set.
- **Edit** on any entry lets you change the title, tag it for Midterm 1, Midterm 2 or the Final, paste R code chunks (or **Import .R / .Rmd** to split a file into chunks automatically), write a comment next to each chunk, and list points under "Remember for the test."
- **Attach PDF or image** adds a file to the entry.
- **Study guide** collects every point and every chunk marked "Exam material," filtered by exam.

Your changes save in your browser right away. A yellow box in the sidebar then shows how to make them permanent:

1. Click **Download entries.js**.
2. Replace `data/entries.js` with the downloaded file.
3. Copy any new PDFs or images into `files/` (the box lists their names).

On GitHub, do steps 2–3 by opening the `data` or `files` folder in your repository, clicking **Add file → Upload files**, and committing. The website updates within a minute or two.

Changes you haven't downloaded only exist in that one browser. Download `entries.js` after each study session so nothing gets lost.

## Offline backup

If the exam Wi-Fi is slow or blocked: on the repository page click **Code → Download ZIP**, unzip it, and double-click `index.html`. Search, the code & error checker, Self-test and all notes and plots work without internet (only code colors need it). Download a fresh copy after each update.

## Tools on the site

- **Search box (code search)**: type a function or what you need ("loc", "count missing values", "average by group"). The sidebar lists the matching code chunks themselves, with a preview and a Copy button; click one to jump to it, or press **Enter** for every match with its full code and output. It forgives typos (`grupby`) and knows R names (`table` → `.value_counts()`, `is.na` → `.isna()`). Python comes first unless you add "in R" or "tidyverse".
- **Python Quiz study page**: every point and exam chunk tagged *Python Quiz* (Py 14–18, Rec 10, HW 4), an R → Python lookup table, and a button for Python-only Self-test questions.

- **Find code for a question**: paste an exam question; it lists the steps it needs and the most similar code on the site.
- **Type your code (Quizzes 20 to 23)**: open the box under a question, type your code and press **Check**. It checks the format (colons, brackets, indentation, R habits), then runs it, then checks the answer. Real Python runs in the browser, so it needs internet. Questions are listed in `quizlive.js`; the checks are in `files/practice/quizcheck.py` and `quizcheck_more.py`. The MovieLens questions download the public data that goes with the pandas textbook (about 25 MB, once).
- **Lecture quizzes**: each Python lecture is followed by "Quiz NN" in the list: 20 questions under section headings, like his homework. Write your answer first, then **Show answer** for the code, its real output and why it works. **Show all answers** opens them all. The quiz questions are also in Self-test.
- **Self-test**: random practice questions (including every quiz question) with the code hidden; mark each one "I got it" or "Need practice" and review the missed ones.
