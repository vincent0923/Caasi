# Changelog

Entries for v35–v54 were reconstructed from the git history.

## v93 (2027-01-01)
- The jumping game is an arcade machine now, and so is its icon: a coin drops into the slot before every game. After a fall a countdown asks CONTINUE?; another 10 C and he goes on where he was.
- Who gives up sees Chad with a bump and a plaster on his head, to a sad trombone.
- Landing on the very edge is no fall any more: he rows with his wings, sweats, pulls himself up and says phew.
- About three times as many coins, each worth 2 to 100 C by chance. Most are small, because the balance stays: about even after 30 games. Single games differ more than before.

## v92 (2026-12-31)
- Talking Chad has seven voices, from low and scary to high and friendly: a giant, a zombie, Gollum, an old man, the chicken, a mermaid and a mouse. Every reply takes another one by chance, on the phone too.

## v91 (2026-12-31)
- The jumping game feels lighter: Chad is 30% smaller, leaves the tile faster, hangs in the air for a moment and lands softly with a small hop. The landing sounds are short and high instead of a thud. The distances are the same.
- The coins are balanced: every game costs 10 C, and only tiles with a coin over them pay. One game can win a lot or nothing, in the long run about 9 C a game come back, however well he jumps.
- The daily limit and the free games are gone. Parents can still switch the game off.

## v90 (2026-12-31)
- New in the Kid Edition: the jumping game. Hold, let go, and Chad somersaults to the next tile. A game costs 10 C (long press).
- 20 kinds of low-poly tiles pay 5 to 100 C, the better the rarer. One tile in a hundred is a present: an outfit that waits in the chest.
- He squashes while he is wound up, tiles give way, the centre of a tile rings higher every time, and falling hurts. Phones with a motor buzz along.
- Parents: Settings > Themes and prizes sets how much a kid can win per day (200 C to begin with; no limit or no game are possible). After that the game goes on for free, without coins.
- The coins of a game are booked in one entry, also when the app is closed in the middle. They do not count for the week or the level.

## v89 (2026-12-28)
- Nothing changes on the screen. The scripts moved into `src/` (core, farm, kid, parent) and the documents into `docs/`.
- `CLAUDE.md` is short now: each folder has its own rules, and releasing, changing a theme and changing the sync are skills. A guard stops edits of generated files and pushes to `main` that fail the release check.

## v88 (2026-12-28)
- Talking Chad is made anew: a real 3D figure instead of an enlarged picture, sharp on every screen. He opens his beak while he talks, blinks, holds a wing to his ear while he listens, holds the phone, gives way to the finger that pokes him, and falls over with stars around his head.
- Three buttons instead of six: corn, phone, fizzy drink. The potions, the beans and the newspaper are gone.
- Two rules: he repeats what the kid says, and on the phone he answers. He says real words now: hello, yes, no. He no longer hangs up by himself.
- The noise of the road is ignored; of a long song he repeats the last three seconds.

## v87 (2026-12-28)
- Talking Chad, for example for the back seat: the button 🐔🎤 above the farm of the Kid Edition opens him large, in the form and outfit he wears. He is always the low-poly one, whatever theme is chosen.
- He says what the kid says in a high chicken voice, with a moving beak. On the phone he answers any question at random: yes, no, a laugh, a groan or, rarely, a burp. A song on the car radio he does not repeat: he burps at it, laughs, says no or dances. He eats corn, burps after a fizzy drink, and beans have consequences. Two of five potions make ten mixtures; some change his voice too. Poked too often he falls over. Left alone he reads the newspaper.
- Works without a network. No coins, nothing is saved to the family. What the microphone hears stays in the memory of the device until he has said it; it is never stored or sent. 🎤 switches it off, and the device remembers that. Everything but repeating works without it.

## v86 (2026-12-25)
- The UFO takes only animals and things of the farm, never trees. A tree that was taken before stands again.

## v85 (2026-12-25)
- Fixed: the farm went black and stayed black when Chad got a hat, an outfit or a new form while he slept.

## v84 (2026-12-25)
- The UFO really dodges now: faster, all over the sky, with feints and sudden turns, and it darts away from a finger that lands beside it. The ring around it that counts as a hit is smaller.
- Its tune is faster and starts 15 seconds before it comes.

