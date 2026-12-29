# The V Experience — Birthday Fan Website

A responsive, two-colour (dark burgundy + cream) birthday surprise website for BTS V. Built with plain HTML, CSS and JavaScript; no framework or backend required.

## Included
- Surprise welcome screen and celebration hub
- 15-question V / BTS quiz with trickier questions about publicly shared favourites, interests and preferences
- 10-photo gallery
- Six video slots with sound
- Background music toggle; music pauses while a video plays
- 3×3 photo puzzle that unlocks the birthday wish
- Mobile responsive layout

## Add your media
Put your own media files in these folders, keeping the filenames below (or edit the arrays at the top of `script.js`).

**Background music**
- `assets/audio/background-song.mp3`

**Gallery**
- `assets/gallery/v-photo-1.jpg` through `assets/gallery/v-photo-10.jpg`

**Videos**
- `assets/videos/v-video-1.mp4` through `assets/videos/v-video-6.mp4`

**Puzzle image**
- `assets/puzzle/v-puzzle.jpg` — use a square image for best results. The puzzle slices it into 9 tiles.

## Important audio note
Modern browsers generally block autoplay audio until the visitor interacts with the page. This site starts the background song when the visitor presses **Open your surprise**. This is the reliable browser-friendly approach. The music toggle can also be used at any time.

## Run locally
Open `index.html` in a browser. For a local server, in the project folder run:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a new public GitHub repository, for example `v-birthday-surprise`.
2. Upload the contents of this folder (index.html, style.css, script.js and assets folder) to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose `main` and `/ (root)`, then Save.
6. Wait for the Pages URL to appear. It will look like `https://YOUR-USERNAME.github.io/v-birthday-surprise/`.
7. Open the link on a phone to test all media before sharing it.

## QR code
Once the GitHub Pages URL is live, paste that exact URL into a QR-code generator. Test the QR with a phone camera before gifting.

## Personalise the birthday wish
Edit the text in the `wish-message` paragraph in `index.html`. You can also change captions, quiz questions, video titles and media filenames in `script.js`. The quiz uses publicly shared interview answers; preferences can change over time, so some questions mention the interview year.

## Copyright / fan-project note
This is an unofficial fan-made project and is not affiliated with BTS, BIGHIT MUSIC or HYBE. Use photos, audio and video that you have permission to use. Do not redistribute copyrighted material without permission.
