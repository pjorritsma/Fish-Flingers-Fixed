<div align="center">

<img src="docs/icon.png" alt="" width="112">

# Fish Flingers v3

**An [Alt1 Toolkit](https://runeapps.org/alt1) app that finds the right tackle for every fish in RuneScape's Fish Flingers.**

It reads your catches from the screen, works out the hook, weights and bait for all six fish, and marks what to use next on the tackle panel in the game.

[**Install**](#install) · [**How to use it**](#how-to-use-it) · [**Chat shorthand**](#what-you-can-say-in-chat) · [**Problems?**](#something-not-working) · [**☕ Ko-fi**](https://ko-fi.com/pjotter) · [**Hints guide**](https://pjorritsma.github.io/Fish-Flingers-Fixed/hints.html)

<img src="docs/overview.png" alt="Overview tab: the suggested tackle at the top and the location, hook, weights and bait of each fish" width="432">

</div>

## What it does

- 🎣 **Suggests your next cast.** Every catch rules out combinations, and the next suggestion is chosen to narrow down the rest quickly.
- 💬 **Reads the chat.** Locations and tackle that other players report are filled in for you.
- 🧓 **Reads the Fisherman's clue** as soon as you ask him for it.
- 🚨 **Warns you about a big fish**, so you don't cast again and lose it.
- 💤 **Warns you when you stand idle** after a big fish or an assist.
- 🏆 **Counts down to your rewards:** how many tokens, medals and games you still need.

The app only looks at your screen and draws on top of it. It never clicks or types for you, and it doesn't send your screen or chat anywhere.

## Install

1. Install the [Alt1 Toolkit](https://runeapps.org/alt1).
2. Copy this link and paste it in the address bar of your browser:

   ```
   alt1://addapp/https://pjorritsma.github.io/Fish-Flingers-Fixed/appconfig.json
   ```

3. Allow the app to **view the screen** and **show an overlay**.

**Link doesn't work?** Open `https://pjorritsma.github.io/Fish-Flingers-Fixed/` in the browser inside Alt1 and add the app from there.

> [!IMPORTANT]
> Close other versions of Fish Flingers first, or they will both draw on your screen.

**Updating:** close the app and open it again.

## How to use it

1. **Press Reset** at the start of every game, before you ask the Fisherman for a clue.
2. **Ask the Fisherman for your clue.** The app reads it from his window.
3. **Read the locations.** Open the Ratings window in the game and press **Read Ratings window**.
4. **Fish with the suggested tackle.** It is shown in the bar at the top of the app and marked on the tackle panel in the game.
5. **Repeat.** Every catch is read automatically and the suggestion is updated.

The colour of a fish shows how far you are:

| Colour | Meaning |
|---|---|
| ⚪ White | Still searching for the right tackle |
| 🔴 Red | Right tackle found, not yet caught at 100% |
| 🟢 Green | Caught at 100% |

When all fish are done, click a fish to show its tackle on the panel again.

### Keep these visible

The app can only read what is on your screen, so don't cover these:

| In the game | Used for |
|---|---|
| Catch list | Your catches and the idle alert |
| Tackle panel | Marking the suggested tackle and the Cast button |
| Chat, with game messages on | Reports from players and the alerts |
| Stats box | The big fish and assist counters, and the end of an alert |

## What you can say in chat

Name a fish with its location, a clue, or both. Capitals don't matter.

| Message | What the app understands |
|---|---|
| `trout lake` | Trout is at the Lake |
| `bass far`, `cod 5 6` | 5 or 6 weights |
| `herring w/b`, `cod bone wood` | Bone or Wood hook |
| `cod std` | Standard hook |
| `salmon crick` | Cricket |
| `trout grey m`, `pike green m` | Grey Moth, Green Moth |
| `salmon wood 2 locust` | Exact tackle for Salmon, tried first |
| `wood 2 loc`, `large 6 worm` | Exact tackle without a fish, tried for the fish it can still be for |

- Players can be wrong, so chat **never rules anything out**. It only changes what is tried first.
- Locations from chat are shown in italics until they are confirmed.
- Questions and unclear messages are skipped.

You can also enter clues yourself on the **Hints** tab. That is where you turn off reading the chat, too.

<div align="center">
<img src="docs/hints.png" alt="Hints tab: a dropdown per fish for location, hook, weights and bait, and the buttons for the chat and the alerts" width="560">
</div>

## Alerts

| | Big fish alert | Idle alert |
|---|---|---|
| **When** | You have hooked a big fish | A big fish or assist is over and nothing new is caught |
| **What it means** | **Don't cast**, or you lose the fish | **Cast again** |
| **On the Cast button** | Blinking red box | Orange outline |
| **Sound** | One high beep | Two low beeps |
| **Stops** | When the fish is caught, or after a minute | At your next catch, or after 15 seconds |

Both also show a text at your cursor. They are only warnings: a click still goes through the box. On the Hints tab you can mute each alert or turn it off, and test the big fish alert.

The idle alert waits 20 seconds, or 15 to 30 seconds once the app knows how fast you fish. It stays quiet while you assist someone, and while a new big fish is on your hook.

## Rewards

Open the reward shop in the game for a few seconds. Your tokens, medals and tackle boxes are filled in, and the **Rewards** tab shows what is left for each reward.

- Tick the parts of the fishing outfit you own yourself. The app can't read those from the shop.
- The averages of 30 tokens and 3.5 medals per game come from an old guide. Change them to your own for a better estimate.

| Possibles: what each fish can still be | Rewards: what you still need |
|---|---|
| <img src="docs/possibles.png" alt="Possibles tab: the remaining hooks, weights and bait for each fish" width="400"> | <img src="docs/rewards.png" alt="Rewards tab: the tokens, medals and games left for the fishing outfit and the tackle boxes" width="400"> |

## Something not working?

<details>
<summary><b>How do I get a new version?</b></summary>

The app looks for a new version when it starts and every hour. When there is one, a bar with an **Update** button appears at the top. Press it between two games, because the app starts over.
</details>

<details>
<summary><b>Nothing is read, or "The game interface is scaled"</b></summary>

The app only reads the game at its normal size. There are two things that can make it bigger or smaller:

- **The game:** set **Interface Scaling** to 100% in the graphics settings.
- **Windows:** the game follows the display scaling of Windows (Settings > System > Display > Scale). With 125% there, the game is 125% too, also when Interface Scaling says 100%. To turn that off for the game only:
  1. Close the game.
  2. Go to `C:\ProgramData\Jagex\launcher` (a hidden folder). With Steam it is the `launcher` folder of RuneScape.
  3. Right-click `rs2client.exe` and choose **Properties**.
  4. On the **Compatibility** tab click **Change high DPI settings**.
  5. Tick **Override high DPI scaling behavior**, choose **System** and click OK.
  6. Start the game again.

  Setting the scale of Windows to 100% works too. These steps come from [the maker of Alt1](https://runeapps.org/forums/viewtopic.php?id=1574).
</details>

<details>
<summary><b>Catches are not picked up</b></summary>

Make sure the catch list is open and nothing covers it.
</details>

<details>
<summary><b>"Catch ignored" keeps coming back</b></summary>

An earlier catch was probably misread. Press **Reset** to start over.
</details>

<details>
<summary><b>Nothing from the chat is read</b></summary>

- The app knows three chat font sizes. Try a smaller or larger chat font in the game settings.
- Only messages sent after you opened the app or pressed Reset count.
- Check that the button on the Hints tab says **Read chat: on**.
</details>

<details>
<summary><b>A location or clue from chat is wrong</b></summary>

Choose the right one on the Hints tab.
</details>

<details>
<summary><b>No big fish alert, or it stays too long</b></summary>

- Keep the chat window open with game messages visible.
- If only the sound is missing, click once in the app.
- If it stays too long, click the red bar in the app to hide it.
</details>

<details>
<summary><b>No idle alert</b></summary>

Keep the catch list and the chat visible, with game messages on. Without the chat the app can't see a new big fish on your hook, so it doesn't tell you to cast.
</details>

<details>
<summary><b>The Rewards tab is not filled in</b></summary>

Keep the reward shop open for a few seconds and make sure nothing covers it. You can also type the numbers yourself.
</details>

**Still stuck?** [Open an issue](https://github.com/pjorritsma/Fish-Flingers-Fixed/issues) and say what you expected and what happened. A screenshot of the whole game at its original size helps a lot. Issues are public, so close or cover private chat first.

**Questions or feedback?** Send me a DM on Discord: `.pjotter` (with the dot).

## Version history

<details>
<summary>Show what changed in each version</summary>

| Version | Changes |
|---|---|
| v35 | Explains what to do when Windows scales the game |
| v34 | Tells when a new version is out, with an Update button |
| v33 | Says so when the game interface is scaled, instead of not finding the Ratings window |
| v32 | No missed tip or big fish after a misread time in a nearly empty chat |
| v31 | No missed or repeated messages after resizing or scrolling the chat, finds a moved chat sooner |
| v30 | New name Fish Flingers v3, a new icon and a safer idle alert |
| v29 | Understands `grey m` and `green m` in chat |
| v28 | Reads the reward shop |
| v27 | Exact tackle from chat, idle alert, Rewards tab |
| v26 | Reads chat windows without the button bar and a third font size |
| v25 | Follows several chat windows, also when they are moved |
| v24 | Skips tackle that belongs to another fish, about one cast less per game |
| v23 | Reads a larger chat font, understands `std` and `crick` |
| v22 | Understands `w/b` and `w/d` in chat |
| v21 | More reliable big fish alert |
| v20 | Big fish alert |
| v19 | Reads the Fisherman's clue, fixed route along the locations |
| v18 | Works with see-through windows |
| v17 | New name Fish Flingers v2, reads the current chat font and tackle clues |
| v16 | Reads fish locations from chat |
| v15 | Reads all visible catches and ignores old ones after a reset |
| v14 | No longer gets stuck on a misread catch |
</details>

## Development

The app is a static site without a build step. Start a local server in the project folder:

```
python -m http.server 8000
```

Then open `http://localhost:8000/index.html?test&hist` in any browser to play a simulated game, without Alt1 or RuneScape. [CLAUDE.md](CLAUDE.md) describes how the code is organised.

The tests need [Node.js](https://nodejs.org) 22 or later and Edge or Chrome:

```
cd tests
npm install
npm test
```

## Support

Fish Flingers is free. Do you like it and want to give something back? You can [buy me a coffee on Ko-fi](https://ko-fi.com/pjotter) ☕

## Credits

- Based on [Fish Flingers Fixed](https://github.com/NightraTV/Fish-Flingers-Fixed) by NightraTV
- Built with the [Alt1 Toolkit](https://github.com/skillbert/alt1) libraries by Skillbert

This is a fan project and is not affiliated with Jagex.
