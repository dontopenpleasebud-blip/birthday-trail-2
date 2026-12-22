# A Little Universe for Bhargavi

The complete static site is in dist. It includes a birthday story, 15 original GLB models, 10 fictional placeholder portraits, 6 skies and garden scenes, fallback renders, 6 original instrumental loops, and 10 original sound effects. Open the optional studio page to preview Mochi and Cocoa’s poses without going through the entire story, or to review the models and audio.

## Final edition · Phase 13

Begin with **READ ME FIRST.txt**. Open **dist/testing.html** to see coverage, limitations and a phone checklist. **START HERE.html** is the standalone sample. You can run the editable project without installing dependencies. The version hosted for the owner also has a direct download in the studio.

The build verifies and shares byte-identical model data with studio/compact.mjs. For a full rebuild use Node 22.12+ or 24, npm ci, npm run build, npm test and then python studio/package.py. Packaging also creates dist/birthday-offline.html, the same document as START HERE.html in the ZIP. The full project includes every asset in dist and any files you add there, even unused pictures. Use the editor’s export for the personal copy.

Run `blender -b -t 4 -P studio/frames.py -- --seated` to regenerate the seated poses. Use `--tasting` for sharing cake or `--sleep` for the final embrace. The writing desk is generated with `blender -b -t 3 -P studio/desk.py`.

## Goodnight, Bhargavi · Phase 12

In the photo universe, tap the heart seal between Mochi and Cocoa, the ruby or **Open my letter**. Tap the opening envelope to skip the unfolding. Read at your own pace. Choose **Back to the stars** at the bottom or close the open page to see the bears fall asleep and the last sentence appear. **Read again** reopens the letter. Reduced motion goes straight to each finished pose.

The default edition is written only. In the personalisation editor choose **Optional voice note** to add a recording up to 10 MB. The editor handles the filename. Use Preview to check that the receiving device can play the format, then export the personalised story. The page waits for the recording to load before showing playback controls. Play lowers the background music. Pausing or finishing the note returns to a soft reading level. Closing the letter stops the recording and fades the music. The editor saves changes locally on this device.

In studio.html choose **Goodnight** to preview the final pose or watch the bears settle. Regenerate the fallback animation with `blender -b -t 4 -P studio/frames.py -- --sleep` from the project root.

## Her photo universe · Phase 11

Choose up to ten pictures in the personalisation editor. Use **Pin to orbit** on up to five favourites, in any combination. The remaining orbit positions fill in album order. If there are fewer than five photos, each appears once. You can select the portrait and first camera print independently. In dist/content.js the favourites array uses photo numbers starting at 1.

At the end of the dive, five pictures circle a translucent ruby. Drag across the sky to turn the orbit. Hold to pause, or press **Pause** to keep the photos still. With reduced motion the orbit stays still until you drag. Tap a photo or **All photos** to open the full album, then use the thumbnails, swipe, or press the arrow keys to browse. You can still zoom in on a photo.

Use the arrows beneath the orbit to read five little notes. These are editable drafts about admiration and hopes for a first meeting. Make them your own in **Five notes under the stars** or the notes array in dist/content.js. The promise flower appears beside Mochi and Cocoa only if planted at the writing desk.

The shader and depth mask are in src/ruby.js. The photo geometry and star paths are in src/orbit.js and src/sky.js. Run `node studio/universe-tests.mjs` after installing dependencies to check favourite selection, depth and spacing. The seated sheets include both whispering and hugging. Regenerate them with `blender -b -t 3 -P studio/frames.py -- --seated`.

## Through the moonlit pool · Phase 10

Choose either ending at the writing desk. A wax-sealed envelope or a glowing heart casts its own moving reflection before touching the pool. The camera follows the ripples through the waterline. With sound enabled, the music becomes muffled underwater and brightens again as the distant heart approaches the photo orbit.

The bubbles use the portrait and, if you developed a different picture in the camera, the completed print. They reuse those images directly. An unfinished print, the rest of the album and any private wish stay out of the dive. There's no extra photo setup.

The water sequence lasts 5.82 seconds, after the desk animation. Use **Skip** or Escape at any time. With reduced motion enabled the story goes straight to the finale. Return to the desk to try the other path.

