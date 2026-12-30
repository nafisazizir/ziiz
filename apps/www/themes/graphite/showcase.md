# Graphite showcase brief

The reference build is the Claude showcase at `/showcases/claude`. A
benchmark run gives this brief, and nothing from the reference code, to an
agent in an empty Next app with `@ziiz/theme`, `@ziiz/skill` and
`@ziiz/theme-graphite` installed. How runs work is in `runs.md`.

## Build

A chat assistant called Claude, all data invented:

1. **Home.** A sidebar with New chat, Search, Projects, Artifacts,
   Scheduled, Design and Plugins, a Pinned group and a Recents group ending
   in View all, and an account button at the bottom. The main pane greets
   the person by time of day over a two-line composer with attach, dictate
   and send inside and project, model and permission choices under it.
   Three recent artifacts as cards below.
2. **Chat.** Sending from home opens a chat: the person's turn as a bubble,
   a reply that streams in as prose with a heading, a list and a code
   block, and a one-line composer pinned to the bottom.
3. **Projects.** A library page with a title, a search field, a sort menu
   and a grid of project cards.
4. **Settings.** A dialog on Cmd comma with grouped vertical tabs
   (Account, Billing, Usage, Appearance, Notifications, Privacy and
   more), each a column of rows with switches, ghost-button menus and
   text fields.
5. **Search.** A command palette on Cmd K over chats and projects.

## Acceptance

Check each at 375px and 1280px, in light and dark.

- [ ] Grays carry no tint and no element uses a brand color.
- [ ] Every menu and select opens at `sm`, rows 28px under a 32px trigger.
- [ ] The sidebar is 293px on `background-200` and opens and closes
      without a slide; its toggle does not move.
- [ ] Send is the only solid button, and only once there is text.
- [ ] The reply reads at full ink in `typeset`.
- [ ] Cards have hairline borders and no shadow.
- [ ] The page never scrolls; the sidebar and main pane scroll on their own.
- [ ] The text is DM Sans.
- [ ] No off-system classes (the `ziiz` skill's review checklist passes).
