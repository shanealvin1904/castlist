# Castlist

Your year in film, wrapped: an animated story, achievements, and a movie character nobody else has. Website, installable app and Android app from one codebase. Fan-made; not connected to Letterboxd or Spotify.

## Go live (all free)

1. Push this folder to a GitHub repo.
2. In the repo, open Settings > Secrets and variables > Actions and add:

| Secret | Where it comes from |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Cloudflare > My Profile > API Tokens, with Cloudflare Pages: Edit and D1: Edit |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare > Workers & Pages, right-hand side |
| `TMDB_TOKEN` | themoviedb.org > Settings > API > API Read Access Token. Optional: without it, posters come through JEBAVERSE's own film lookup |

3. If `castlist` is taken on pages.dev, add a repository **variable** `PROJECT` with another name.
4. Actions > Publish website > Run workflow. Then Actions > Build Android app > Run workflow; `Castlist.apk` appears under Releases.

## Good to know

- There is no login. A username reads that person's public feed (latest 50 films); the history file covers everything.
- TMDB is free for non-commercial use. Its terms ask for its logo beside the credit in the footer.
- The Android app shows the live website, so site updates reach everyone without a new download. The APK is a test-signed build; the Play Store needs a signed release build.
- iPhone: open the site in Safari, Share, Add to Home Screen.
- Add characters or films in `public/data.js`.
- Remove a bad name: `npx wrangler d1 execute castlist --remote --command "DELETE FROM roles WHERE name='...'"`

## Run it on your computer

`npm install`, then `npm run dev`. Put keys in a file named `.dev.vars`.
