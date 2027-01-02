# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A plugin for the [Alt1 Toolkit](https://runeapps.org/alt1) (RuneScape 3) that solves the Fish Flingers minigame. It reads the game window by pixel matching, works out the right hook / weights / bait for each of the six fish, and draws the suggestion as an overlay on the game's tackle panel. It is a patched version of an older app, updated to match the game's newer interface.

It is a static site: no build step or linter, and only the tests use a package manager. `app.js` is the source, edited by hand, even though parts of it look like bundler output.

## Commands

Serve over HTTP (from `file://`, the reference images cannot be read back as pixels):

```
python -m http.server 8000
```

- `http://localhost:8000/index.html?test&hist`: simulator, works in a normal browser without Alt1. It generates a random solution (printed to the console) and adds a "Test Catch" button; each click feeds the current suggestion back in as a scored catch. Keep clicking until the bar says "All fish have been found". `hist` shows the catch history table.
- `http://localhost:8000/index.html`: the real app. In Alt1, open this URL in the built-in browser to add it. Without Alt1, paste a game screenshot (Ctrl+V) to exercise the screen readers.
- `node --check app.js`: syntax check.

The simulator covers only the solver and UI. The tests cover the chat, the other screen reading needs a pasted screenshot, and the overlay needs Alt1 with the game running.

## Tests

```
cd tests
npm install
npm test
```

They need Node 22 or later and Edge or Chrome (`BROWSER_PATH` for another place), and take about a minute. A failed check is printed as `FAIL`, the checks after it still run. `node <file>` runs one file and shows every check.

- `lib/chat.js` draws chat windows with the letters of the app and gives them to the chat functions of `app.js`, without a browser. `notosans.json` has letters drawn from the font file, so the reader is not only tested with its own shapes.
- `lib/browser.js` opens the real app with a fake `window.alt1` that shows a screen made by the test. `app.test.js` also presses the Ratings button on a title drawn in other sizes.
- Images of the Alt1 repository are downloaded to `tests/downloads` at the first run. They are made by others, don't commit them.
- `lib/chat.js` cuts the chat part out of `app.js` by the comments around it (`fish locations and` and `test shows it for a few seconds`), so it has to change with those.
- `random-chat.test.js` has the number of missed tips as a limit. Lower it after an improvement, don't raise it to make a change pass.

The tests only use drawn screens. They can't show whether the reader still works after a game update, that needs a real screenshot.

The window readers for the catch list, the tackle panel, the Fisherman and the reward shop have no tests.

## Releasing a change

Run the tests first, pushing to `main` is live for all users.

The cache-busting version `?v=N` appears in three places that must be bumped together: `appUrl` in `appconfig.json` and the `app.js` and `chatbox.js` script tags in `index.html`.

An open app compares its own version (the `?v=` of its `app.js` tag) with the one of `appUrl` in `appconfig.json`, at the start and every hour (`ffCheckVersion`), so keep both in that form. With a newer one it shows a bar with an Update button. `ffGetVersion` gets the page and the files it used again without the cache and reloads. The solver is not saved, so the bar tells to update after the game. Apps of v33 and older don't have this check.

## Layout of app.js

Several scripts concatenated into one file, separated by `/* ==== name ==== */` banners (`grep -n "=====" app.js`):

1. Vendored: Alt1 base library (`A1lib`), Alt1 OCR and its font data, and `runeappslib.js` (DOM and utility helpers). `openHints` and `showMessagePanel` are app-specific additions inside the `runeappslib.js` section.
2. `ffreader.js`: screen readers.
3. `scripts.js`: game data, solver, UI, overlay and simulator.

`chatbox.js` is the unmodified Alt1 chat reader from npm (`alt1@0.1.3`), a separate file that uses the `A1lib` and `OCR` globals from `app.js`.

Some lines are tens of thousands of characters long (font and template data), so read by line range and cut long lines.

Helpers used throughout: `eldiv("class:tag/type", attrs, children)` builds DOM, `elput` replaces an element's content, `fn.b(args)` is a custom `Function.prototype` binder, `qw` is `console.log`.

## How it works

**Readers.** Each finds an anchor image on screen, then reads at hardcoded pixel offsets from it:

