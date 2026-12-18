# Submit a coded home

Thanks for sharing. Axx Homes is a static gallery, so every submission becomes a
small folder and one manifest entry.

## The easy route

1. Add your home as `homes/<slug>/index.html`.
2. Add a preview screenshot as `homes/<slug>/preview.png` (390 × 844 works well).
3. Add an entry to `homes.json`.
4. Open a pull request with a short description and any credits.

If you are not comfortable with pull requests, use the
[submission form](https://github.com/vvproxyfan/axxlauncher-homes/issues/new?template=submit-home.yml)
and paste the HTML there.

## 3D models

Upload GLB/GLTF files to the public
[axxlauncher-assets](https://github.com/vvproxyfan/axxlauncher-assets) repository.
Reference the uploaded file through its jsDelivr URL in your home. Models from
that repository are the only remote assets allowed.

## What makes a good entry

- A single HTML file with inline CSS and JavaScript.
- Works with the [Axx coded home API](https://vvproxyfan.github.io/axxlauncher-widget-api/).
- Uses `Axx.watch`, `Axx.apps`, `Axx.launch`, `Axx.openApps`, `Axx.openSettings`,
  and `Axx.lock` where useful.
- Keeps a visible or discoverable way back to apps and settings.
- Includes a transparent background by default so the user's wallpaper shows.
- Looks good on a phone first. Desktop is a bonus.
- You made it, or you have permission to share it.

## What is not allowed

- Network requests, remote fonts, remote images, analytics, or trackers. The
  only exception is 3D models hosted in `axxlauncher-assets`.
- Obfuscated code, crypto miners, or anything that runs outside the home screen.
- Hateful, harmful, or NSFW content.
- Copies of someone else's work without credit and permission.
- Homes that trap the user with no way to reach apps or settings.

## Manifest entry

Add an object to the `homes` array in `homes.json`:

```json
{
  "slug": "your-home",
  "title": "Your Home",
  "author": "Your name",
  "description": "One or two sentences about the idea.",
  "tags": ["Minimal", "Type"],
  "preview": "homes/your-home/preview.png",
  "download": "homes/your-home/index.html",
  "accent": "#b9ff7a",
  "featured": false
}
```

Use a short, unique, lowercase slug. Only one home should have `"featured": true`;
maintainers may change the featured entry.

## Local check

```sh
python3 -m http.server 8080
```

Open `http://localhost:8080/`, check the card, open the detail dialog, and
download the file. Then install the downloaded file in AxxLauncher before
opening the pull request.
