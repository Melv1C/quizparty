# Quiz Party: agent guide

A 3D quiz game show on the TV, answered on phones, in French. Read the product decisions in `README.md` before you build a feature.

Stack: TanStack Start (React 19, Vite, Nitro WebSockets), React Three Fiber, Zod 4, Tailwind 4 + shadcn, no database. Toolchain: Vite+ (`vp`) plus knip. Self-hosted on Dokploy.

## Commands

| Command                 | Use                                                          |
| ----------------------- | ------------------------------------------------------------ |
| `vp run worktree:setup` | Write `.env` with this worktree's own port, if missing       |
| `vp run dev`            | Dev server on `BASE_URL`                                     |
| `vp run check`          | Format, lint, types, unit tests, knip and build              |
| `vp run fix`            | Format and apply lint fixes                                  |
| `vp run test:e2e`       | Playwright tests against a production build of this checkout |

Use `vp` for everything, never `bun`, `npm` or `npx`. `vp exec <bin>` runs a dependency's binary and `vpx <file.ts>` a script.

`DRAW_SEED=<any text> vp run dev` starts a server that draws the same codes, looks, worlds and questions each time. `vp run test:e2e` prints its seed: run the same specs with it to replay a failure. Never set it in Dokploy, where players could predict the draws.

Before a PR, run `vp run check`, then `vp run test:e2e`, never both at once. CI runs both, and fails on an uncommitted route tree.

## Architecture

- **The server decides, the screens show.** The server holds the games, the clock, the answers and the points. The TV and the phones only send intentions and render the state they receive. The 3D scene animates a result, it never computes one.
- **One pure game engine.** The rules in `src/features/game/engine/` are functions of the state, an event and the time, without sockets, timers or 3D, so unit tests can play a whole game. Every message of a player in the game goes through `play()`, which checks the captain's role.
- **Screens never import the engine.** It holds the right answers. What the server and the screens share, such as the messages and the limits, is in `src/features/game/lib/`, which never imports the engine either.
- **One place per kind of question.** Its rules (what counts as an answer, its points, how long its fall lasts, its view) are in `engine/rules/`, and its set (where the players stand, what falls, the camera) in `src/features/stage/lib/sets/`. The steps, and the times that the server and the stage share, are in `lib/steps/`; how long the others last is in `engine/round.ts` and `lib/options/pace.ts`. The server asks only `engine/time.ts` what comes next, and when.
- **Never send a secret early.** What each player chose leaves the server only when everyone runs, and the right answer only at the `fall`, for the screens with the stage: they must not tell it before the last fall. A phone in front of the TV gets only its own answer until the reveal.
- **Everything about a game goes through the WebSocket.** The WebSocket handler and the TanStack routes are bundled apart: a module imported by both has two copies, so a server route or a server function never sees the games in memory.
- **Phones in front of the TV stay light.** Three.js loads only on the TV page and for a remote player. The sounds of a remote player follow the sets, so nothing that `stage/lib/sets/` imports may import `three`.
- **Headless Chromium renders the 3D in software, slowly.** E2E tests run without 3D, except `e2e/stage.spec.ts`. Check what the page says, not pixels, and look at the 3D itself in screenshots.

## Conventions

- User-facing text is French and says "tu". Code and commits are English. Commits follow Conventional Commits.
- `src/routes/` holds the pages, `src/features/<feature>/` each feature's `components/` and `lib/` (pure logic, unit-tested beside it), `src/server/` the WebSocket handler, `src/lib/` the infrastructure. The 3D lives in `src/features/stage/`, where the lint accepts Three.js props.
- Every WebSocket message is untrusted: parse it with a Zod schema shared by both sides.
- Lint caps sizes, so plan the split before you write: 300 lines a file (tests and questions aside), 50 lines a function (`.tsx` and tests aside), 3 parameters, 6 exports a module, 20 source files a directory (`.test.ts` aside) and 5 `expect` a unit test.
- Lint bans comments, except `// WARNING:` for a real footgun and JSDoc on exports. Style shadcn components through their variants, and use tokens from `src/styles.css`, never raw colours or arbitrary values.
- 3D models, sounds and fonts are self-hosted and free to use. Record the source and the licence of each in `public/CREDITS.md`.

## Branches

Branch from `main` and open a PR, merged with a merge commit. A GitHub ruleset refuses the merge until Check and E2E pass, and only the deploy key of the Release workflow pushes straight to `main`. `main` deploys to staging. Only the Release and Rollback workflows move `production`: another ruleset refuses every push without their deploy key.

## Agent skills

### Issue tracker

Issues and specs live as GitHub issues in `Melv1C/quizparty` (`gh` CLI). See `docs/agents/issue-tracker.md`.
