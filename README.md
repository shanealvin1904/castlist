# Castlist

Your year in film, wrapped: an animated story, achievements, and a movie character nobody else has. Website, installable app and Android app from one codebase. Fan-made; not connected to Letterboxd or Spotify.

## How it is hosted (all free)

Cloudflare Pages is connected to this repo: every push to `main` publishes the site. The database is Cloudflare D1, named `castlist` in `wrangler.toml`, and it creates its own tables on first use. Posters come through JEBAVERSE's film lookup; adding a `TMDB_TOKEN` secret to the Pages project makes Castlist independent of it.

The Android app is built by GitHub Actions and saved under Releases.

## Good to know

- **Connect with Letterboxd** sends people to Letterboxd's own download. Once Letterboxd approves API access, add `LB_CLIENT_ID`, `LB_CLIENT_SECRET` and `SESSION_SECRET` (long random text) as secrets in the Pages project; the button then connects directly. Redirect address: `https://castlist.pages.dev/api/callback`.
- A username reads that person's public feed (about the latest 10 films); the history file covers everything.
- TMDB is free for non-commercial use. Its terms ask for its logo beside the credit in the footer.
- The Android app shows the live website, so site updates reach everyone without a new download. The APK is a test-signed build; the Play Store needs a signed release build.
- iPhone: open the site in Safari, Share, Add to Home Screen.
- Add characters or films in `public/data.js`.
- Remove a bad name: `npx wrangler d1 execute castlist --remote --command "DELETE FROM roles WHERE name='...'"`

## Run it on your computer

`npm install`, then `npm run dev`. Put keys in a file named `.dev.vars`.