## v83 (2026-12-25)
- An eerie tune of our own plays as long as the UFO is there.

## v82 (2026-12-25)
- The UFO is harder to hit: it flies faster, and after a hit it has a shield for three seconds and darts about.

## v81 (2026-12-25)
- A jail on the kid's farm shows what the UFO took. The kid picks a thing and an important task for it; once a parent approves, the UFO brings it back with its coins the next time the app is opened. It cannot be shot at then.
- Chasing the UFO away no longer brings anything back: it only saves what it was after and leaves a piece of the gem.
- Phones and computers now take the Kid and the Parent Edition for two different apps. Before, the kid's app claimed the whole address, the parent page included.

## v80 (2026-12-25)
- A tap no longer plays notes of a scale: one soft wooden tick on the farm, always the same, so it does not clash with the music. The tap of the buttons keeps one pitch too.

## v79 (2026-12-25)
- Tapping the farmer opens no window any more. The farmer hums instead, in four moods: calm, fond (while cuddling or tapped again), angry (at the UFO, or as the cook) and sad (when the UFO has a hen).
- The farmer has no name. Parents can choose an uncle or an aunt in Settings > Themes and prizes: the same clothes, but long hair, another build and another voice, in both styles and all moods.
- Background music in the style of a 16-bit farm game, our own tunes: one for the day, a lullaby after dark. Quiet pauses in between, softer while a UFO is there. Parents can switch it off on the same page.
- Animals nobody taps are much quieter: about one call every two minutes instead of four a minute.
- The documentation is brought up to date: new README, corrected known issues and architecture notes. Two outdated diagrams are gone.

## v78 (2026-12-25)
- A kid device that is not connected yet shows a wide button above the farm, on phones too. The field takes the family code or the whole pairing link (for iPhones, where a link opens in Safari and not in the app on the home screen).
- The Kid Edition never shows the saved address and family code again: only stars, nothing to copy. Leave a field empty to keep it.
- When the moving farm cannot start (a tablet short of memory), it tries again by itself instead of staying a still picture until the app is opened again.
- The old coin icon of the app is replaced by the chicken everywhere. The coin stays the sign for points.
- Reduce Motion on a device no longer changes anything in the app: parties, the gem, the letter, flying coins, the chest, page changes, shaking and lightning are the same everywhere.

## v77 (2026-12-25)
- The farm stood completely still on devices with Reduce Motion switched on (iPad: Settings > Accessibility > Motion). Now everybody moves there too and the UFO comes; only the camera does not shake and lightning is dim.

## v76 (2026-12-25)
- Themes and prizes are managed on one page: Settings > Themes and prizes. The UFO page keeps the calendar and the pieces of the gem, with a button to it.
- A parent can take back what the kid has already opened (second tap to confirm) and put any locked prize or the pixel theme into the chest, as often as wanted. What is taken back disappears on all devices and may drop from the UFO again.
- The separate button that unlocked the pixel theme is gone: put it into the chest instead. The 3D theme always stays, so the kid is never without one.

## v75 (2026-12-25)
- The UFO takes things: a hen, a tree, a pumpkin, the milk can, the trough. It looks around for 45 seconds, pulls for 15 and flees for 20, and can be hit all the time.
- It takes three hits. Each one makes it 30 % faster and puts an exclamation mark over Joe's head; with three he gets the rocket launcher. It stays until the rocket has hit, also when the third hit came in the last moment.
- Chased away in time, the thing sinks slowly back and costs nothing. If the UFO gets away it costs 50 coins, or what is there. Every time it is chased away on a later evening it returns one thing with exactly those coins.
- Parents see in the UFO calendar what is still missing.
- Hits can be felt: the picture stops for a moment, the ship flashes and is knocked away, blocks fly, a cross marks the spot, and every hit sounds heavier with a higher bell. The last one ends in slow motion. New sounds for hits, the explosion and the gem.
- It starts slower, stays whole inside the picture on flat screens, and a ring around it counts as a hit, also where it was a blink ago. Touching is enough, no need to lift the finger in time.
- Each victory brings a third of an energy gem, which hangs over the chest. Three pieces make a gem and the gem makes a prize. Prizes that are in the chest already stay.

