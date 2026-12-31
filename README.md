# Quiz Party

A 3D quiz game show to play with friends: the game runs on the TV, and each player answers on their phone. In French, for 2 to 12 players in the same room.

## Setup

Needs [Vite+](https://viteplus.dev/guide/) (`vp`).

```bash
vp install
vp run worktree:setup   # write .env with a free port
vp run dev              # the URL worktree:setup printed
```

## Product decisions

- **Audience**: a group of friends at home, 4 to 10 of them most often. Not a product to sell yet. French only, says "tu".
- **In front of the TV**: a laptop connected to the TV, or the browser of the TV, shows the 3D game. Its page asks the device to keep the screen on, since nobody touches it during a game; a TV can ignore that. Phones show plain 2D screens and join with a QR code or a 4-digit code, without an app or an account.
- **At a distance**: a player elsewhere sees the 3D stage and answers on one page, on a phone or a computer. Each player says where they are when they join, and can switch later. A slow device falls back to a plain 2D page. One game takes any mix of both, with the same rules, and friends talk on their usual call.
- **Starting a game**: from the TV page, or without a TV by a player, who becomes the captain and invites the others with a link.
- **Worlds**: a giant toy box, colourful and chaotic, the crater of a toy volcano, a river in a toy jungle, a lake of hot chocolate among giant sweets, an ice floe under northern lights, the sea beside a pirate ship, or space with its astronauts, around a black hole. A game stays in one world, and the TV shows the captain's pick at once. A surprise, the default, is revealed at the start and is never the world of the game before. All characters share one toy-like shape; each player picks a colour, a hat and a face.
- **Question types**: multiple choice with 2 to 4 answers, true or false included (everyone runs to a platform), closest number (characters line up along a giant ruler), free text (answers are revealed on signs).
- **Bluff**: a type of question about something that almost nobody knows. The screens of the players and the question on the TV turn dark purple, so that nobody takes it for a free text. Each player writes a lie of 26 characters at most, then votes for the truth among all the lies. Ready-made lies complete the vote up to 4 proposals. The proposals are in a random order and all written the same way, in capitals, without accents or a leading article, so that nothing gives the truth away. "Déjà pris !" refuses both the truth and a lie that someone already wrote, without saying which. Nobody can vote for their own lie, and whoever wrote nothing still votes. Everyone then runs to the block of a proposal: up to 13 blocks, in two rows beyond 4. A game has 2 bluffs of 10 questions, 3 of 15 or 5 of 25, spread at random places, even the last one. When the themes and types leave too few bluffs, other questions fill the game, and the other way round: the share never disables a length.
- **Suspense**: the result comes by elimination, in 2 to 3 seconds. The wrong platforms fall one by one, the ruler breaks from its ends under those with 0 points, and the blocks of the wrong texts drop. The lies of a bluff fall one by one, faster when nobody voted for them, so 13 proposals take 8 to 11 seconds. The board of each lie stays in the air and turns over: who wrote it, and how many it trapped. Until the last fall, nothing on the TV tells who is right, and the phones show no result. At the end, no screen writes the final ranking before the winner has landed on the podium.
- **Answers stay secret**: the TV only shows who has answered. An answer is final as soon as it is sent: one tap on a choice, "Valider" for a number or a text, "Piéger les autres" for a lie. Once time is up or everyone has answered, all the characters act together: they run in the order they answered, the fastest first, who also gets the front place on a platform.
- **Rhythm**: the game moves on by itself up to the ranking, then waits for the captain to start the next question, however long it takes. The podium follows the last question by itself. 20 seconds for multiple choice, 30 for number and text, 45 to write a lie and 30 to vote, unless the captain picks another pace. After each question: the falls, the right answer, a short explanation of it, the ranking.
- **Advanced options**: a folded block under the world, in the lobby and on the podium, for the captain only. A captain who never opens it starts the normal game, and while it is folded it shows what they changed. The settings are locked during a game, and stay for the next ones as long as the game exists, even with a new captain.
- **Pace**: an advanced option. Rapide gives 10 seconds for multiple choice and 20 for number and text, Normal 20 and 30, Détendu 30 and 45. A bluff has a time to write and a time to vote: 30 and 20 seconds, 45 and 30, or 60 and 45. The speed bonus follows the share of the time that is left, so it is the same at every pace.
- **Themes and types**: two advanced options, all on at first. The captain turns off the themes and the types of question that they do not want, without exception: only the main theme of a question counts, the one of its file, and one type always stays on. While the bluff is on, the multiple-choice questions marked for it are only asked as bluffs. A length that the questions left cannot fill is disabled, and below 10 questions no game can start.
- **Difficulty**: an advanced option. Mélange, the default, ignores the level of the questions. Facile, Moyen or Difficile fills 7 questions of 10, 10 of 15 or 17 of 25, spread over the game, and the two other levels share the rest. The bluffs ignore it: it fills the same share of the other questions. It gives way when the themes and types leave too few new questions of the level: new ones of the other levels come before any repeat, repeats ignore the level, and no length is ever disabled.
- **Captain**: the first player to join. They play like everyone else, and also pick the length (10, 15 or 25 questions), the world and the advanced options, start, go on to the next question, pause, skip, stop, kick, and accept a refused free-text answer. After 30 seconds without them, the next player takes the role for good.
- **Ways out**: the TV page and the captain can stop a game, which brings everyone back to the lobby with 0 points. Each player can leave from their phone: the next one becomes captain at once if needed, and whoever left can only come back as a new player.
- **Points**: 100 for a right answer, up to 50 more for speed. Closest number: up to 100 for being close, down to 0 at the margin each question sets, and 50 more for the closest. Bluff: 100 for the truth and 25 for each player that your lie trapped, without a bonus for speed. Only the truth counts as right. The last question counts double, and every screen says so.
- **Reactions**: from the reveal to the podium, each player makes their character play a gesture (dance, laugh, clap, rage, cry, wave) or say one of six ready-made lines that fit the moment, or both at once. They open once everyone has seen the result, never during a question or a pause, and each has a short rest. At most two lines show at a time. A reaction never changes the points.
- **Free text**: matched without accents, capitals or small typos, against the variants each question lists.
- **Connections**: a phone that comes back is the same player with the same score. Latecomers join at the next question with 0 points. When all 12 seats are taken, a newcomer gets the one of the player gone for the longest, if they never answered a question and have been away for 30 seconds: whoever has answered keeps their seat and their score. A question waits 5 seconds for a phone that drops, and never beyond its timer. The vote of a bluff gives 5 more to a phone that dropped during the lies. The lie of a player who leaves or is kicked stays in the vote, under their name, and gives points to nobody.
- **Fair share**: one visitor cannot take every code. An address, or an IPv6 /64 network, holds at most 10 games, empty ones included, and 50 connected screens, so several full games fit behind one home connection. In 10 minutes, it also adds at most 60 players to games and tries at most 30 codes without a game: past that, a right code and a wrong one get the same answer. A player who comes back to their game is never refused for it. Whoever reaches a limit reads why. The server closes a connection that sends more than 100 messages in 10 seconds, pings included, more than 256 kB of any kind in 10 seconds or a message over 16 kB, or that leaves more than 256 kB unread, and answers 413 to a request whose body is over 16 kB. All its connections together, an address opens at most 100 of them a minute, and sends at most 1,000 messages in 10 seconds. It also gets a 429 past 1,000 HTTP requests in 10 seconds: a TV and 12 phones that load together make about 400 at most. A connection that sends more than 5 requests without waiting for the answers is closed. An address gets a 429 too while the files that it asked for and has not read yet reach 64 MB: that TV and those phones need about 30 at most. The address is the last one of `X-Forwarded-For`, which the proxy of Dokploy writes.
- **Questions**: a file in this repository, mixed across themes. Among those that the themes and the types leave, the ones never played on the server come first, even after a deployment. Then those played the longest ago come back, so a group that keeps few themes sees repeats sooner. The bluffs follow the same order among themselves, so they keep their share even once all were played. None comes twice in a game. A question counts as played as soon as a game draws it, and a reworded one is new. Only the first 10 games that an address starts in 24 hours count: the next ones draw at random among all the questions, so nobody can use up the new ones of the others.
- **Reports**: from the reveal to the next question, whoever was there for a question can report it from their own screen, once and with one tap on a reason. It changes nothing in the game. Each question gets one GitHub issue, then a comment for each new report, which says when it was played as a bluff, and a closed issue opens again unless it was closed as not planned.
- **Sound**: music and effects on the TV and for remote players, never on the phones in front of the TV. Each world has its own falling sound, and each gesture its own short sound, below the effects. Phones vibrate where they can.
- **No database, no accounts**: live games stay in the server's memory, so a restart or a deployment ends them. Only the list of the played questions is kept, in a file.

Later, in this order: a quiz editor with AI drafts (accounts and a database), more fun in the same room (blind test, mini-games, a presenter voice), then coins and a shop.

## Deployments

Dokploy builds the `Dockerfile`. A deployment ends the games in progress.

| Environment | Address                         | Deploys on                                                  |
| ----------- | ------------------------------- | ----------------------------------------------------------- |
| Staging     | https://stg.quizparty.melvyn.be | a push to `main`                                            |
| Production  | https://quizparty.melvyn.be     | a push to `production` (only the release workflows move it) |

The server sends the reported questions to GitHub with two variables, set in Dokploy. Without them, or past 30 reports in an hour (10 from one address), a report only goes to the logs.

| Variable              | Value                                                                             |
| --------------------- | --------------------------------------------------------------------------------- |
| `GITHUB_REPORT_TOKEN` | A fine-grained token of this repository, with read and write access to its issues |
| `GITHUB_REPORT_LABEL` | `question-report` in production, `question-report-staging` in staging             |

`PLAYED_QUESTIONS_FILE` is the file where the server keeps the list of the played questions, so that a restart does not bring them back too soon. The image sets it to `/data/played-questions.json`. Without it, as in development, the list stays in memory and a restart empties it. Each environment needs its own volume on `/data`, set in Dokploy as a volume mount, not a bind mount, which the server could not write to: without it, a deployment empties the list. To start the list again, delete the file and restart the server.

To release, run the **Release** workflow on `main` (`gh workflow run release.yml -f bump=minor`). To go back to an earlier release, run **Rollback** with its tag (`gh workflow run rollback.yml -f tag=v0.1.0`).

## Licence

The code is public to read, but it has no licence: ask before you use, copy or change it. The fonts and the sounds keep their own licences, listed in `public/CREDITS.md`.
