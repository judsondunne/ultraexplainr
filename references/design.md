# Design

The page is a light landing layout, in the spirit of a modern product page: lots of air, black type, a quiet gray for secondary text, one column of writing. It is not a clone of vercel.com, and it is not a paper document.

The shell lives in `ui/`. A new explainer swaps `ui/src/content/page.tsx` (the title, the sections, the figures). The glass, the type, the chart, and the motion stay.

## Material

Glass is `liquid-glass-react` (MIT), the Apple liquid-glass component: refraction, frost, and a specular rim. Use it for the left rail, the stat tiles, the figure frames, the table, and the code block. Do not restyle those with a flat border and call it glass.

`overLight` is on. The page background is a very light field with soft color washes, because flat white gives the glass nothing to bend. Body copy sits on that field, not inside a card.

## Type

Geist, variable, self-hosted from `@fontsource-variable/geist`. No serif. Headlines are tight and large. Numbers are tabular. Code is Geist Mono inside the glass block, with a copy icon at the top right.

## Figures

Charts follow the Apple stocks shape: a big number, a thin rounded line, a soft fill under the series, hairline grid, no box around the plot. The series colors are black and system blue. The line draws in with Framer Motion. A chart only exists after something was measured.

The map, the pair diagram, and the cell comparison stay interactive. Touching them changes a count the paragraph already named.

## Motion

Framer Motion. Sections ease in once. The chart path draws. Reduced motion turns the travel off. Do not add bounce, confetti, or a second animation library.

## Layout

The contents list is a full-height glass rail stuck to the left edge of the viewport. The writing column starts to the right of it. On a narrow screen the rail becomes a sticky row.

Light mode only, unless the user asks for dark.
