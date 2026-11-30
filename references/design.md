# Design

The baseline is a tidy GitHub README: one column, real headings, a table, a figure. The RidgeSync screenshot described in the task was not attached here, so this note does not claim to have seen it. The goal past that baseline is the first screen doing work, the way Distill, Ciechanowski, and Red Blob Games put the figure where the eye lands, and the way Tufte's small multiples (described on the Wikipedia page for his books, and visible in the clustering side-by-side) let one comparison repeat instead of decorating.

Studied, 30 November 2026:

- Distill's feature visualization and augmented-RNN pieces (CC BY). The figure is in the first screen. The prose names what you are already looking at. Captions are sentences.
- Red Blob Games' A* introduction. The toy is first. "The first thing to do when studying an algorithm is to understand the data."
- Ciechanowski's mechanical watch. A slider instruction is the sentence, because the object is on the page.
- Stripe's docs and Linear's changelog, from the pages that loaded. Stripe's article body did not come through the fetch (a shell of navigation). Linear's changelog lines are one sentence with the old behavior in them. Vercel's changelog page also did not yield article body. Do not imitate a layout you could not read.
- Scrollama's README (MIT) is the reminder that scrollytelling is a library choice, not a default. Use it only when scroll position is the parameter. The clustering page does not scroll-tell.
- arXiv's shape, used loosely: the result up front, the figure early, the limit at the end. No fake "related work" section.

## Layout

One column, about 68 characters. A sticky contents list on the left from 800px up, a horizontal scroller under that. The first screen holds the result, not a hero, not a card grid, not a gradient.

## Type

Serif for the prose: Iowan Old Style, Palatino, Georgia. System UI for the contents, captions, and controls. A monospace for code and for the live millisecond readout. No webfont download. The page has to work offline.

## Color

Paper `#f3efe4`, ink `#1c1915`, one red `#b8432f` for the old series, one teal `#1d6b62` for the new. Dark scheme swaps the paper and the ink and lightens the two series. Color is the series, not decoration. A 16.7 ms line on the sparkline is the frame budget, drawn, not labeled with a slogan.

## Code

Dark block, a copy button, the identifiers unchanged. No line-number chrome unless the line numbers are the evidence.

## Figures

Number them. The caption says what the reader should notice and where the number came from. Static SVG for GitHub. The HTML page can be the interactive version of the same series.

## Motion, print, phone

`prefers-reduced-motion` turns off smooth scroll. Controls are buttons and range inputs, so they take the keyboard. Print hides the controls and the contents. On a phone the contents sit on top and the canvas is full width.

Do not ship a second visual system. The template at `templates/explainer.html` is this system with the beats left empty.