Run `node studio/dive-tests.mjs` to check the water reflection, bubble positions, heart alignment and audio changes. The shared camera timing lives in src/depth.js. The reflections, photo bubbles and heart in src/waterlight.js are drawn over either the live water or the offline film.

## A private wish and a promise garden · Phase 9

At the candlelit desk, tap the patch of earth to grow a pink flower. It follows you into the final scene and comes back to the desk when you return. You can also leave the soil untouched.

**Send to the stars** folds the sheet, closes the envelope and stamps the flap with wax. **I’ll keep it in my heart** turns the envelope into a glowing heart. Both paths continue into the pool. Return to try the other ending. You can choose either ending with an empty sheet.

The wish belongs to the visitor. The site leaves the words in the text field until either button is chosen or the page is left. Scrolling within the story keeps an unfinished wish available. The sparks react to edits without reading the text. No words go into the URL, audio, editor, browser storage, files or network requests. Keyboard and browser extensions can have their own settings.

The five golden stars are by the portrait, camera, balloons, cake and writing desk. Find them in any order to open a secret note. Tap a collected star to read it again. The flower and discoveries last until the page is reloaded. To personalise the reasons and the note, use the editor or edit gardenReason, photoReason, balloonReason, cakeReason, wishReason and fiveMessage in dist/content.js.

Run `node studio/wish-tests.mjs` after installing the project dependencies to check the desk, seated poses and stationery. With Blender 4.3, run `blender -b -P studio/desk.py` to regenerate the desk and `blender -b -t 3 -P studio/frames.py -- --seated` to render the seated fallback poses. The latter also uses ImageMagick.

## Blow, cut and share · Phase 8

Choose **Blow with mic** to start listening. The meter takes a moment to adjust to room noise. Blow gently and steadily until the flames go out. The browser measures volume locally, without making a recording or uploading sound. Stop listening with the same button. Leaving the scene or hiding the tab also releases the mic. For mic access use HTTPS or localhost.

Swipe sideways across the flames in either direction, tap directly on a flame, or use **Blow out candles**. These work even when microphone access is denied. Slide down through the sponge to cut. You can move the blade sideways a little, ease off or start over. A quick downward swipe works too. Keyboard users can tab to **Cut with keyboard** and press Enter.

Watch Mochi and Cocoa after the slice arrives. They take turns tasting the cake. Mochi spots a little icing on Cocoa’s nose and reaches across to clean it. The two dabs of cream follow their owners until they are wiped away. **Continue** is available during the scene. If you scroll away early, return to resume. **Replay the cake** clears the plate, icing and candle state. Reduced motion shows the finished slice immediately after cutting.

For the controls see `src/main.js`, `src/audio.js` and `src/breath.js`. The knife, slice transfer and bear poses are in `src/carving.js`, `src/serving.js` and `src/sharing.js`. Run `node studio/sharing-tests.mjs` to check the microphone simulation, handoff and paw contact. To regenerate the two lightweight animation sheets run `blender -b -t 3 -P studio/frames.py -- --tasting` with Blender 4.3 and ImageMagick installed.

## The birthday cake · Phase 7

After the balloons, choose **On to the cake** or **Skip to the cake**. Watch the three sponges settle onto the gold-rimmed plate, the cream spread and the berries bounce. The syrup coats the edge first, then runs down the icing. Each of the four golden wishes lights one wick. The score dips during the ignition and returns when all four candles are lit. The sound switch still controls the whole scene.

Scroll away while the cake is building and return to resume it. With reduced motion enabled the lit cake appears immediately. On devices without WebGL, separately rendered layers and berries follow the same cues, with simpler shadows and candlelight. The existing **Replay the cake** control appears after the slice is served.

The cake timing lives in `src/patisserie.js`. The live model and lights are in `src/cake.js`, the sparks and lightweight artwork are in `src/oven.js`, and the score controls are in `src/audio.js`. Run `node studio/cake-tests.mjs` to check this scene.

## The four magical balloons · Phase 6

