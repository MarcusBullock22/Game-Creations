# All Along the Jordans — The Black Throne

## Play
 
Guy buys the last pair of red Jordans at Foot Locker. The Dark Lord grabs the box and runs. Original story follows Team 7’s 2013 storyboard. Clear Plue, Fish and Moleman, walk to the cave, beat Gorlak, Harpies Nest and Dragon Knights, then cross the bridge. Long route adds Ember Pass. Use keyboard arrows or on-screen controls to reach each gold marker. The hero reaches level 5 before the throne.


Tap buttons or press 1–4 in order. Strike for one focus, guard to counter and earn two, burst at three. Guard cannot be used twice in a row. Potions cost a turn but avoid damage. Rest after each group of three. Retry restores supplies for the current fight.

## Source files
 
- flashFrames.js contains color grids sampled from the original FLA vector edges, including guy_fight_stand, dark_lord_fight_w_sword, dark_lord_run_away, guy_side_stand, guy_angry and guy_onknees_noooooo. The runtime needs no Flash player.
- store.js draws the new store interior and runs the purchase and snatch sequence.
- cinema.js handles the opening and transitions. blast.js runs the 5.7-second World Breaker attack, lens shield and audio. Both scenes are skippable. The game honors reduced motion and uses the Sound toggle for the rising tones.
 
- journey.js handles movement, cave and bridge transitions, and mob art.
 
- story.js contains the prologue, challenge, half-health reveal and ending. Edit the scenes array entries to change dialogue. The shades activate on the third reveal line.
- knight.js draws the armored Dark Lord, red sneakers and their floating display.
- sword.js defines the greatsword and its shared launch point. guy.js draws Guy and his sunglasses in combat and close-ups.

- combat.js defines encounters, health, action rules and progression.
- art.js draws the scenery, NPCs and effects, loading the fish and impact PNGs from the supplied Flash assets.
- game.js drives the buttons, fight sequence, audio and animation loop.
- index.html and game.css define the responsive layout.


## Castle and ending

Both routes use Strike, Guard, Burst and Potion against the Dark Lord. Guard heavy attacks and spend three focus to Burst. The Shades boost Strike and Burst at half health. Original Story plays the Flash dialogue and blast once after victory. The long route uses World Breaker during combat and ends with Guy getting his Jordans back.

- combat.js resolves every turn. game.js builds the shared action menu, health bars and focus meter.
- castle.js draws the moonlit hall. hall.js controls the throne, staging, camera and combat staging.
- magic.js draws the spell, shield and action effects. finale.js handles the original dialogue, camera shots and ending.
- team7.js contains the exported Flash timeline and drawing data. projector.js renders symbols and animation frames.