- `FFLastReader` (`lastimg.data.png`): the catch list. Text is read by `readDgfontString`, a pixel decision tree; bait is identified by summed icon colour.
- `FFDiscoveredReader` (`ffdiscoveredanchor.data.png`): species and habitats from the Discovered Ratings window, matched against `FFWordTemplates` because the new font does not work with the OCR.
- `FFMenuReader` (`baitbutton.data.png`): locates the tackle panel by fitting matched bait buttons to the known 4x2 grid. It only provides a position.
- `ffReadStats` (in `scripts.js`, anchor and digits inlined): big fish and assist counters.
- `ffPollChat` (in `scripts.js`): locations and tackle clues that players report in chat ("trout lake", "bass far"), parsed by `ffParseChat`. Unclear messages are skipped. Locations set `fishknown[fish].fromchat`, clues fill `hints[fish]` with a `fromchat` flag per type. They never replace a value from another source and never rule out combos.
  - `ffChatExact` finds exact tackle: a hook, one number and a bait in any order ("salmon wood 2 loc"). With a fish it sets the single-item options at the end of `hookhints` and `disthints`; "wood" on its own still means Bone/Wood, because that is how players shorten the clue, and a number on its own is ignored. Without a fish `ffParseChat` returns `{exact: [hook, dist, bait]}` with item numbers instead of hint options. `addChatReports` keeps those in `chatTackle` until a reset, and `suggestTackle` gives them extra weight for the fish they can still be for (`chatTackleFish`).
  - `FFChatReader` reads the current chat font (Noto Sans, letter spacing that varies by a pixel, see-through background) in the sizes of `ffChatFonts`: 11px with 13px lines, 12.5px with 16px lines and 15px with 17px lines. `ffChatFont`, `ffChatFontMiddle` and `ffChatFontBig` hold the letter shapes (the big one is rendered from the font without hinting), `ffReadChatLine` finds the best split of a line into letters. Other chat font sizes are not read, add them to `ffChatFonts`. Looking for the lines is slow, so once the app runs `search` spends at most `ffChatSearchTime` per read on it and continues at the next one.
  - `ffFindChatAreas` finds a window by its minus button and the speech bubble on the input line. The bar with that button can be hidden, then `ffChatWindowAt` follows the gold lines of the window from the bubble. When the chat is partly outside the screen, `ffRepairTime` restores the start of the times.
  - `ffUpdateChatAreas` looks for the chat windows again every 10 s, to follow the ones that were moved and add the ones that were opened. When none are readable for 10 s, `ffDropChatReaders` starts over.
  - `FFChatReader.newLines` compares the lines from the bottom up to find out how many are new, negative if the newest ones are not visible. The same text with another time counts less as a difference (`ffChatDifference`), because times are misread now and then. `updatePrev` keeps the last known lines (`known`) for a while when the chat suddenly looks different, so a resized or scrolled window doesn't give missed or repeated messages.
  - A message time counts as the last one (`lasttime`) only when another line has that time or later, so one misread time doesn't block the messages after it.
  - `chatbox.js` is the fallback for the older chat font (10pt to 22pt).
- `ffPollBigFish` (in `scripts.js`): the orange game message "You have hooked a big fish!" in the chat windows found by `ffPollChat`. `ffReadChatLine` reads it with its `game` option, because the text is too dark to be read as normal text. `ffTrackLines` follows the chat lines while they move up, so a message is new only if it came in at the bottom (not when it is scrolled or uncovered into view). Times are used only when no line matches the previous read. `ffDropChatReaders` keeps that state for when the chat is found again. A new message starts the big fish alert: a blinking box on the Cast button (`castimg.data.png`, or the bottom of the panel when the button was never matched), a cursor tooltip and a beep. Overlays are click-through, so it cannot block the click. The alert ends when the big fish counter goes up (`ffBigFishCount`), at a new row in the catch list (`ffBigFishCatches`, also when the solver already knows that catch), on Reset, or after 60 s, and the tackle overlay is hidden while it is active.
- Idle alert (`ffIdle` in `scripts.js`): `ffIdleStart` is called when a big fish is over: a counter went up by one (`ffIdleCounts`), or a new chat line says so (`ffBigFishEvent`, handled in order by `ffBigFishEvents`; for your own fish it also ends the big fish alert). A newly hooked big fish and "You are now assisting" stop it. It must never say "cast again" while a big fish can be on the hook: so not after the big fish alert timed out, and not when the chat is not readable. Without a new row in the catch list (`ffIdleCatches`) within `ffIdleLimit` it warns for 15 s. It never warns when the catch list is not visible, because then the game can be over.
- `ffReadFisherman` (in `scripts.js`, title anchor inlined): the clue in the Fisherman's dialogue window, read with `ffReadChatLine` (dark text, the letters of `ffChatFontMiddle`) and parsed by `ffParseFisherman`. It replaces existing values, but each text is applied only once until a reset, so it can still be corrected on the Hints tab.

