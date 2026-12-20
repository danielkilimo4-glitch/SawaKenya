# Sawa

A lightweight community and discovery website for Kenya, built with plain HTML, CSS, and JavaScript.

## Features

- Search and filter local picks by category and city.
- Save places and mark event ideas as interesting; preferences persist in the browser.
- Read practical local guides, share the site, and see the current time in Kenya.
- Responsive mobile navigation and a city selector for Nairobi, Mombasa, Kisumu, Nakuru, and Eldoret.

The directory and community calendar are static previews. Confirm current details with local organisers before travelling.

## Run locally

Open `index.html` in a browser, or start a local server from this directory:

```sh
python3 -m http.server 4173
```

Then visit <http://localhost:4173>.

## Deploy

The GitHub Actions workflow in `.github/workflows/pages.yml` publishes the site to GitHub Pages whenever changes are pushed to `main`.
