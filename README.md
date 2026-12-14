# Little Life

A tiny 16-bit life sim that runs in the browser. Leo lives in a small house with a garage and a yard. He cooks, sleeps, gardens and plays guitar, and he can work an office job at Gridline Corp (coworkers, a boss, meetings, spreadsheets) play gigs at The Rusty Anchor (a band, a crowd and a rhythm game), or cook the lunch shift at the Sunny Side Diner (a kitchen crew and an order-rush game). Click the car for a **town map** and drive to places around town, like the FreshCo Market grocery store.

**Play it:** https://townsam.github.io/little-life/ (once GitHub Pages is turned on for this repo)

## Run it locally

There's no build step and no dependencies. Either open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## How to play

- **Click the ground** to walk. **Click furniture or people** to see what Leo can do.
- **Drag the screen** or use the **arrow keys / WASD** to look around. **F** re-centers on Leo.
- **Space** pauses, and **1 / 2 / 3** set the speed.
- Actions queue up under **Doing** in the side panel. Press **×** to cancel one, or click Leo to cancel everything.
- **Free will** lets Leo look after himself when you're not giving orders.
- A **Next:** banner and a bouncing yellow arrow show where to go for the current task (punching in, the printout, the standup, the stage, your car…). An arrow at the screen edge points the way when it's off-camera, and clicking the banner pans there. Turn it off with **Hints**.
- **Sound** and **Music** buttons in the side panel turn effects and the soundtrack on or off. All audio is generated live in the browser; there are no audio files.

Leo has six needs: hunger, energy, fun, hygiene, bladder and social. Money comes from the job (find one on the bedroom computer). Groceries, seeds, vending snacks and desk decorations cost money.

**Weather and seasons:** a year is four 14-day seasons, starting in spring. Each day has its own weather (sun, clouds, rain, thunderstorms, snow or a heat wave), shown under the clock with the season. Rain and snow only fall outdoors, and grey skies show through the windows. Weather does things: rain waters the garden, winter stops it growing (spring speeds it up), grey days drain fun faster, heat waves make Leo sweaty and tired, standing in the rain gets him soaked, playing in the snow is fun, snow piles up and melts, and wet or icy roads make the commute game slide. In test mode you can force the weather or the season.

**Holidays:** each season has its holidays on fixed days, and they show on the phone calendar (★). The evening before, someone texts a heads-up, and on the day a banner under the clock says what's on. **New Year's Day** (spring 1, day off). **Opening Day** (spring 6): baseball on TV from 1 PM. **Summer Fireworks** (summer 4, day off): watch from the picnic table from 9:30 PM. **Halloween** (fall 10): costumes in the wardrobe, pumpkins and orange lights out front, and handing out candy to trick-or-treaters from 6 to 9 PM. **Thanksgiving** (fall 13, day off): Grandma comes over at 5, so cook a feast on the stove. **Winter Holiday** (winter 11, day off): lights on the house all winter, gift cards from Grandma and friends, and you can send friends a gift from their contact page in the phone. **New Year's Eve** (winter 14): fireworks and a countdown at midnight. Days off close the office and the diner; the club puts on a bigger holiday show instead. Heavy snow on a winter workday morning can also make it a **snow day**. Test mode can jump to any holiday.

**Around town:** click the car and choose **Open the town map** to see every place you can drive to, with opening hours and drive times. **FreshCo Market** (7 AM to 10 PM) is a walkable grocery store: fill your cart from the aisles, freezers, dairy case and produce, then pay at the register. Groceries are cheaper than ordering from home: each meal's worth of groceries lets you cook at home without paying for delivery, snacks stock the fridge, frozen pizza adds leftovers, and with cooking skill 2 you can buy gourmet ingredients for a feast. There's also a bakery café, free samples and a restroom. **Riverside Mall** (10 AM to 9 PM) has seven floors around an open atrium: ride the animated escalators or call the glass elevator for a cross-section ride up the building. Floors: 1 Grand entrance (fountain, coffee cart), 2 Fashion, 3 Tech and music, 4 Home, 5 Food court, 6 Entertainment (cinema and arcade) and 7 the Rooftop (sky garden and telescopes). Most shops open in a later update. The pet store opens soon.