## v74 (2026-12-25)
- Parents: the Tools page is gone. Everything on it was there twice: tasks are edited by a tap, saving to the cloud happens by itself, and ⚠️ and the limit are in the editor (any other limit too).
- A sort button next to "New task": eight ways to sort, filters for state, type, limit and more.
- Zones: hold one to edit or delete it, ＋ at the end of the row adds one. Tasks of a deleted zone stay, without a zone.
- Smart prices and exchange rates are together on the new Economy page.
- Stars (difficulty) are gone. Level progress follows the coins of a task, the farmer's mood counts tasks. The mood starts fresh once, so nobody is charged for the change.
- The worth shown when giving extra coins uses the family's own exchange rates.

## v73 (2026-12-25)
- The UFO is a big ship with lights that cruises far out in the sky, from 7 pm on. A tap sends it running; Joe takes the rocket launcher and a homing rocket does the rest. It can be tapped all the time, also with the hen on board.
- What it leaves falls into the chest. The kid opens it with a long press and does not see before what it is.
- Parents see for every prize whether it is locked, in the chest or found, and can take it back while it is in the chest.
- Switching today off and on again in the UFO calendar lets it come once more today.

## v72 (2026-12-25)
- Icons for tasks: 361 standard ones in eight groups (sport, learning, music and craft, chores, garden and pets, eating, sleep and care, more), so parents need no emoji keyboard. The list has its own window and opens on the group that fits.
- Each of them is drawn in the style of both Chad themes.

## v71 (2026-12-25)
- The weekly chests (1,500 and 2,400 points) are gone, with their progress bar and countdown: quests are paid once. Coins from earlier chests stay.

## v70 (2026-12-25)
- Kid Edition: fewer words. Where a picture, an animation or a sound already says it, the text is gone: bottom bar, task types, Looks, Chad's album, reward chest, the Today page, handing in, and the evening check. Task names, dates, praise and notes from Mum and Dad stay.
- Looks and Chad's album: tap the picture to put it on, a tick shows what is on.

## v69 (2026-12-25)
- The reward screen after the UFO shows the picture and "You got something new!", without the name of the outfit.

