# Hairline showcase brief

The reference build is the marketing site at `/showcases/hairline`. A
benchmark run gives this brief, and nothing from the reference code, to an
agent in an empty Next app with `@ziiz/theme`, `@ziiz/skill` and
`@ziiz/theme-hairline` installed. How runs work is in `runs.md`.

## Build

Three sibling sites for Linnet, a made-up social product, with a switcher at the
top of the rail moving between them:

1. **Business landing.** A hero with a six-column headline, a line drawing
   in a grey panel and a two-sentence description with two actions. Then
   three alternating feature rows with product mocks built from
   components, a row of stat tiles, customer stories as cards, an FAQ and a
   closing call to action over a large drawing. A floating pill bar at the
   bottom.
2. **Business product page.** A hero, a split row of label and body
   copy, steps in line tabs, and a lead form with name, email, company and
   message.
3. **Money landing.** A hero, two showcase panels with phone mocks, six
   numbered features, an FAQ and footnotes. No floating bar.
4. **Help Center article.** A search field, a breadcrumb, an article with
   headings, a list, a note and a table in a reading column, and a section
   list beside it that follows the scroll.

## Acceptance

Check each at 375px, 1024px and 1440px, in light and dark.

- [ ] The frame is 1440px with a 208px rail and the article capped at
      1152px with 16px gutters.
- [ ] Every block snaps to the eight-column grid; headlines span six
      columns and descriptions columns five to seven.
- [ ] Section titles are `heading-32` in two tones; body copy is 13px from
      1024px.
- [ ] Every illustration is 1px line art on a flat `gray-100` panel; there
      are no photos, gradients or shadows.
- [ ] Buttons are rounded pills.
- [ ] On a phone the rail is a sheet behind a 56px header.
- [ ] The text is Public Sans.
- [ ] No off-system classes (the `ziiz` skill's review checklist passes).