**Test mode:** the **Test mode** button (next to Hints) snapshots your game and lets you roam freely: teleport to any place, mall floor or job site, set or freeze the clock, and needs and money stay topped up. Nothing is saved while it's on, and turning it off restores your game exactly. It starts and ends at home.

**Jobs:** apply on the bedroom computer. **Gridline Corp** (office, Mon–Fri 9 to 5) has coworkers, an inbox of spreadsheet and typing tasks, meetings and a boss. **The Rusty Anchor** (musician, Thu–Sat nights) is a club with a band, a crowd and a rhythm game: hit **D F J K** (or tap the lanes) as the notes cross the line. The music is generated live in the browser. Practicing guitar at home raises your **guitar skill**, which makes the timing more forgiving. At skill 1 you can **write your own songs** on the computer in the **Songwriter**: pick a key, major or minor, a tempo and four bars of chords, then click out a melody on the note grid (or let Leo hum an idea) and hear it loop. Writing takes an hour at the desk, and reworking an old song takes 30 minutes. Your newest song joins the set list, and at the gig its chart is the melody you wrote, with your chords in the backing. **The Sunny Side Diner** (line cook, Tue–Sat lunch shift 10:30 to 3) has a kitchen crew, a time clock by the front door, a prep counter and a lunch rush at the griddle from 11:30. In the rush, tickets come in on the rail: grab ingredients (**1–9**), cook meat, eggs and fries on the grill (**Q W E**) and fryer (**R**) without burning them, then serve the matching plate (**Space**). Cooking at home or at work raises your **cooking skill**, which makes home meals more filling and quicker and widens the burn window in the rush.

**Friends over:** once you're friends (40+) with a coworker or bandmate, invite them from the computer. They ring the doorbell about half an hour later and hang around the house. Click them to chat, watch TV together, cook dinner or have a cookout for two, or play guitar together (bandmates jam, which raises guitar skill). Good visits raise the friendship. People are busy during their own work hours.

**Phone:** press **P** or the **Phone** button. Friends, bosses, Grandma and the landlord text Leo (shift reminders, bill notices, invitations to hang out), and the button lights up when something's unread. Apps: **Messages** (reply to invitations, send a text once a day per person for a small friendship and social boost), **Calendar** (the week's shifts, gigs and bill due dates), **Contacts** (text someone or invite a friend over while you're home), **Bank** (balance, bills, pay from anywhere) and **Places** (what's open and when). Time stops while the phone is out.

**Shop and bills:** the **Shop** button (at home) sells upgrades (better bed, TV, couch, PC, stove, fridge, shower), new things (aquarium, espresso machine, arcade cabinet, hot tub) and a sports car. Bills arrive in the mailbox every Monday starting in week 2: $300 rent plus utilities, which go up $6 for each thing you own. They're due Thursday. Late bills get a $25 fee, and three days after that the power goes out (no TV, computer or stove) until you pay at the mailbox.

## Saving

The game autosaves to your browser (localStorage) every few seconds. There are **three save slots** (the **Saves** button). You can load another slot, start a new game in an empty one, delete old ones, **download a backup** file of the current slot, or load a backup into it. **New game** asks what to name your character. Slots can only be switched from home, outside test mode and outside a work shift.

**Settings** (the button by Test mode): sound effects, music, master volume, hints, pause when the tab is hidden, a 24-hour clock, larger text, and calmer visuals (no lightning flashes or blinking buttons). Settings are shared by all slots. The office day isn't saved, so closing the game mid-shift counts as walking out (−5 performance), and the browser warns you first.

## Project layout

Everything is plain JavaScript loaded as classic `<script>` tags in order (see the bottom of `index.html`). The files share one global scope, so **order matters**: a file can only run top-level code that uses things defined in earlier files. Functions can be called from anywhere at runtime.

