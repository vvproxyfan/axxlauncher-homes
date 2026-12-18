# Axx Homes

A public gallery of coded home screens for AxxLauncher.

- Live site: https://vvproxyfan.github.io/axxlauncher-homes/
- Launcher: https://vvproxyfan.github.io/axxlauncher-site/
- Coded Home API: https://vvproxyfan.github.io/axxlauncher-widget-api/
- App source: https://github.com/vvproxyfan/axxlauncher

## What is this?

Each home is a single `index.html` file made with HTML, CSS, JavaScript, and the
local `Axx` API. Anyone can download a home, open it in AxxLauncher settings,
paste it into the coded home editor, and make it their own.

## Submit a home

Open the [submission form](https://github.com/vvproxyfan/axxlauncher-homes/issues/new?template=submit-home.yml)
or read [CONTRIBUTING.md](CONTRIBUTING.md) for the pull-request path.

Need to share a 3D model? Upload it to
[axxlauncher-assets](https://github.com/vvproxyfan/axxlauncher-assets).

## Structure

```text
homes.json                  gallery manifest
homes/<slug>/index.html     the downloadable home
homes/<slug>/preview.png    gallery preview (390x844 recommended)
```

## Local preview

```sh
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.
