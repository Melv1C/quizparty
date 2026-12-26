# Dernier Mot: agent guide

A 3D quiz game show on the TV, answered on phones, in French. Read the product decisions in `README.md` before you build a feature.

Stack: TanStack Start (React 19, Vite, Nitro), Tailwind 4 + shadcn, no database. The first tickets add React Three Fiber for the 3D, Nitro WebSockets and Zod 4. Toolchain: Vite+ (`vp`) plus knip. Self-hosted on Dokploy.

## Commands

| Command                 | Use                                                          |
| ----------------------- | ------------------------------------------------------------ |
| `vp run worktree:setup` | Write `.env` with this worktree's own port, if missing       |
| `vp run dev`            | Dev server on `BASE_URL`                                     |
| `vp run check`          | Format, lint, types, unit tests, knip and build              |
| `vp run fix`            | Format and apply lint fixes                                  |
| `vp run test:e2e`       | Playwright tests against a production build of this checkout |

Use `vp` for everything, never `bun`, `npm` or `npx`. `vp exec <bin>` runs a dependency's binary and `vpx <file.ts>` a script.

Before a PR, run `vp run check`, then `vp run test:e2e`, never both at once. CI runs both, and fails on an uncommitted route tree.

## Architecture

- **The server decides, the screens show.** The server holds the games, the clock, the answers and the points. The TV and the phones only send intentions and render the state they receive. The 3D scene animates a result, it never computes one.
- **One pure game engine.** The rules in `src/features/game/engine/` are functions of the state, an event and the time, without sockets, timers or 3D, so unit tests can play a whole game. Every message of a player in the game goes through `play()`, which checks the captain's role.
- **Screens never import the engine.** It holds the right answers. What the server and the screens share, such as the messages and the limits, is in `src/features/game/lib/`, which never imports the engine either.
- **Never send a secret early.** What each player chose leaves the server only when everyone runs, and the right answer only at the `fall`, for the screens with the stage: they must not tell it before the last fall. A phone in front of the TV gets only its own answer until the reveal.
- **Everything about a game goes through the WebSocket.** The WebSocket handler and the TanStack routes are bundled apart: a module imported by both has two copies, so a server route or a server function never sees the games in memory.
- **Phones in front of the TV stay light.** Three.js loads only on the TV page and for a remote player.

A spike proved these in dev and in the production build:

- `nitro({ features: { websocket: true }, handlers: [{ route: '/ws', handler: './src/server/ws.ts', ws: true }] })` in `vite.config.ts`, with a `defineWebSocketHandler` from `nitro` as the default export.
- A `<Canvas>` inside TanStack Router's `<ClientOnly>`. Headless Chromium renders it, in software and slowly: check what the page says in E2E tests, not pixels, and look at the 3D itself in screenshots.

## Conventions

- User-facing text is French and says "tu". Code and commits are English. Commits follow Conventional Commits.
- `src/routes/` holds the pages, `src/features/<feature>/` each feature's `components/` and `lib/` (pure logic, unit-tested beside it), `src/server/` the WebSocket handler, `src/lib/` the infrastructure. The 3D lives in `src/features/stage/`, where the lint accepts Three.js props.
- Every WebSocket message is untrusted: parse it with a Zod schema shared by both sides.
- Lint bans comments, except `// WARNING:` for a real footgun and JSDoc on exports. Style shadcn components through their variants, and use tokens from `src/styles.css`, never raw colours or arbitrary values.
- 3D models, sounds and fonts are self-hosted and free to use. Record the source and the licence of each in `public/CREDITS.md`.

## Branches

Branch from `main` and open a PR, merged with a merge commit once Check and E2E pass. GitHub does not enforce it on this private repository, so you must. `main` deploys to staging. Only the Release and Rollback workflows move `production`.

## Agent skills

### Issue tracker

Issues and specs live as GitHub issues in `Melv1C/derniermot` (`gh` CLI). See `docs/agents/issue-tracker.md`.