```
index.html               page markup (game screen, side panel, popup container)
css/style.css            all styles
js/core.js               constants, home map, game state, save/load
js/sprites.js            pixel-art helpers and the character sprite (Leo and NPCs)
js/artkit.js             cached modular pixel-grid sprites and palette-swap presets
js/npcart.js             NPC sprites: Leo's ArtKit body recoloured per person, plus hairstyle heads, glasses and mustaches
js/home/furniture.js     home, garage and yard objects: drawing, menus, the garden
js/home/actions.js       home actions (each action is a list of steps)
js/sim.js                pathfinding, action queue, needs, free will
js/render.js             particles, sky/night, background tiles, the main draw()
js/holidays.js           holidays: days off, snow days, fireworks, lights, costumes, candy, the feast with Grandma, gifts
js/weather.js            seasons, daily weather and forecast, rain/snow/lightning, and what weather does to needs, the garden and driving
js/ui.js                 click menus, camera, speed controls, side panel
js/office/jobs.js        careers, the commute, switching scenes
js/office/art.js         office furniture sprites
js/office/objects.js     coworker data and office furniture with menus
js/office/npcs.js        coworker schedules, walking, talking, relationships, boss rounds
js/office/actions.js     office actions and office free will
js/office/workday.js     daily tasks, events, arriving/leaving, drive animations
js/office/popups.js      standup quiz, paper jam, day report
js/office/sidepanel.js   "Today at Gridline" checklist and coworker list
js/home/shop.js          shop, upgrades, new furniture, bills and the power shutoff
js/home/music.js         guitar skill
js/home/songwriter.js    the Songwriter (key, chords, melody grid, preview) and turning written songs into gig charts (css/songwriter.css)
js/home/friends.js       inviting friends over and doing things together
js/home/phone.js         the phone: texts, calendar, contacts, bank and places (css/phone.css)
js/club/club.js          The Rusty Anchor: map, band and crowd, gig-night timeline, club actions
js/minigames/rhythm.js   rhythm game and Web Audio chiptune engine
js/minigames/rush.js     lunch-rush cooking game and the cooking skill
js/diner/diner.js        Sunny Side Diner: map, kitchen crew and customers, lunch-shift timeline, diner actions
js/town/town.js          places around town, the town map and the shared trip plumbing
js/town/grocery.js       FreshCo Market: aisles, cart and checkout, shoppers and staff
js/town/mall.js          Riverside Mall: seven floors, atrium, escalators, glass elevator ride, crowds
js/testmode.js           test mode: snapshot and restore, teleport, clock controls
js/settings.js           Settings window, save slots with backup/restore, and the New game dialog (css/settings.css)
js/sound.js              sound effects and the background music themes
js/objectives.js         the "Next:" hint, the objective arrow and the Hints toggle
js/minigames/driving.js      commute driving game
js/minigames/workstation.js  GridWorks (spreadsheet + formula engine) and Scribe (typing)
js/main.js               starts the game loop
tools/artkit-studio.html browser sprite inspector, zone checklist, and PNG <-> ArtKit converter
```

### Key ideas

- **Tiles:** the world is a grid of 16×16 px tiles drawn on a 320×192 canvas, scaled up with `image-rendering: pixelated`. Maps are arrays of strings, one character per tile (`W` wall, `f` wood floor, `y` grass, and so on).
- **Objects:** each piece of furniture has a position, a footprint, a `st` (the tile Leo stands on to use it), a `draw()` function and a `menu()` that returns `[label, makeAction, disabled]` items.
- **Actions:** an action is a list of steps. `go` walks to a tile, `use` plays a pose for a number of game minutes while changing needs (`fx`), and `fn` runs a callback.
- **Scenes:** home and office each have their own map, object list and cached background. `setScene()` swaps between them.
- **Time:** at 1× speed, one real second is two game minutes. Popups (the work computer, the meeting and so on) pause time.

## Credits

Fonts: [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) and [VT323](https://fonts.google.com/specimen/VT323) from Google Fonts (SIL Open Font License). All pixel art is drawn in code.

© Andrew Towns. All rights reserved.

## Development

The game itself has no dependencies and no build step: open `index.html` in a browser (or serve the folder) and play. The
npm setup below is only for checks and tests.

```bash
npm ci                              # once
npx playwright install chromium     # once, downloads a test browser
npm run check                       # clashing global names across the game's scripts
npm test                            # headless playthroughs (about 2 minutes)
```

All game scripts are classic `<script>` tags that share one global scope, so two files declaring the same top-level name
breaks the game: a duplicate `let`/`const` stops the second file from loading, and a duplicate `function` silently
replaces the first. `npm run check` catches that. The tests in `tests/` play through the main loops: booting and drawing
every place by day and night, saving, the office commute, a lunch rush, a gig, a grocery trip, the mall, and test mode.
GitHub Actions runs the syntax check, the clash check and the tests on every pull request (`.github/workflows/ci.yml`).
