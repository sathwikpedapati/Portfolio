# The story of Sathwik Pedapati

A one-page portfolio built with React, Vite and Framer Motion, told like a children’s storybook. Every screen is a page of the same book, from the front cover to the back:

- **Front cover:** the big name with his photo, in a warm coral hard cover that matches the orange name and glow (the back cover and the short-version popup use the same colour).
- **Each chapter** (education, projects, experience, skills, contact) has its own colour and two spreads:
  - **The story spread:** an animated picture on the left page, and the story on the right, starting “Once upon a time…”.
  - **The details spread:** the next two pages, with the details and the technical notes (the report card, the apps, the job, the toolbox, the letterbox).
- **Back cover:** “The End… for now”, with a button to read it again.

The pages unfold from the spine on every screen. On wide screens the two pages sit side by side, and the book grows up to 1440 px wide. On phones and tablets the pages stack, open over a spine that runs between them, and use almost the full width. Switching sizes, or turning a phone sideways, never leaves a page half-open.

Each story page has three buttons:

- **Read it to me:** the browser reads the story aloud and highlights each word.
- **Play again:** replays the picture.
- **Turn the page:** jumps to the next chapter.

The seven apps are a flip-book with two apps to a spread. Turn its pages with the buttons or the app dots. On a details spread the right page starts right under its running header, so there are no empty gaps; in the flip-book both app cards start on the same line, and each app’s links sit in the same place on every page. Skill tiles fill the row (four across on a wide page). Tapping an app in Chapter Two’s picture turns the book to that app and highlights it. The short version opens as a page too.

The story is written in plain words so anyone can follow it. In dark mode every picture turns to night and the background fills with stars. A **Light / Dark** switch in the top bar changes the theme; the choice is remembered, and first-time visitors get their system setting.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Where things live

| What | File |
| --- | --- |
| All text: hero, education, projects, experience, skills, links | `src/story.jsx` |
| Chapter text (titles, “Once upon a time…” stories, captions) | `CHAPTERS` in `src/story.jsx` |
| Hero, education, projects, experience, skills, contact | `src/sections/*.jsx` |
| The story spread, the details spread, read-aloud, how pages open | `src/components/StoryChapter.jsx` |
| The app flip-book | `src/sections/ProjectIndex.jsx` |
| The five animated pictures | `src/components/Scenes.jsx` |
| Styles, the chapter colours (`--c1` … `--c5`), the light/dark palettes and the day/night picture colours | `src/styles.css` (`:root` and `:root[data-theme='dark']`) |
| Photos and resume | `public/sathwik-cutout.webp` (hero, background removed), `public/sathwik.jpg` (round photo in the short version). Both were enhanced locally (denoise, EDSR upscale, natural colour, clean edges); the hero cut-out is 1320×1029, `public/Sathwik-Pedapati-Resume.pdf` |

To add a project, add an entry to `projects` in `src/story.jsx`. It appears in the flip-book automatically, in the same format as the others; the book adds a page when it needs one.

## Deploy

The `dist/` folder is a static site. It works on Vercel, Netlify or GitHub Pages with no server configuration.

## Accessibility

- Respects "reduce motion": the pages fade in instead of swinging open, the flip-book swaps pages without turning them, the pictures appear finished, and loops stop.
- “Read it to me” uses the browser’s own speech (nothing is sent anywhere) and only appears where the browser supports it.
- Everything works with the keyboard. The short-version dialog closes with Escape and returns focus to its button.
- Pictures and icons are decorative and hidden from screen readers; the text carries everything.