The game can draw windows see-through, so an anchor that includes background pixels may not match. All three window readers first try the exact image and then `ffFindSeeThrough`, which compares only the bright, solid pixels. `readRow` corrects the bait colour sums for the background behind the icon and returns "Error" (row is skipped) when two baits are too close.

The game can also draw its interface bigger or smaller: by Interface Scaling in its graphics settings (70% to 300%), and by the display scaling of Windows, which the game follows since 2023 (125% there gives 125% in the game while Interface Scaling says 100%). `ffScaleHelp` explains both, with the cause that `alt1.rsScaling` points to first. Nothing can be read then, because every reader works with exact pixels. When the Ratings button doesn't find the window, `ffFindScale` looks for the title in the other sizes and the app says that the interface is scaled. It takes up to a second, so it runs in steps after the normal message is shown. The other readers don't have this check.

When a game update breaks reading, the anchor images, offsets, colours and templates are what need redoing. `index.html` waits for the anchor images to load before calling `start()`.

**Solver** (inside the `trackmode()` closure). Each fish has a unique hook, weight and bait. `fishinfo[fish]` holds its remaining `[hook, dist, bait]` combos, and `fishknown[fish]` the confirmed values.

- A catch scores 2 per exact match and 1 per related item (`rel` in the `hooks` / `dists` / `baits` tables), giving 0-6, an index into `percentages`.
- `pushcatch` drops combos inconsistent with the observed score, and also narrows other fish at the same habitat, since the best-scoring fish there is the one caught. `findCombos` confirms values and removes them from the other fish, and repeats that for every fish until nothing changes, so a fish can become known without being caught. A catch that no remaining combo can explain is rejected as a misread, so a candidate list never becomes empty.
- `calcHintProbs` turns the Hints tab into probabilities; `suggestTackle` only suggests combos that are still possible for the target fish and picks the one that leaves the fewest candidates on average. A fish is a target until it is caught at 100%, also when its tackle is known already. It always goes round the habitats in table order (Docks, Lake, River, Beach) from the current one, skipping places with nothing left to find, also when some locations are unknown.

**Rewards tab** (`ffRewards`, `ffRewardsLeft`, `ffDrawRewards`): prices from the wiki, what the player has is kept in localStorage. Tokens are spent, medals are only a requirement. `ffReadRewardShop` (title anchor inlined, looked for every 2 seconds) reads the tokens, medals and the tackle box for sale with the 15px chat font; the boxes before that one are marked as bought. The shop does not show which parts of the outfit are bought, those are ticked by hand. It is drawn by `setTab` and not by `drawall`, so a catch doesn't take the focus from its inputs.

Everything refers to locations, fish and tackle by array index. Reordering those tables breaks the `rel` lists, the `*hints` tables and the overlay position arrays in `paintTackleOverlay`. The code calls weights `dist`.

**Loops** (Alt1 only): the six visible rows of the catch list are polled every 400 ms (a row counts once it reads the same twice in a row; rows from before the last Reset are ignored, which does not apply to pasted screenshots), the Fisherman's dialogue window every 700 ms, the chat every second and for a big fish every 300 ms (when no chat is readable, it is searched for again every 5 s), the stats box every 1.5 s, and the overlay is redrawn every second with a 4 s lifetime so it follows the panel and disappears when the panel closes.
