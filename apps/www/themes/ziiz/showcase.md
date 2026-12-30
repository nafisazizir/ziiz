# ziiz showcase brief

The reference build is this docs site: the Colors page and a component
page such as `/components/button`. A benchmark run gives this brief, and
nothing from the reference code, to an agent in an empty Next app with
`@ziiz/theme`, `@ziiz/skill` and `@ziiz/theme-ziiz` installed. How runs
work is in `runs.md`.

## Build

Documentation for a small component library, all content invented:

1. **Shell.** A grouped sidebar (Getting started, Components, Blog), a
   mobile header with a menu below 1024px, and a table of contents rail.
2. **Component page.** A title and description, a live example in its
   stage with the source collapsed under it, an installation section with
   Command and Manual tabs, and a usage section with two code blocks.
3. **Guide page.** Long prose with headings, a list, a callout, a table
   and numbered steps.
4. **Blog post.** A hero with a pattern-art cover and the post below it.

## Acceptance

Check each at 375px and 1280px, in light and dark.

- [ ] Prose sits in a 720px column centred between the sidebar and rail.
- [ ] The sidebar's first row, the title and the rail's first link start on
      one line.
- [ ] Every example has its stage; the source is three lines until opened.
- [ ] Links are ink and underlined; no brand color anywhere.
- [ ] The text is Inter.
- [ ] No off-system classes (the `ziiz` skill's review checklist passes).
