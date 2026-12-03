# Loop & Learn

A plain HTML/CSS/Bootstrap 5/JavaScript tutorial and installable PWA for beginner crochet.

## Test locally

Run a local server because service workers do not work with `file://`:

```powershell
python -m http.server 8000
```

If `python` is unavailable on Windows, use:

```powershell
npx http-server -p 8000
```

Visit `http://localhost:8000/`.

## Generate icons

```powershell
node tools/generate-icons.js
```

This creates the 192 px, 512 px, and maskable 512 px PNG icons.

## Verify PWA behavior in Chrome

1. Open DevTools and choose **Application**.
2. Check **Manifest**: confirm the name, icons, start URL, scope, theme color, and standalone display.
3. Check **Service Workers**: confirm `sw.js` is registered and activated.
4. Check **Cache Storage**: confirm the app shell and illustrations are listed.
5. Select **Network → Offline** or **Application → Service Workers → Offline**.
6. Reload and open another main page; it should work from cache and unknown navigation should show `offline.html`.
7. Open the install menu or use Lighthouse's PWA checks. The install button may appear only after Chrome detects installability and you use HTTPS or localhost.

## Publish to GitHub Pages

1. Create a GitHub repository and push this folder.
2. Open the repository on GitHub.
3. Choose **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose `main` and `/ (root)`, then save.
6. Wait for Pages deployment.
7. Open `https://<user>.github.io/<repo>/`.
8. Clear old service workers/storage if testing a previously deployed version.

## Media still to supply

- `assets/video/crochet-basics-placeholder.mp4` — original crochet demonstration
- `assets/audio/crochet-narration-placeholder.mp3` — original narration
- Optional real photos: replace illustrations only if the assignment needs photographs
- Record accurate captions in `assets/video/crochet-basics.vtt`