Tap a balloon or focus it and press Enter or Space. A sideways swipe nudges it into its neighbours. Pop them in any order to reveal LOVE. Tap a letter to reread its wish. The main cake button appears after all four wishes. **Skip to the cake** is available beforehand. **Fly them again** starts a new round without clearing the stars you found.

Mochi catches a rose petal, Cocoa follows a lavender butterfly, both reach for gold stars and the mint balloon makes both blush. The studio’s **Four wishes** preview cycles through the gestures. Reduced motion reveals the letters immediately without the flight or burst animation.

Look for the tiny star beside the letters. Its message is editable under **Hidden golden star among the balloons** or in balloonReason in dist/content.js.

## The vintage photo booth · Phase 5

Watch Cocoa lift his little camera while Mochi fixes her bow. Tap the big camera once. An early tap queues the shot until the bears are ready. They share a miniature copy as the print develops. The scene pauses when you scroll away. Reduced motion skips the flash and prints instantly. The studio’s **Photo shoot** preview plays the bear routine with a heart in place of any personal picture.

The editor has a short print caption and an optional date or occasion under **Her pictures**. Individual photos can override both. The sample occasion reads “Birthday edition”. Clear the date to omit it. Short captions look best. With manual edits, set printCaption and printDate in dist/content.js or add two optional fields to a photo, for example \`["02.webp", "Gallery caption", "May 7", "My favourite smile"]\`. These fields travel with the photo when you reorder the album.

## The flower garden · Phase 4

After unlocking, watch Bhargavi’s name appear stroke by stroke. Let the scene play for ten seconds to see Cocoa present Mochi with flowers. You can replay the handoff in the studio under **Garden bouquet**.

Move over the portrait to shift the light and brush petals aside. Tap either butterfly to send it flying, tap a flower to bloom it again or select the portrait to zoom. Reduced motion shows the finished scene and bouquet. Only the portrait is available in the viewer at this point.

Look for a tiny golden star on the upper left of the frame. Its message is editable in **Personalise the story** or in the gardenReason field of dist/content.js. Finding it again during this visit reopens the same message.

## The birthday lock · Phase 3

The opening lasts just over four seconds. Choose **Skip intro** or press Escape for immediate access to the birth year field. Cocoa carries the key while Mochi takes a peek. Touch or move a pointer over the sky to change the reflections. Entering the year starts the music and plays a short melody. Erasing digits plays quieter descending notes. Use the sound control to mute both. Select any filled box to replace a digit.

After a valid year, Cocoa turns the key and the two halves of the heart open onto a garden. Choose **Skip flight** or press Escape to go straight to the portrait. Reduced motion bypasses both sequences. The rig and input timing are in src/lock.js. The lock GLB contains the key, shackle and two moving panels. The rendered fallback uses two clipped sides and a separate key image.

## Mochi and Cocoa · Phase 2

Move your finger or mouse near the bears. With 3D enabled their eyes lead their heads, and each one blinks and twitches independently. Tap the flowers, butterfly or either bear for different reactions. Pause for about 11 seconds on the portrait to see them sit, yawn and stretch. On the later scroll transitions they walk paw in paw. Look for Mochi steadying Cocoa on the first visit to the wish. In the finale, let them hug, wait for Cocoa to fix her bow, and stay a little longer to see them rest their heads together.

**A hidden note** opens when you tap each bear three times in the whisper or hug scene. Either order works. Leave less than eight seconds between taps. Tab to each bear and use Enter or Space for the keyboard version. Close with the × or Escape. Edit the message in **Personalise → Your letter → Hidden note from the bears**, or change `bearNote` in dist/content.js. This text is part of the gift. It never reads the visitor’s wish.

The bears remember their cues for this visit only. Reload or use **Start again** to reset their memories. The camera and cake routines still take priority while you interact. Reduced motion skips the stumble and idle performances but keeps the note accessible. With WebGL disabled, pre-rendered poses stand in for the live rigs, so gaze and ear details are simplified.

To review all 20 animations, start the local site as described below and open **/studio.html**. Use **Pause**, **Play** or **Replay**. The preview pauses offscreen. The studio and editing tools are for you and are left out of the personalized gift.

## Play offline

Extract the ZIP. Open **START HERE.html** in a recent desktop browser. This standalone copy has everything embedded, including the GLB animations, music, fonts and photographs. There is no installation. Use any four-digit year from 1900 through the current year to try the sample. The demo photos are fictional.

Try 1800 to see the bears pout, then enter a valid year to watch their jump and dive. Tap either flower or the butterfly on the portrait to see the petals open again. Pause halfway between chapters to see a flower open and the bears settle alongside it. Scrolling back draws the petals together. Tap each bear for a line about the current moment. The whisper never repeats any private text.

Tap the sound switch to mute or unmute. On supported devices, choose the vibration icon to enable short touch feedback for this visit. Vibration starts off and stays off with reduced motion. Scroll between chapters or use the navigation dots. After the portrait, tap the camera and wait for the print to develop. Tap the print to enlarge it, pinch or use + and − to zoom and drag to look around. Tap the percentage to reset. The portrait and first print each open on their own. The full album and **Print another** unlock at the finale. The print pauses when you leave the booth and continues when you return. Pop the four balloons, then tap a letter to reread its wish. After the fourth, tap **Fly them again** for another round. Try the microphone for the candles, or tap a flame, swipe across the flames or choose **Blow out candles**. Scrolling past the cake will not blow out the candles. Swipe down the icing along the dotted line to cut it. A short or interrupted swipe resets the knife. Keyboard users can focus **Cut with keyboard** and press Enter. Look for a slice on each bear’s plate, then tap **Continue**.

When Mochi whispers into Cocoa’s ear, write a wish or leave the field blank. Tap **Send to the stars** to watch them finish whispering, then follow the envelope into the moonlit pool. Their hug is waiting on the other side. The dive takes about six seconds. **Skip** or Escape jumps straight to the photo universe. Scrolling from the envelope into the finale also plays the dive on the first visit. To replay, return to the envelope and tap either wish button. With reduced motion enabled, the story goes directly to the finale.

In the last scene the portraits fan out from the front along a gold thread. Drag the orbit, open a photo or tap the heart to read the letter. The orbit slows on hover and coasts after a swipe.

## Run the editable website

From the extracted folder with Node.js installed, run `npm start`. The compiled story and the local server work without installing any packages. As an alternative, with Python 3 installed run `python -m http.server 3000 --bind 127.0.0.1 --directory dist`. On macOS or Linux the command may be `python3`. Open http://127.0.0.1:3000/ for the story, http://127.0.0.1:3000/personalise.html for the editor, or http://127.0.0.1:3000/studio.html to explore the models and score. Stop the server with Ctrl+C.

The editable site loads JavaScript modules through localhost or HTTPS. Opening dist/index.html directly from your file manager can block these requests. START HERE.html is a snapshot. Changes to dist do not update it automatically.

## Make it personal on a phone

Open /personalise.html on the hosted site. Choose photos and set her birth year, captions, message, wishes, letter and optional recording. The first photo is used for the birthday portrait. Choosing one real photo removes all sample photos from the personalized result.

**Save & preview** writes a draft to this browser’s local storage (IndexedDB). Only the draft preview URL on this same device and browser uses the saved data. Clearing site data also removes the draft. Nothing is uploaded or changed on the hosted website.

**Create offline story** packages the current photos, voice and words in one playable HTML file. Click the download link and open your saved copy in a desktop browser. This file contains personal material, so keep it private.

Choose **Print first** under your favourite picture to select the first print. The first item stays the main portrait. By default the camera uses the second picture, or the first in a one-photo album. For manual edits, set `printPhoto` in `dist/content.js` to the photo number starting from 1. No camera access is requested.

**Create website ZIP** makes a static site with the current choices on your device. Tap **Download your ZIP** to save it. Use the contents of this ZIP on a private HTTPS host when you're ready to share. Avoid sending the original preview link or a draft link as the finished gift. The downloaded file contains the photos and recording, so keep it private. The browser editor and studio are omitted from this ZIP.

## Make it personal in code

1. Edit dist/content.js. Change birthYear from null to her four digits in quotes. Null enables the preview mode and accepts years from 1900 through the current year. The year is a surprise interaction and provides no access control.
2. Put her photos in dist/photos. Replace the file names and captions in the photos list. JPG, PNG and WebP are supported. The first entry is the main portrait. A smaller gallery works too. For best results choose a vertical 4 by 5 portrait with room above the face. Delete all unused sample images from the copy you plan to share.
3. Change portraitMessage, wishes, letter and signature in the same file. Keep four wishes starting with L, O, V and E for the hidden message.
4. Optionally add your own recording to dist/audio and set voiceNote to "audio/from-me.mp3". Leave it empty to show only the letter.
5. Use private hosting when adding personal photos. For a manual deployment, keep your full project archive and the studio separate from the guest site. Files in a web directory remain accessible to the audience of that site.

No rebuild is needed for these edits. The wish field only clears locally. Microphone input is processed in memory, never recorded or uploaded, and released after the interaction, a timeout, or navigation away. Touch works without a mic. Sound starts on year input unless turned off. The site has a reduced-motion mode and uses lightweight renders of the same models if WebGL 2 isn't available.

## Source and art

Run `npm ci` with Node 22 or newer, then `npm run build` to rebuild dist/story.js, dist/rehearsal.js and dist/gift-zip.js from src. Content, HTML and CSS are kept directly in dist. The custom Three.js renderer uses one transparent canvas, a camera aligned with the layout, and GLB objects with named pivots. Shaders and lights are handled by Three.js. The microinteractions use native browser animation.

- `npm test` checks movement in both directions across five viewport sizes, paused transitions, speech bubble placement and photo depth. It also checks all GLBs and animation poses, synthetic microphone signals and track cleanup, and content paths.
- `node studio/gifts.mjs` creates the winged lock, heart, star, envelope, posy and butterfly. It also runs studio/balloons.mjs to generate the four balloon models. Each GLB contains Rise, Float and Pop animation clips. Run Rise once with Float looping, then trigger Pop on contact. The bear rig and movement are in src/acting.js. Per-visit memories, individual expressions and idle reactions live in src/personality.js. The cake and plates use src/world.js and src/serving.js. The portrait flowers use projected, curved petal layers in src/garden.js. The photos use src/orbit.js to share depth with the crystal heart.
- `blender -b -P studio/camera.py` creates the instant camera and its moving controls. Cocoa uses a miniature instance of this model.
- `blender -b -P studio/bears.py` creates both bears in Blender 4.3.
- `blender -b -t 4 -P studio/frames.py` uses Node, Three.js, Blender and ImageMagick 7 to render the 324 frames per bear for browsers without WebGL 2.
- `blender -b -P studio/cake.py` creates the procedural cake. Knife, candles, layer groups, eight linked strawberries, removable slice, cream compression and two glaze morphs are part of that file.
- `blender -b -P studio/stills.py -- camera lock lock-open lock-key star heart mochi cocoa butterfly posy balloon lilac honey mint envelope cake cake-slice cake-plate cake-base cake-middle cake-top cake-filling1 cake-filling2 cake-fruit cake-orchard cake-syrup cake-wicks cake-knife cake-bare cake-open cake-gift cake-bite` generates fallback art.
- After a rebuild, `node studio/portable.mjs > birthday.html` creates an updated offline file in a shell with binary-safe redirection. `python studio/package.py` rebuilds the complete project ZIP, including a fresh offline copy. Only bundle a copy you are happy to keep private. The full ZIP includes the source, editor, studio and every asset under dist.
- The starlit pool uses src/tide.glsl and the camera, spray and stars in src/pool.js. Run `python studio/tide.py` to re-render dist/tide.mp4 for devices without WebGL 2. The renderer requires ModernGL, EGL, Pillow, NumPy and FFmpeg with libx264. The video is silent. The site plays the shared dive.mp3 cue when sound is on.
- `python studio/score.py` requires NumPy, SciPy and FFmpeg with libmp3lame to regenerate the original score and effects.

The supplied images are AI-generated artwork. The woman pictured is fictional and does not represent an authenticated likeness of Bhargavi. Font, fflate and Three.js license files are included under dist.