## v68 (2026-12-25)
- Chasing the UFO away now leaves an outfit for Chad instead of 150 coins. There are eight: Gundam with a light saber, giant mech with a chainsword, diamond armour with a diamond sword, space hunter with an arm cannon, little monster, disco singer and rock star with microphones, star hero. Each comes in both Chad themes, fits every form and is worn while he walks, sleeps and is carried.
- Outfits cannot be bought. The kid sees only what was found (Looks → Chad's outfits); parents see all prizes below the UFO calendar. Diamond armour waits until Chad has grown up.
- Parents can lock the pixel theme (Settings → Themes). The kid then uses the 3D theme and can win the pixel theme from the UFO.
- Looks no longer shows themes that are not unlocked; themes a parent released for sale are still shown.

## v67 (2026-12-25)
- UFO calendar: parents tap a date to add or remove the UFO of that day, for every kid on its own. Two parents can change different days at the same time.
- The pause button of the farmer says when to use it, and the card tells what a pause does.

## v66 (2026-12-25)
- The whole Kid Edition looks like the theme that is on. Pixel Chad: pixel frames, a wooden menu, grass behind the page, pixel letters (also Chinese) and pixel icons. Chad 3D: facets on buttons, a folded meadow, round letters (also Chinese) and folded-paper icons. The coin is drawn in both styles.
- The icons are a font of the theme (`icons.woff2`), so every emoji in the app changes with it, also the ones of a parent's own tasks. An emoji the font does not have shows as before. Made by `tools/theme-art/icons/`.
- Fixed: the fonts of the themes were never used, because the reset in `vendor.css` won over `styles.css`.
- The tick box on the Today page no longer covers the picture.

## v65 (2026-12-25)
- **The pixel theme is a new drawing.** Real 2D sprites in the style of a handheld game instead of 3D made blocky: barn, trees, animals, Uncle Joe in all three moods, and light, shadows, sunset, snow and night to match. Chad's thirteen forms follow the kid's own drawings. The king's black feathers are his tail, not hair.
- Chad no longer snaps back in one frame when a small move is interrupted (both themes).
- Nobody on the farm talks any more, no speech bubbles: moves and faces tell it, also when the UFO comes and goes. The cheer for chasing it away fades in and out as big words over the screen.
- It needs no 3D graphics any more and is a third smaller to download. The 3D theme looks as before.
- **Fixed: a price changed by one parent could fall back.** One failed request on a bad network was taken for "this database has no protected saves", and the phone then wrote without checking until the app was opened again. Now it gives up only after three tries that point to it, and never once it has worked. Coins were not affected.

## v64 (2026-12-25)
- Kid home: the buttons moved from the sky to a row above the picture, so they no longer cover the UFO. The UFO also has a bigger target.
- The menu is gone: one button changes the language, themes are changed under Looks, and sound is always on.
- The yellow "treasure chests for you" banner is gone; the red mark on the golden egg is enough.
- Wild tapping on the farm: a new move starts only when the last one is over, the chest takes one tap until its card is open, and extra taps only ring a soft music box.
- **Opens at once.** The app starts from the files on the device and updates in the background; before, it asked the server for every file first. While the page is built, Chad rocks in his egg. A half-finished release can no longer mix two versions.
- **The farm answers taps.** Trees, clouds, pumpkins, windmill, lantern, barn, fire, grass, moon and all animals react. A tap on a chicken: Joe feeds them. Three taps on the same one: he picks it up and strokes it. The milk can: he brings water. The fire at night: guitar or marshmallows, and a piece for the chickens.
- **Joe is quiet.** He mostly stands or strolls and never starts to talk. Tap him to ask: what should I do now, what did I do well, what can I do more of, what do you do all day.
- **Night.** From 22:00 Joe is in the house and the animals sleep and dream; taps do not wake them. From 6:00 a tap wakes them, at 8:00 they wake up alone.
- **Sky.** Fifteen skies between dawn and night. The picture looks west: the sun grows, turns yolk orange and sinks behind the hills, sunrise is behind us, and shadows follow the sun. The moon is smaller, in the middle, and shows its real phase. Darker nights with warm light from the farmhouse, a campfire, snow on roofs and trees in a cold winter.
- **Sunset in the 3D theme.** The sun sinks on the left behind the barn. What it reaches turns gold with a golden edge, the shade turns a little blue, faces stay warm. It is weaker under clouds and switches itself off on a slow phone.
- **After sunset** sky, hills and ground go from orange to purple, blue-violet and deep blue before it is dark. The first stars come out when it turns blue.
- The Chinese flag on 1 October and the Australian flag on 26 January.
- Chad moves softly: the twitching is gone (it came from two movements fighting each other).
- Today: tick boxes on every card, and the send bar is always there. Prizes tab removed; coins, minutes and pocket money are in one line.
- The straw boxes are gone, and changing a theme no longer flashes a big Chad.
- Parent app: pages change at once. The fading and the red bar at the top (the status bar took the colour of an old theme for a moment) are gone.
- Pairing a kid device: a "Connect" button shows until it is paired; later, hold the app icon for 1.5 seconds.

## v63 (2026-12-25)
- **Sync no longer depends on device clocks.** Devices take the time from the database; every save is newer than the version it was made on; two devices never use the same version number. Fixed with it:
  - A change on a device with a slow clock was undone by an older copy, and coins earned right after a calibration or reset got lost.
  - Two devices saving in the same moment: one change disappeared. Now it is noticed and sent again.
  - Something done offline was only sent with the next save. Now it goes out as soon as there is a network.
  - A chest, weekly chest or refund handled on two devices at once was paid twice.
  - Two parents editing tasks: the second save replaced everything the first had changed. Changes are now merged field by field.
  - A phone that had just been paired and was used before its first download replaced the balance with 0.
  - A save during a slow download was undone by the older copy that arrived after it.
  - Built-in tasks filled in on one device counted as a parent's change and could undo the other parent's edits.
  - Writes are now conditional (ETag / 412): the database refuses a save made on an outdated copy, and the app merges and sends again.
  - New random test with four devices, wrong clocks and a bad network.
- **Buttons that move coins need a long press**: send a request, open a chest, weekly chests, buy a theme. A tap shows how. Buying a theme also asks first.
- Opening a chest: it shakes, grows, then the card unfolds.
- Each night and each tidy day is paid once. Gone: the bonus and counter for five bedtimes in a row, and the "all week" tasks for snacks, socks, room and cars (switched off, parents can switch them on again).
- My wins: the week row and "Have another go" are gone.
- UFO: comes on random days, 2 to 5 days apart, planned ahead and the same on all devices of a kid. Parents see a calendar of the next 30 days under Tasks > Farm; the kid does not. Chasing it away in time pays 150 C at once as an Easter egg, without review. It does not count towards the weekly chests.
- Only the two Chad themes are left. The seven older ones moved to `archive/themes/`: the kid does not see them, parents find them under Settings > Themes and can release one into the kid's shop or take it back. What a kid bought stays recorded.
- Fireworks: only on public holidays after dark, when the app is opened for the first time that evening or again after more than two hours.
- The keeper lifts Chad into his arms and strokes him there instead of kneeling down.

## Themes (2026-12-24)
- Chad art after the new concept pictures: warm yellow at every age, so he stands out from the white hens. The top of the shell stays on his head until he hatches.
- New forms: Cool Chad (LV.6, spiky hair, sunglasses, wings on his hips; replaces Patchy Chad) and Flying Chad (LV.25).
- From LV.25 Chad flies a round over the yard, also to get away from the cook. Every hatched Chad leads the hens once around the yard, so he can be seen from all sides.
- The keeper has softer colours and new hair, holds his stomach when hungry, and has bloodshot eyes when angry.

## v62 (2026-12-24)
- **Chad grows up step by step.** In his shell (LV.0) he stays put: he rocks, leans out to eat and ducks when scared. At LV.2 he hatches, wears his sunglasses and is bigger than the other chicks. New in between: Patchy Chad (LV.6). He gets a little taller with every form.
- The bucket is a toy now: round Chad hops in for a nap. Party and Santa Chad became one form, Big Chad (LV.30).
- **Holiday hats** on every form: Santa hat 12–26 December, God of Wealth hat from Chinese New Year's Eve to the Lantern Festival, party hat on other Chinese and Australian public holidays (not on days of remembrance).
- Pixel King Chad wears his crown properly.
- Pixel Chad is the default theme and 3D Chad a free gift in the chest. All other themes, Nintendo included, are locked and cost 500 C. Themes a kid already bought stay open.
- Parents can hold a reward that was not opened yet (Review > History) to change its title, coins or note, or to take it back.
- **Simpler parent app.** Every tab opens on what is used daily; the rest is one tap away on a sub page. Tasks: Tasks, Prices, Farm, Tools. Redeem: Redeem, History, Rates. Settings is a short list. Far less text.
- Hold a task to delete it, or use Delete in the editor. Deleted built-in tasks stay gone. Coins and records already earned stay.
- The task editor also sets how often a task can be claimed (once a day for new tasks) and whether it is important.
- **Kid app in pictures.** Quests are picture tiles, Check-in is "What did you do today?", the log became a sticker album, and wording is for children.
- Movement: pages slide in, tiles pop, finished tasks fly off in a letter, four different parties when a chest is opened, and the next chest opens by itself. All of it respects "reduce motion".
- **Evening check-in.** From 20:30 the kid app asks whether something still needs claiming, up to three times an evening, until an adult has approved three or more of today's claims in one go.

## v61 (2026-12-24)
- The task editor offers a list of icons to pick from, grouped by category, with a field for any other emoji.
- New deadlines: Monday to Friday 21:30, and 21:00 on any day of the week.
- A task can no longer be claimed after its deadline. Daily ones open again at midnight, all others on Monday 00:00. Claims sent in time stay and can be approved later.
- Smart prices (Adaptive Engine): the analysis always runs, and the switch is now Manual or Auto. Manual (default) shows how many suggestions there are and the parent picks. Auto moves prices a small step every day; a review by hand applies everything at once. Families that had it on start in Manual and keep their current prices.
- With several kids, the Tasks tab always shows the kid switcher, because each kid has their own prices.
- Clean-up: about 1,100 lines of unused code removed (old parent views, mum/dad roles, the PIN dialog, old redeem requests).
- Styles and icons ship with the app: no other site is needed, it looks right offline and opens faster.
- Syncing downloads data only when something changed.
- The menu shows the family's real exchange rates.

## v60 (2026-12-24)
- Adaptive Engine: the review compares with the prices in force instead of the original ones, so an adjustment already applied is no longer offered again. When nothing needs changing it says so. Unticked tasks keep their current price, and full task names are shown.
- A task can have no zone ("No zone" in the editor, the default for new tasks). It shows under "All" for the kid.
- Smaller text in fields and drop-downs on phones, except iPhone, which would zoom into them.

## v59 (2026-12-24)
- **The Chad scene is now real-time 3D**, like a game: a farm with a barn, windmill, moving grass and clouds, a small flock of hens and chicks, soft shadows and a moving camera. Figures are smaller, so the stage is no longer crowded.
- **The keeper is a new character** with messy hair, round glasses and a face that moves (eyes, eyelids, brows, mouth). Kind: throws grain the hens really peck up, waters, gives a worm, pets Chad and picks him up for a cuddle. Hungry: rubs his tummy, stirs, drinks, secretly reads a chicken cookbook. Evil: sneaks, shouts, chases with pan and knife, trips over his own feet. Caught: a cage drops, he dances and swings the key.
- **The sky is real.** Sun, moon (with its phase) and stars follow the sunrise and sunset at the family's place; rain, snow, fog, wind, clouds and storms follow the current weather. The keeper's mood only tints the light. At night there are a lantern, a lit window and fireflies.
- **More room on the farm**: the camera stands further back, so people, hens and the saucer fill much less of the picture.
- **Fireworks** after dark: often on public holidays of Australia and China, now and then on other nights, none in rain, storm or fog. A bright moon hides most stars.
- **A flying saucer** sneaks up now and then and beams up a hen or an egg (the hen walks home later). Tap it and the keeper fights back: shotgun, stones, or pan and knife, depending on his mood.
- **New sounds**, made on the device from wood, metal, strings and animal voices (`caasi-sound.js`). The farm makes its own.
- **No more flicker while updating**: a cover hides the page until the current theme is ready, an update reloads once, and downloaded themes are kept.
- **Praise names the deed, not the child**: default notes, suggestions for parents, level titles and Chad's keeper.
- Any parent device finds the place and the weather and shares both; kid devices need no permission. Until then it is Melbourne. Only a position rounded to about 10 km is stored (`<code>_sky`) and sent to Open-Meteo.com. The Tasks tab of the parent app shows the place, weather, sunrise and sunset.
- **Pixel Chad has the same scene and the same rules**, drawn as pixel art.
- Chad's scene also plays while the parent has paused the keeper; he is always kind then.
- On slow phones the picture gets fewer pixels instead of stuttering. Without 3D the still pictures stay.
- Tests: new `scene`, `weather` and `visit` suites.

## v58 (2026-12-24)
- **Themes are separate from the app.** Every theme is now data in `themes/<id>/` (texts, colours, sounds, images). The app checks for changes on start, when it comes to the front and every 10 minutes, so a new or changed theme arrives without an app update. Broken themes are skipped; downloaded themes work offline.
- **New theme: Chad 3D**, low-poly models of the kid's nine drawings, with a farm and a golden egg. It is a free gift in the chest.
- Pixel Chad stays as a free theme. Themes, picks and points are unchanged.
- **Chad 3D moves.** He strolls, pecks, runs laps and is looked after by Farmer Joe, who feeds, waters and pets him.
- **The keeper reacts to important tasks.** Kind farmer → hungry, apron on → evil cook who chases Chad. The longer important tasks are neglected, the closer he gets. After about three weeks he catches Chad (a cage, nothing violent) and it costs 100 C a day until one good day of tasks frees him. Parents choose the categories, single tasks (⚠️), the pace and the cost, and can pause it.
- **Four task categories**: Study (also Wukong and piano), Chores, Eating, Sleep & Sport. Existing tasks are sorted once by a parent device; prices do not change. The repeat discount now only covers Eating.
- AI import/export knows `critical`.
- Parent screens always use their own design, whichever theme the kid picked.
- Tools: `tools/themes.mjs` (build and check), `tools/theme-art/` (art generators).

## v57 (2026-12-24)
- **Chad is a gift in the chest**: the kid opens the chest, claims him for free, and the theme is applied at once. Kids who already use Chad keep him.
- **Health tasks pay less when repeated**, so meals cannot be farmed. The 2nd time in a day pays half, the 3rd and later a quarter. Each of the last 6 days a task was done takes off another 5% (up to 30%). Counted per task; rejected requests and parent awards do not count. The kid sees the reason, and parents keep seeing the full price.
- Today's Review shows the live price even when the Adaptive Engine is off.

## v56 (2026-12-24)
- "Clear 1 Zone" is replaced by one daily task per room: "I kept the TV Room free from my mess today" (100 C, once a day). The old task is disabled, not deleted.
- New zones: Dad's Room and Mum's Room.
- Existing families are upgraded once, by the first parent device that opens v56. Custom prices, tasks and zones are kept; rooms a parent removed do not get a task.
- Removing a zone disables its daily task.
- **AI task editing** (Tasks → AI edit): copy a guide plus the current tasks, paste the AI's reply back, preview and import. One mistake blocks the whole import; tasks not mentioned stay as they are; the last import can be undone.
- **Backup and restore** (Settings): save all family data to a file and restore it, also into an empty Firebase. The family code is not included.
- The task editor also edits the icon and notes; the Tasks tab links to the exchange rates.
- **Chad the Chicken theme**: original pixel art after the kid's own drawings. Chad grows through nine forms (LV.0, 3, 6, 10, 15, 20, 30, 40, 50), with his own farm, golden egg chest, sounds and phrases. Free for every kid; new kids start with it. The old themes and the current choice are unchanged. The art is generated by `tools/chad-art.py` and works offline.
- New app icon: Chad's head, on yellow for kids and on blue for parents.
- The form album has a solid background in the Kid Edition.
- Adaptive Engine fixes: suggestions stay within the chosen strength; new tasks keep their price for 7 days; unrelated saves no longer overwrite its settings; the reminder only shows when a price would change; the review dialog is no longer see-through.

## v55 (2026-12-24)
**Sync**
- Kids now receive task, point and cap changes. Family config has its own version (`configUpdatedAt`), so kid activity no longer hides newer settings.
- Exchange rates and zones are read from the family config in Firebase, not from a stale copy in the kid profile.
- Opening the app no longer pushes config on its own.
- Approvals from a device with a slow clock reach the kid.
- Parent edits to preset tasks (name, stars, category, zone) survive a restart.

**Points**
- Single submissions and surprise awards record the adaptive price. Changing a base price drops the old adjustment for that task.
- Redemptions show the right amount in the kid ledger, including old entries.

**Weekly progress and streaks**
- Weekly points, chests and weekly tasks reset on Monday 00:00 local time, calculated from history.
- A missed night breaks the bedtime streak. Check-ins before noon count for the previous night. Every new run of 5 nights earns the bonus.

**Notifications**
- ntfy messages with Chinese or emoji titles are sent; Check-in now notifies parents.

**Maintenance**
- Docs brought up to date; added `CLAUDE.md`, `docs/KNOWN_ISSUES.md`, `docs/firebase-rules.json`, `.gitignore`, `tools/release.mjs` and `tools/smoke.cjs`.

## v54 (2026-12-23)
- Check-in tab shows and submits adaptive points; adaptive config syncs live over Firebase SSE.

## v53 (2026-12-22)
- Added the Adaptive Engine (`caasi-adaptive.js`): parent-approved point adjustments based on the last 50 requests. Off by default; `basePoints` is never changed.

## v52 (2026-12-19)
- Tapping a redeem preset repeatedly adds up the amount (0.3s cooldown).

## v51 (2026-12-19)
- Redeem presets fill the amount field; redeeming needs a 1-second hold.
- Hotfix: `APP_VER` lagged behind the service worker version and caused an auto-reload loop.

## v50 (2026-12-16)
- Visual polish across both editions: typography, SVG icons, warmer neutrals, accessibility.

## v49 (2026-12-13)
- Approval history for parents, approved-task log for kids; claim and reject timestamps.

## v48 (2026-12-12)
- Fixed a Check-in tab crash; no polling re-render or auto-reload while the user is typing.
- Narrowed sync scopes for PIN, pairing link and Approve All.

## v47 (2026-12-12)
- Stopped the UI jumping during background polling.

## v46 (2026-12-12)
- Added `calibratedAt` so lowering a balance or level by calibration is not undone by a merge.

## v45 (2026-12-12)
- Separated family config sync from per-kid data; added `mergeKidBuckets()`.

## v44 (2026-12-11)
- Multiple kids with separate data, device binding, device heartbeat, and the Check-in tab.

## v43 (2026-12-10)
- Removed the obsolete PIN section from Parent Settings; fixed Advanced Settings nesting.

## v42 (2026-12-10)
- Parent dark/light/auto appearance; tasks grouped by zone, difficulty or category; zone manager.

## v41 (2026-12-10)
- Flat minimalist parent UI (`caasi-parent-oura.js`).

## v40 (2026-12-10)
- Parents redeem directly; the kid shop only shows equivalent value (`caasi-redeem.js`).
- Configurable exchange rates and 3 reward slots.

## v39 (2026-12-09)
- One approval queue for all parents; removed the Dad/Mum split.

## v38 (2026-12-05)
- Fixed a duplicate cap badge and cap pill wrapping.

## v37 (2026-12-05)
- All tasks and caps saved to Firebase; weekday 9:30 / weekend 10:30 bedtime; morning and night brush-teeth tasks.

## v36 (2026-12-05)
- Every-N-days caps; floor-tidy preset task.

## v35 (2026-12-05)
- Task claim caps (daily/weekly), managed by parents and enforced in the Kid Edition.

## v34 (2026-12-05)
- **iPad Portrait & iOS Translucent Status Bar Fix**: Added opaque top safe-area shield (`body::before`) and standalone safe-area top padding so the iOS/iPadOS status bar never overlaps content; added dedicated iPad portrait (`700–1023px`) 2-column quest grid and centered layout.
- **App Icon Version Badge (PWA + Firebase Refresh)**: Moved version badge (`v34`) to the bottom-right corner of the App Icon (visible on both sidebar and mobile/iPad portrait top bar); tapping force-syncs Firebase DB and refreshes PWA cache/SW.
- **Kid Default Landing Page**: Kid Edition now always opens directly onto the Quests (`📋`) tab.
- **Bilingual Ledger Localization**: Dynamically localizes ledger titles & notes (including parent approvals/rejections and preset task names) to match the active app language (`EN` / `中文`).
- **GitHub Docs & QR Codes**: Added scannable SVG QR codes (`docs/qr-kid.svg`, `docs/qr-parent.svg`) and visual architecture/economy diagrams (`docs/dual-edition-overview.svg`, `docs/ccoin-economy-flow.svg`) to `README.md`.

## v33 (2026-12-05)
- **Dual-Edition Split (Same Repo, Two PWAs)**:
  - **Parent Edition (`parent.html`, Blue Icon)**: Full version, boots directly to Parent Mode with zero-PIN 1-tap switching to/from Kid Mode.
  - **Kid Edition (`index.html`, Red Icon)**: Managed version locked to Kid Mode with all parent tools removed and only Firebase Cloud Sync accessible.
- **Auto Version Refresh**: Automatically checks `sw.js` on every app open and foreground resume to refresh to new versions seamlessly.

## v31 (2026-12-05)
- Replaced Home (`🏠`) tab icon with Quests (`📋`) icon.
- Restricted Pocket Money redemption to fixed `$1 / $2 / $5 / $10` buttons only (removed custom amount input).

## v30 (2026-12-05)
- Simplified to single-currency **C Coin** economy: removed 3-asset in-app swap and 2-merchant canvas plaza.
- Direct C Coin requests for Screen Time (`15m = 150`, `1h = 400`, `All Day = 2,500`) and Pocket Money (`100 = $1 AUD`) with instant deduction, kid cancel/refund, and parent approve/reject refund.
- Hardened Firebase multi-device sync (`updatedAt: 0` default, pull-before-push on connect, `cache: 'no-store'`).

## v29 (2026-12-04)
- Slim icon-only left rail (`lg:w-20`), icon-only mobile kid bottom nav, icon-first filter chips, concise quest cards with full instructions inside submit modal.
