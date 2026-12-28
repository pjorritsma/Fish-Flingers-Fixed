<div align="center">

<img src="icon.png" alt="Fish Flingers icon" width="96">

# Fish Flingers v2

**An [Alt1 Toolkit](https://runeapps.org/alt1) app that finds the right tackle for every fish in RuneScape's Fish Flingers.**

It reads your catches from the screen, works out the hook, weights and bait for all six fish, and shows you on the tackle panel what to use next.

[**Open the app**](https://pjorritsma.github.io/Fish-Flingers-Fixed/) · [How do I get hints?](https://pjorritsma.github.io/Fish-Flingers-Fixed/hints.html)

<img src="docs/overview.png" alt="Overview tab with the suggested tackle at the top and the progress of each fish" width="432">

</div>

## Install

1. Install the [Alt1 Toolkit](https://runeapps.org/alt1).
2. Copy this link and paste it in the address bar of your browser:

   ```
   alt1://addapp/https://pjorritsma.github.io/Fish-Flingers-Fixed/appconfig.json
   ```

3. Allow the app to **view the screen** and **show an overlay**.

You can also open `https://pjorritsma.github.io/Fish-Flingers-Fixed/` in the Alt1 browser and add the app from there. Close other versions of Fish Flingers first, or they will both draw on your screen.

## How to use it

1. **Press Reset** at the start of every game, before you ask the Fisherman for a clue.
2. **Read the locations.** Open the Ratings window in the game and press **Read Ratings window**.
3. **Fish with the suggested tackle.** It is shown in the bar at the top and marked on the tackle panel in the game.
4. **Keep the catch list visible.** Every catch is read automatically and the suggestion is updated.

The colour of a fish shows how far you are:

| Colour | Meaning |
|---|---|
| White | Still searching for the right tackle |
| Red | Right tackle found, not yet caught at 100% |
| Green | Caught at 100% |

When all fish are done, click a fish to show its tackle on the panel again.

## Features

- **Smart suggestions.** Each catch rules out combinations, and the next suggestion is chosen to narrow down the rest quickly.
- **Reports from chat.** When a player says `trout lake`, `bass far`, `cod 5 6`, `herring docks bone wood`, `herring w/b`, `cod std`, `salmon crick` or `trout grey m`, the app fills in the location and the clue. Exact tackle works too: `salmon wood 2 locust` is tried first for salmon. Without a fish, like `wood 2 loc` or `large 6 worm`, it is tried for the fish it can still be for, and the Hints tab lists it. Chat reports never rule anything out, because players can be wrong. Locations from chat are shown in italics until they are confirmed. You can turn this off on the Hints tab.
- **Clue of the Fisherman.** Ask the Fisherman for your clue while the app is open. The fish, its location and the tackle clue are read from the window and filled in.
- **Hints.** Enter clues you got from other players on the Hints tab to need fewer catches.
- **Counters** for big fish and assists.
- **Big fish alert.** When the chat says `You have hooked a big fish!`, a blinking red box covers the Cast button, a text appears at your cursor and you hear a beep. It is only a warning: a click still goes through it. Turn off the sound or the whole alert on the Hints tab, where you can also test it.
- **Idle alert.** After a big fish, your own or one you assisted with, you have to cast again. If no new catch comes in, an orange box is drawn around the Cast button, a text appears at your cursor and you hear two low beeps. The app waits 20 seconds, or 10 to 30 seconds once it knows how fast you fish. Turn it off on the Hints tab.
- **Rewards.** The Rewards tab shows how many tokens, medals and games you still need for the fishing outfit and the tackle boxes. Open the reward shop in the game and your tokens, medals and tackle boxes are filled in. Tick the parts of the outfit you own already, the shop does not show those. The averages of 30 tokens and 3.5 medals per game come from an old guide, so change them to your own.

| Possibles | Hints |
|---|---|
| <img src="docs/possibles.png" alt="Possibles tab with the remaining tackle per fish" width="400"> | <img src="docs/hints.png" alt="Hints tab with a dropdown per fish for location, hook, weights and bait" width="400"> |

## Something not working?

- **Catches are not picked up:** make sure the catch list is open and nothing covers it.
- **"Catch ignored" keeps coming back:** an earlier catch was probably misread. Press Reset to start over.
- **A location or clue from chat is wrong:** choose the right one on the Hints tab.
- **No big fish alert:** keep the chat window open with game messages visible. If only the sound is missing, click once in the app.
- **The big fish alert stays too long:** it stops when your big fish counter goes up, at your next catch, or after a minute. Click the red bar in the app to hide it sooner.
- **No idle alert:** keep the catch list visible, and the chat or the stats box with your big fish and assists. The app has to see that a big fish is over and that nothing new was caught.
- **Nothing from the chat is read:** the app knows three chat font sizes. Try a smaller or larger chat font in the game settings.
- **Chat reports are not picked up:** only messages sent after you opened the app or pressed Reset count. Questions and unclear messages are skipped.

## Development

The app is a static site without a build step. Start a local server in the project folder:

```
python -m http.server 8000
```

Then open `http://localhost:8000/index.html?test&hist` in any browser to play a simulated game, without Alt1 or RuneScape. [CLAUDE.md](CLAUDE.md) describes how the code is organised.

## Credits

- Based on [Fish Flingers Fixed](https://github.com/NightraTV/Fish-Flingers-Fixed) by NightraTV
- Built with the [Alt1 Toolkit](https://github.com/skillbert/alt1) libraries by Skillbert

This is a fan project and is not affiliated with Jagex.
