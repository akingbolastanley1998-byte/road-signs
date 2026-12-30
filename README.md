# UK theory test practice

Lessons and quizzes for the UK car theory test, including road signs, that installs on a phone and works offline.

- `signs.js` holds the signs, their meanings and pictures.
- `steps.js` holds the nine lessons and the "My missed questions" section, with their memory words and questions.
- `clips.js` holds the animated hazard perception clips. It is built from `src/`: run `npm i three esbuild`, then `npx esbuild src/clips-src.js --bundle --minify --format=esm --outfile=clips.js`. It includes [three.js](https://threejs.org) (MIT).
- `sw.js` saves the app for offline use. Change the `CACHE` name whenever any file changes, or phones keep the old version.

Sign pictures come from Wikimedia Commons through [@road-signs/uk](https://www.npmjs.com/package/@road-signs/uk) (MIT). The Overpass font has its own licence in `overpass-LICENSE.txt`. This is a study aid, not an official source.
