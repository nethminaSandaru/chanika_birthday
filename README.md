# A Little Something for Chanika ✨

A static birthday-surprise website made with plain HTML, CSS and JavaScript. It is designed to publish easily with GitHub Pages—no npm install, build step, or server required.

## Included
- Birthday-date entry gate (configured for **28 December 2002**)
- Five-to-zero countdown and supplied background song
- Animated candle cake, sunrise over mountains, falling hearts and cake decorations
- Six bear buttons with six individual English birthday notes
- Progress indicator and a six-page memory book using the same six photos
- Responsive layout for phones and desktops

## Run locally
Open `index.html` in a browser. For the best local experience, use VS Code's **Live Server** extension and open the folder with Live Server.

## Publish with GitHub Pages
1. Create a new GitHub repository (for example, `chanika-birthday-surprise`).
2. Upload the contents of this folder: `index.html`, `style.css`, `script.js`, `assets/`, and this README.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish. The URL will be shown in the Pages settings.

## Personalise before publishing
- The date check is in `script.js`: search for `2002-12-28`.
- The six wishes are in the `notes` array near the top of `script.js`.
- The six photos are `assets/image1.jpeg` through `assets/image6.jpeg`.
- The supplied audio is `assets/love-me-like-you-do.mp3`.

## Important notes
- The birthday check is a playful client-side gate, **not real security**. Anyone who inspects the page source can see the date.
- Browsers often block autoplay with sound. The site attempts to start the song after the visitor submits the correct date; if the browser blocks it, the on-screen music button lets her start it manually.
- Only publish photos and music that you have permission to share. A public GitHub Pages website makes the included assets accessible to anyone with the URL, and the site can be indexed or shared.
- The six notes are affectionate but intentionally respectful: they express interest without assuming how Chanika feels or putting pressure on her to respond.
