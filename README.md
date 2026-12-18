# A Little Universe for Bhargavi

The complete static site is in dist. It includes a birthday story, 8 original GLB models, 10 fictional placeholder portraits, 3 skies, fallback renders, 6 original instrumental loops, and 8 original sound effects. The optional studio page is for reviewing assets.

## Set it up

Run `python -m http.server 3000 --directory dist` from this folder. Open http://localhost:3000 in your browser. A local HTTP server or HTTPS host is necessary for JavaScript modules and GLBs. Microphone access is available on localhost and on HTTPS with permission.

## Make it personal

1. Edit dist/content.js. Change birthYear from null to her four digits in quotes. Null enables the preview mode and accepts years from 1900 through the current year. The year is a surprise interaction and provides no access control.
2. Put her photos in dist/photos. Replace the file names and captions in the photos list. JPG, PNG and WebP are supported. The first entry is the main portrait. A smaller gallery works too. For best results choose a vertical 4 by 5 portrait with room above the face. Delete all unused sample images from the copy you plan to share.
3. Change portraitMessage, wishes, letter and signature in the same file. Keep four wishes starting with L, O, V and E for the hidden message.
4. Optionally add your own recording to dist/audio and set voiceNote to "audio/from-me.mp3". Leave it empty to show only the letter.
5. Use private hosting when adding personal photos. The hosted review page and download archive are omitted from this portable copy. Files in a web directory remain accessible to the audience of that site.

No rebuild is needed for these edits. The wish field only clears locally. Microphone input is processed in memory, never recorded or uploaded, and released after the interaction, a timeout, or navigation away. Touch works without a mic. Sound starts on unlock unless turned off. The site has a reduced-motion mode and uses lightweight renders of the same models if WebGL 2 isn't available.

## Source and art

Run `npm ci` with Node 22 or newer, then `npm run build` to rebuild dist/story.js from src. Content, HTML and CSS are kept directly in dist. The custom Three.js renderer uses one transparent canvas, a camera aligned with the layout, and GLB objects with named pivots. Shaders and lights are handled by Three.js. The microinteractions use native browser animation.

- `node studio/check.mjs` checks all GLBs and animation poses, synthetic microphone signals and track cleanup, and content paths.
- `node studio/gifts.mjs` creates the lock, heart, balloon, star and envelope.
- `blender -b -P studio/bears.py` creates both bears in Blender 4.3.
- `blender -b -P studio/cake.py` creates the procedural cake. Knife, candles, layer groups, removable slice and cream morphs are part of that file.
- `blender -b -P studio/stills.py -- lock lock-open star heart mochi cocoa balloon envelope cake cake-slice` generates fallback art.
- `python studio/score.py` requires NumPy, SciPy and FFmpeg with libmp3lame to regenerate the original score and effects.

The supplied images are AI-generated artwork. The woman pictured is fictional and does not represent an authenticated likeness of Bhargavi. Font and Three.js license files are included under dist.

