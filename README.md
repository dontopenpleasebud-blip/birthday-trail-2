# A Little Universe · Three.js and Vite

This is the editable birthday project, including all 15 GLB models, 16 audio files, 10 fictional sample portraits, local fonts, rendered animation sheets, video, scripts and tests. The camera prints an existing photo. The microphone measures breath intensity locally.

## Ruby v4

The opening sky and garden adapt to portrait and landscape screens. The orbit fits up to ten photos and expands the selected photo into the gallery. Closing it returns to the same frame. With reduced motion enabled, the gallery opens immediately. On a deployed site, append `/?version=1` to the domain. The active JavaScript displays **Ruby v4** in the upper-left corner. Open the normal URL to return to the birthday branding.

## Run it

1. Extract the ZIP. Open a terminal in the folder that contains package.json.
2. Install Node.js 22.12 or later. Node 24 is recommended.
3. Run the following commands.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5173/ and try 2001. The default lock accepts any year from 1900 through the current year. Use Ctrl+C to stop the server. If the port is busy, run `npm run dev -- --port 5174`.

The dev command builds the Vite story and serves it using Vite preview. This keeps the editor and offline export on the same compiled files. It watches birthday.js, site/ and src/. Wait for the ready message after saving and refresh your browser. If you change dependencies, restart the command. The first build takes a few seconds.

## Personalize by hand

Open **birthday.js** at the project root. Keep the quotes and commas. Use a text editor such as VS Code.

- Change `const name = "Bhargavi"` and `const sender = ""`. A blank sender keeps the original signature. The sign-off is controlled by `signature` at the end of the file.
- Replace `birthYear: null` with the four digits in quotes, for example `birthYear: "2001"`.
- Put your photos in **site/photos/**. Set the exact filenames in the `photos` list in birthday.js. Use JPG, JPEG, PNG, WebP or AVIF. Use short filenames such as portrait.jpg, smile.jpg and garden.webp. Match capitalization. Simply renaming a JPG to WebP does not convert it.
- Keep between one and ten entries. The first is the portrait. The optional third and fourth values override the camera date and caption for that picture. Here is an example to replace the whole photos property, after adding these files.

```js
photos: [
  ["portrait.jpg", "My favourite smile."],
  ["smile.jpg", "You light up my day.", "Birthday edition", "For you"],
  ["garden.webp", "A little wish for you."]
],
```

Set `printPhoto: 2` for the second image and `favourites: [1, 2, 3]` for a three-photo orbit. With more pictures, pick up to five favourites. They get the first spots. The orbit fits up to ten photos when space allows, and the gallery always includes every picture. Only listed photo files are copied to the build. Remove unused samples from your private source folder if you wish.

Adjust portraitMessage, the hidden reasons, the five notes, the four wishes beginning with L O V E, the letter paragraphs and the signature. Bhargavi has a custom hand-traced name animation. Other names use a timed reveal in the bundled script font. Try a shorter display name if a long one wraps.

An optional recording goes in **site/audio/**. Use a new filename such as from-me.mp3, keep the original soundtrack, and set `voiceNote: "audio/from-me.mp3"`. Leave it empty to omit the voice player entirely. MP3 is recommended. M4A, OGG, WAV and WebM also depend on browser support.

## Other ways to use it

- Open http://127.0.0.1:5173/personalise.html for local draft editing and guest exports. Names come from birthday.js. Browser drafts and exports never rewrite your source files. To change the version built on Vercel, edit birthday.js and the source photos.
- Open http://127.0.0.1:5173/studio.html to view the models, hear the original audio or rehearse bear animations.
- Run `npm run offline` to build a single **Birthday-offline.html** in this folder. Open it in a desktop browser. Rebuild it after changing the settings. It contains your private media.
- Run `npm test` to rebuild and check the models, motion, interactions, audio logic and export paths. Stop the dev server first so only one build writes dist/ at a time.

## Vercel

Use the folder containing package.json and vercel.json as the project root. Select **Vite**, Node 24, install command `npm ci`, build command `npm run build` and output directory `dist`. No environment variables are needed. For a local production check run `npm run build` then `npm run preview`. Use a private repository if it contains personal photos or recordings. Anyone with access to a deployed site can retrieve its media. The birthday lock is a surprise, not access control.

## Source map

- birthday.js holds the editable content.
- site/ contains HTML, CSS, media, fonts, the editor and its local draft logic.
- src/ holds Three.js scenes, interactions, animation, audio and export code.
- vite.config.js bundles the guest story, prepares the editor and studio, and validates selected media.
- studio/ includes tests, the dev runner, offline generator and original asset-generation scripts. Running the site requires no Blender or Python installation.
- dist/ is generated on each build. Manual changes there will be overwritten.

To regenerate original assets, work in a separate copy. npm run models creates the procedural props. The Blender scripts for bears, camera, cake and desk target Blender 4.3. The frame renderer also uses ImageMagick. The original audio script uses NumPy, SciPy and FFmpeg. The water fallback uses ModernGL, Pillow, NumPy and FFmpeg. See the individual scripts for options. Font and library licenses are in site/.
