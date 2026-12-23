# Harper's Games

Games that Jeff and his daughter Harper (age 9) design together with Claude. Harper makes the design choices; Claude builds.

- Live site (GitHub Pages, branch `main`, root): https://jeffwschneider-afk.github.io/harper-games/
- Code: GitHub repo `jeffwschneider-afk/harper-games` (public). The repo is the source of truth for the games.

| Game | Folder | Link | What it is |
|---|---|---|---|
| Candy Grab | `/` (root) | /harper-games/ | Paper.io-style territory game in candy land |
| Sugar Garden | `/sugar-garden/` | /harper-games/sugar-garden/ | Plants vs. Zombies-style lane defense: candy defenders vs. toothbrush robots |
| Candy Color Studio | `/color-studio/` | /harper-games/color-studio/ | Tap-to-fill coloring book (her take on Color Pop AI) |
| Candy Spa | `/spa/` | /harper-games/spa/ | Busy spa time-management game (her take on Sally's Spa) |
| Candy Faces | `/faces/` | /harper-games/faces/ | Selfie camera with face effects from her games and characters (Snapchat-style lenses) |
| Cupcake Dash | `/cupcake-dash/` | /harper-games/cupcake-dash/ | One-tap candy runner: a cupcake jumps over candy corn (her take on Geometry Dash) |

Each game is one self-contained `index.html` (no build step, no libraries besides the Fredoka Google Font; the one exception is Candy Faces, which keeps Google's MediaPipe face tracker in `/faces/lib/` so tracking runs on the iPad with no outside servers) plus its own `manifest.json`, `apple-touch-icon.png` (180), `icon-192.png` and `icon-512.png`, so each one gets its own Home Screen icon on her iPad and opens full screen. Never move or rename a folder or the repo: it would break the icons on her Home Screen. A new game goes in a new folder with its own icon files.

## How to make changes
1. Attach the repo (`jeffwschneider-afk/harper-games`, push access), clone it, edit the game's `index.html` directly. Keep plain, readable JavaScript in one file.
2. Test in a headless browser (phone ~390x844 and iPad ~820x1180) and check for script errors before pushing.
3. Commit and push to `main`. Pages redeploys in a minute or two; her Home Screen icon gets the new version on next open.
4. Progress lives in localStorage on her device. Keep the same storage keys so her progress survives: `candy_stats`, `candy_outfit`, `candy_hero` (Candy Grab); `sg_max` (Sugar Garden: highest level opened; 16 means level 15 is beaten, so later levels open right away) and `sg_v` (marks that the 5-to-15-level update ran); `ccs_pics` (Color Studio fills, keyed by page id and shape index, so add new shapes at the end of a page or add new pages rather than reordering shapes), `ccs_draw` (Color Studio pencil/brush strokes per page), `ccs_mine` (her mixed custom colors), `ccs_inlines` (In the lines on/off); `spa_save` (Candy Spa: days unlocked, stars, tip coins, bought outfits and decorations); `faces_pick` (Candy Faces: last effect picked); `cd_save` (Cupcake Dash: best % per level, peppermints collected per level by index (field `got`), chosen cupcake look, music and checkpoint settings; add new peppermints at the end of a level's list and new levels at the end).

## Harper's characters (reuse them across games)
Harper wants her characters to show up in more than one game. Keep their names and looks the same everywhere, and add new ones here.

| Character | Look | Games |
|---|---|---|
| Kim Cupcake | Cupcake with legs, green frosting, red velvet cake, big red bow ("like a Christmas cupcake") | Candy Grab (hero), Color Studio, Candy Spa (guest), Cupcake Dash (default runner) |
| Granny Gumdrop | Purple gumdrop, white curls and bun, glasses, pearls | Candy Grab (hero), Color Studio, Candy Spa (guest) |
| Raina Reese | Harper's "Raina Reese's": chocolate peanut butter cup with a ponytail, generic with no real candy-brand wrapper | Candy Grab (hero), Color Studio, Candy Spa (guest) |
| Selena Sourpatch | Pink gummy head, lime gummy body, sugar crystals, orange ponytail with purple scrunchie; generic, no real candy-brand look | Candy Spa (runs the spa), Candy Grab (hero) |
| Catherine Cottoncandy | Pink cotton candy puff with a blue tuft on a paper cone | Candy Spa (guest) |
| Gerry Gingerbread | Gingerbread person with white icing zigzag and candy buttons | Candy Spa (guest) |
| May Marshmallow | Soft white marshmallow | Candy Spa (guest) |
| Gummy Bella | Gummy bear (red, orange, green or blue) | Candy Spa (guest) |
| Donut Dot | Frosted donut with sprinkles | Candy Spa (guest) |
| Lolli Lou | Swirl lollipop with a yellow bow | Candy Spa (guest) |
| Minty Pep | Red and white peppermint candy | Candy Spa (guest) |

In code, each game draws its own copy (Candy Grab `drawHero`, Candy Spa `drawGuest`/`drawSelena`, Cupcake Dash `drawCup`), so when a look changes, change every game it's in.

## Harper's design choices so far
- Candy Grab: candy-land world; medium-difficulty gumdrop bots; power-ups (Sugar Rush speed, bubble gum shield, sprinkle bomb); unlockable outfits (Santa hat, shades, sparkles, crown); she can't trip over her own tail; free steering so she can go in circles; goal is 50% of the map; when you knock out an opponent you get all their land (bots get it too when they knock each other out).
- Sugar Garden: garden candies with different abilities (Sprinkle Flower makes sprinkles, Gumball Shooter, Taffy Wall, Peppermint Freezer slows, Pop Rock Bomb); toothbrush robot invaders (Brushbot, fast Flosser, tough Electric); falling sprinkles are the money; levels 1 to 5 each unlock a new candy; candy-cane sweepers save each lane once. Garden Guide (Dec 2026, Jeff's idea for Harper): it pops up before every level (tap Play level N! to start), and a button on the level menu and the Oh no screen also shows every candy and robot with a picture and a one-line tip. Frozen robots glow icy blue on their own body (no square box). Levels 6 to 15 (Dec 2026, Jeff asked because she was running out; names, candies and robots are Claude's defaults, waiting on Harper's picks): 6-10 are in a snow garden, 11-15 in a moonlight garden, each with its own name (Snow Day, Flosser Race, Boing!, Rainbow Rink, Blizzard Bash, Moonlight March, Hop Party, Electric Night, Toothpaste Parade, The Great Brush-Off). New candies: Jelly Bean Blaster (level 6, shoots 3 rows) and Rainbow Lolli (level 9, hits every robot in its row). New robots: Boing Bot (level 8, hops over the first candy it meets, but not Taffy Walls) and Toothpaste Tank (level 11, slow and very tough). To add a level, add a line to `MORE` and raise `LAST`; a simulated player beat every new level at least 27 times out of 30, no harder than level 5.
- Color Studio: 15 pictures (Kim, Granny Gumdrop, Raina, gingerbread house, sprinkle flower, ice cream tower, toothbrush robot, plus Dec 2026: Sprinkle Snowman, Candy Tree, Donut Pup, Cotton Candy Kitty, Lollipop Butterfly, Candy Castle, Gumball Machine, Cocoa Buddy); 40 colors plus a "+" mixer for her own colors; fancy fills: rainbow, rainbow stripes, sparkle, gold glitter, galaxy, stars, hearts, sprinkles, peppermint, stripes, dots, snowflakes, mint chip, sunset, ocean; tools (Jeff's idea, Dec 2026): Fill, Pencil, Brush and Spray paint (Jeff's idea, Dec 23) in 3 sizes, Eraser, and an "In the lines" toggle (Jeff's idea) that keeps pencil/brush inside the shape where the stroke starts. Outlines stay on top of brush strokes. A "📸 Save" button (Jeff's idea, Dec 23) makes a 1200px picture and opens the iPad share sheet so she can pick Save Image (older devices: press and hold the picture).
- Candy Spa (Dec 2026): Harper's picks were Candy Spa in Candy Land; owner **Selena Sourpatch** (her new character: pink gummy head, lime gummy body, sugar crystals, orange ponytail with purple scrunchie, kept generic with no real candy-brand look); treatments Nails, Makeup, Hair, Face Mask, Dress Up (clothing) and Jewelry; Relaxing difficulty; extras: decorating, outfits for Selena, VIP guests. Guests are characters from the list above; a selected guest shows her name. 8 days; stations open day by day (Hair day 2, Makeup day 3, Dress Up day 4, Jewelry day 5), VIPs from day 3 pay double. Selena must stay with guests for Nails, Hair and Makeup; Face Mask, Dress Up and Jewelry run on their own. Tip coins buy outfits (tiara, shades, flower crown, Santa hat, sparkles, gold crown), wallpapers and decorations (lollipop plants, balloons, rug, twinkle lights, chocolate fountain, gummy fish tank, disco ball).
- Candy Faces (Dec 2026): front-camera face effects, one per character or game: Kim Cupcake (frosting hat, red bow, cupcake wrapper), Granny Gumdrop (white curls, purple glasses, pearls), Selena Sourpatch (pink gummy glow, orange ponytail, purple scrunchie, sugar sparkles), Raina Reese (peanut butter cup hat, ponytail, chocolate chip freckles), Spa Day (green mask, cucumber eyes, towel wrap), Candy Grab Crown (crown, shades, sparkles), Sugar Garden (sprinkle flower crown, sprinkle rain), Rainbow Paint (Color Studio face paint), Cotton Candy Kitty, Santa Snow; second batch (Dec 23, she wanted more): Gerry Gingerbread (icing zigzag, candy buttons), Donut Dot (donut hat), Lolli Lou (swirl lollipop buns, yellow bow), Minty Pep (peppermint earmuffs, snow), Gummy Bella (gummy bear ears and nose), May Marshmallow (marshmallow stack, marshmallow rain), Catherine Cottoncandy (pink fluff hair, blue tuft, paper cone). Add new effects at the end of the list. Harper's pick: opening your mouth wide makes a candy burst (themed per effect: bubbles for spa, snow and peppermints for Santa). Camera button saves a photo to the iPad only (share sheet or press-and-hold). Video never leaves the device. Tracks up to 2 faces. Effects are drawn in face units (`EFFECTS` list in `faces/index.html`): to add one, add an entry there.
- Cupcake Dash (Dec 2026): auto-running cupcake, tap to jump, hold to keep jumping. Obstacles are candy corn (spikes, mini and hanging), frosted cake blocks to land on, jelly bean bounce pads, gumball rings (tap in the air to jump again) and a cherry copter portal (the "twirly hat") for flying sections. 6 levels: Frosting Fields (easy), Gumdrop Glide, Cocoa Castle, Ice Cream Mountain, Gingerbread Village, Bubble Gum Sky. Harper's picks: **peppermints** instead of cherries (3 per level, they count when you finish, still saved under the old index list), and a **wings power-up** (Harper's idea) in every level: grab the floating wings and tap again in the air to double jump higher; wings last until you restart from the beginning. Peppermints unlock cupcake looks: Kim Cupcake (free), Strawberry Swirl (2), Choco Chip (4), Rainbow Sprinkle (6), Moonlight Mint (9), Peppermint Swirl (15). Harper found it too hard at first, so it runs at 80% speed with smaller candy corn hitboxes, flying is floaty with wide gaps (pillars 8-9 apart), checkpoints are on by default (save field `cpOn`; never placed right before an obstacle, short pause and upright cupcake after respawning) and still count for finishing. Every level is checked with a solver (`window.CD.step`, `NOWINGS`) to be beatable without wings with lots of slack, and every peppermint to be reachable.
- She wants a separate Home Screen icon for each game, not one landing page.
- Store games she likes: Paper.io 2, DOP 5: Delete One Part, Plants vs. Zombies, Color Pop AI, Sally's Spa, Geometry Dash.

- Christmas touch (Dec 2026, Jeff's idea): falling snow and twinkle lights along the top of every game, all from one shared file, `/christmas.js`, loaded by one `<script>` line at the end of each game's `<head>`. It sits on top without catching taps, isn't in saved pictures, touches no saved progress, and turns itself off on January 2, 2027. For next year, change the two dates at the top of that file. A new game can join in with the same one line.

## Ideas not built yet
- DOP-style "erase one part" puzzle levels (bonus mode for Candy Grab or its own game).
- More coloring pages on request; a color-by-number mode.

## Rules
- Original characters and art only. Games can be inspired by real games but never copy their names, characters or art.
- Kid-friendly: nothing scary, no ads, no outside links, no data collection, no accounts.
- Let Harper choose: offer short multiple-choice options (hero, world, difficulty, extras), build a playable version fast, then let her play and ask for changes. Explain things to Jeff briefly; keep any text meant for Harper simple and fun.
