# Paper Notes on Hostinger

Live app: https://notes.jesusnunez.top

The December 5, 2026 update deployed commit `e1f6675`, which added three Studio
themes: Index, Riso, and Lamplight. The December 3, 2026 header update deployed
commit `d7e1c26`, which removed the second workspace menu from the header on
phones and tablets. Earlier that day, the December 3 update deployed commit
`4794344`, which replaced the ten color palettes and the background menu with
twelve themes in four styles. The December 2 update deployed commit `b5b41dc`,
which offered Plain and six floral backgrounds. Commit `b4e8842`, which added
the workspace backgrounds and appearance menus, went live on December 1. The
November 23, 2026 update deployed autosave and the note editor's outside-click
behavior from the working tree.

Commit `c921a91` was deployed on November 5, 2026, using Hostinger File Manager.
It updated only the built frontend, so formatting inside code blocks and quotes
survives reopening a note. The October 29, 2026 update deployed commit
`8702060`, which updated the frontend and PHP API and added rolling 30-day
sign-in. The October 8, 2026 update added workspaces from the working tree and
applied the workspace migration through phpMyAdmin. The Tracker deployment
document was used as a guide; Paper Notes keeps its existing public API
directory and private HTTP access rules. Production runs the built frontend and
PHP 8.3, without Vite or Node.js servers.

## Production layout

```text
Website directory/
├── .paper-notes-sessions-<hash>/ Private sign-in sessions, mode 0700
├── notes_predeploy_backup_20261008/
│   └── notes/                    Copy of the app before the October 8 update
├── notes_predeploy_backup_20261029/
│   └── notes/                    Copy of the app before the October 29 update
├── notes_predeploy_backup_20261105/
│   └── notes/                    Copy of the app before the November 5 update
├── notes_predeploy_backup_20261123/
│   └── notes/                    Copy of the app before the November 23 update
├── notes_predeploy_backup_20261201/
│   └── notes/                    Copy of the app before the December 1 update
├── notes_predeploy_backup_20261202/
│   └── notes/                    Copy of the app before the December 2 update
├── notes_predeploy_backup_20261203/
│   └── notes/                    Copy of the app before the December 3 update
├── notes_predeploy_backup_20261203_header/
│   └── notes/                    Copy of the app before the December 3 header update
├── notes_predeploy_backup_20261205/
│   └── notes/                    Copy of the app before the December 5 update
├── notes-update.zip              October 8 package; outside public_html
├── notes-update-20261029.zip     October 29 package; outside public_html
├── notes-frontend-20261105.zip   November 5 package; outside public_html
├── notes-frontend-20261202.zip   December 2 package; outside public_html
├── notes-frontend-20261203.zip   December 3 package; outside public_html
├── notes-frontend-20261203-header.zip December 3 header package; outside public_html
├── notes-frontend-20261205.zip   December 5 package; outside public_html
└── public_html/
    └── notes/                    notes.jesusnunez.top document root
        ├── index.html
        ├── paper-notes-favicon.svg
        ├── paper-notes-favicon.png
        ├── assets/
        ├── fonts/                Theme fonts and their license notice
        ├── themes/               Theme artwork
        ├── .htaccess
        └── api/
            ├── config.php        Existing production configuration, preserved
            ├── index.php
            ├── Database.php
            ├── NoteContent.php
            ├── NoteSession.php
            └── .htaccess
```

The database is `u560890700_paper_notes`. Production database and administrator
credentials remain in the existing `api/config.php`; no password was changed,
committed, or included in the release packages. HTTP requests redirect to HTTPS,
and session cookies are Secure, HttpOnly, and SameSite=Lax.

The routing rules serve `/api/*` through PHP and `/admin/` through React. They
disable directory listings, block SQL exports, archives, logs, hidden files, and
the old `_Backup` directory, and deny direct HTTP access to PHP includes such as
`api/config.php`. The existing schema/migration files on the host are blocked.
Other subdomains were not changed.

## Workspace database upgrade (October 8, 2026)

Before the update, the live database had 39 notes, 3 categories, and 1 user, and
did not have workspaces. A complete SQL export was saved before changes:

`/Users/jesusn/.codex/notes-deployments/2026-10-08/paper-notes-before-20261008.sql`

An isolated local MariaDB instance imported that export, then applied
`api/migrate-workspaces.sql`. All original note, category, and user fields were
compared before and after; the migration preserved them, including note content
and edited dates. The existing migration test passed 15 checks, and the workspace
API integration test passed 64 checks against a separate disposable database.

The workspace migration was then imported once into the Hostinger database.
phpMyAdmin confirmed all 8 queries succeeded. It assigned the existing notes and
categories to the account's Personal workspace. No fresh schema or administrator
seed was imported.

**Do not run either migration again on this installation.**

## Build and update packages

```sh
npm run build
node deployment/hostinger/package.mjs /absolute/path/to/new/empty/output-directory
```

The packaging script checks PHP syntax and creates:

- `notes-frontend.zip`: built frontend files, including routing, favicons, and
  the theme fonts and artwork in `fonts/` and `themes/`.
- `notes-backend-update.zip`: API implementation and routing rules.
- `notes-update.zip`: both parts, with backend files under `api/`.
- `manifest.json`: file sizes and SHA-256 hashes.

These packages are for an **existing installation**. They exclude `config.php`,
SQL exports and migrations, tests, Git files, and `node_modules`.

For an update, first back up the complete current `public_html/notes` directory
outside `public_html`: in File Manager, create `notes_predeploy_backup_YYYYMMDD`
in the website directory and copy `public_html/notes` into it. Upload the
combined ZIP to the private website directory under a dated name, such as
`notes-update-20261029.zip`, so it does not replace an earlier archive. In File
Manager, choose Extract, select `public_html` as the destination, enter `notes`
as the folder name, and enable overwriting existing files. This merges only
packaged files and preserves production `api/config.php`. Keep previous hashed
assets for rollback. For a frontend-only update, use the frontend archive.

If an update needs a future database migration, export the database first, test
the migration on an isolated copy, and apply it before uploading code that needs
the new schema. Never replace production data with a development database.

## December 5, 2026 update

This frontend-only update deployed commit `e1f6675` from `notes-frontend.zip`,
uploaded as `notes-frontend-20261205.zip`. It replaced `index.html`, added the
hashed assets `index-BoarlSoM.js` and `index-oK_qgooz.css`, added eight
self-hosted WOFF2 files to `fonts/`, and added their notices to
`fonts/LICENSE.txt`. The API, routing rules, favicons, theme artwork, and
database were unchanged.

The Theme menu now offers fifteen themes in five groups of three. The new
Studio group sits between Dreamy Glass and Classic: Index, a Swiss-style grid
with a cobalt accent; Riso, a printed zine with fluorescent inks and halftones;
and Lamplight, a dark desk where notes are paper sheets under a lamp glow. The
twelve existing themes are unchanged.

The deployment was checked:

- Locally, a second build of the commit produced identical assets, and the
  frontend package matched `dist/` file for file. Compared with the previous
  package, `index.html`, `fonts/LICENSE.txt`, and the hashed assets changed,
  and the eight new fonts were added.
- The backup had the same 87 files and 16,822,719 bytes as the live directory,
  and 66 of them, including `api/config.php` and the live bundles, had matching
  SHA-256 hashes.
- The uploaded archive matched the local package's SHA-256. After extraction,
  all 50 frontend files in the manifest matched, and all 8 `api/` files,
  including `config.php`, matched the backup. `public_html/notes` held 97
  files: the previous 87 plus the two new assets and the eight fonts. No file
  was removed.
- Over HTTPS, the HTML, both new hashed assets, both favicons, and all 44 font
  and theme files matched the release bytes, and the new fonts were served as
  `font/woff2`. Every font and image the stylesheet references exists, and the
  assets of the two previous updates remained available. `/admin/` served the
  built frontend.
- A signed-in browser loaded the new bundle without failed requests, and its
  Theme menu listed the five groups, including Studio. A fresh browser
  rendered the sign-in page in Index, Riso, and Lamplight, and each theme
  loaded only its own fonts.
- Requests without authentication returned 401. Direct requests for
  `api/config.php`, the other includes, `api/schema.sql`,
  `api/migrate-multi-user.sql`, both `.htaccess` files, `_Backup`, and the
  `assets/`, `fonts/`, and `themes/` directory listings returned 403. HTTP
  redirected to HTTPS.
- Editing and saving real notes were not tested during the deployment.

## December 3, 2026 header update

This frontend-only update deployed commit `d7e1c26` from `notes-frontend.zip`,
uploaded as `notes-frontend-20261203-header.zip`. It replaced `index.html` and
added the hashed assets `index-DHALd2gB.js` and `index-DHZYASyv.css`. The API,
routing rules, favicons, fonts, theme artwork, and database were unchanged.

Phones and tablets no longer show a second workspace menu in the header. On
phones, that menu listed blank rows because the rule that hides the page title
also hid its heading and workspace names. Workspaces are now switched from the
sidebar on every screen size, and the header shows the workspace name again.

The deployment was checked:

- Locally, a second build of the commit produced identical assets, and the
  frontend package matched `dist/` file for file. Compared with the previous
  package, only `index.html` and the two hashed assets changed.
- The backup had the same 85 files and 15,950,140 bytes as the live directory,
  and 65 of them, including `api/config.php` and the live bundles, had matching
  SHA-256 hashes.
- The uploaded archive matched the local package's SHA-256. After extraction,
  `index.html`, `.htaccess`, both new assets, and both favicons matched the
  manifest, and the 36 font and theme files and all 8 `api/` files, including
  `config.php`, matched the backup. `public_html/notes` held 87 files: the
  previous 85 plus the two new assets. No file was removed.
- Over HTTPS, the HTML, both new hashed assets, both favicons, and all 36 font
  and theme files matched the release bytes. Every font and image the
  stylesheet references exists, and the assets of the two previous updates
  remained available. `/admin/` served the built frontend.
- A signed-in browser loaded the new bundle without failed requests. The page
  had no header workspace menu, the stylesheet had no rules for it, and the
  sidebar's workspace menu was present. Phone and tablet layouts were checked
  locally before release, not on the live site.
- Requests without authentication returned 401. Direct requests for
  `api/config.php`, the other includes, `api/schema.sql`,
  `api/migrate-multi-user.sql`, both `.htaccess` files, `_Backup`, and the
  `assets/`, `fonts/`, and `themes/` directory listings returned 403. HTTP
  redirected to HTTPS.
- Editing and saving real notes were not tested during the deployment.

## December 3, 2026 update

This frontend-only update deployed commit `4794344` from `notes-frontend.zip`,
uploaded as `notes-frontend-20261203.zip`. It replaced `index.html`, added the
hashed assets `index-C3KrY1GY.js` and `index-DFTNTs64.css`, and added two
folders: `fonts/`, with 25 self-hosted WOFF2 files and their `LICENSE.txt`
notice, and `themes/`, with 10 SVG decorations. The API, routing rules,
favicons, and database were unchanged. Before packaging, the script was
updated to include both folders; it previously packaged only `index.html`,
`.htaccess`, `assets/`, and the favicons.

The Theme menu now offers twelve themes in four groups of three: Blossom
Journal, Sweet Shop, Dreamy Glass, and Classic (Linen, Ocean, and Lavender).
The background menu, the floral backgrounds, and the other classic palettes
were removed. A browser that remembered a removed theme opens as Linen.

The deployment was checked:

- Locally, a second build of the commit produced identical assets, and the
  frontend package matched `dist/` file for file.
- The backup had the same 47 files and 14,153,104 bytes as the live directory,
  and 28 of them, including `api/config.php` and the live bundles, had matching
  SHA-256 hashes.
- The uploaded archive matched the local package's SHA-256. After extraction,
  all 42 frontend files in the manifest matched, all 8 `api/` files, including
  `config.php`, matched the backup, and `public_html/notes` held 85 files: the
  previous 47 plus the two new assets, 26 files in `fonts/`, and 10 in
  `themes/`.
- Over HTTPS, the HTML, both new hashed assets, both favicons, and all 36 font
  and theme files matched the release bytes. Fonts were served as `font/woff2`
  and the artwork as `image/svg+xml`. Every font and image the stylesheet
  references exists, and the previous assets remained available. `/admin/`
  served the built frontend.
- A signed-in browser loaded the new bundle without failed requests; its Theme
  menu listed the four groups, and the background menu was gone. A fresh
  browser rendered the sign-in page in Rose Garden, Strawberry Milk, and
  Moonlit Garden with each theme's fonts and artwork.
- Requests without authentication returned 401. Direct requests for
  `api/config.php`, the other includes, `api/schema.sql`,
  `api/migrate-multi-user.sql`, both `.htaccess` files, `_Backup`, and the
  `assets/`, `fonts/`, and `themes/` directory listings returned 403. HTTP
  redirected to HTTPS.
- Editing and saving real notes were not tested during the deployment.

## December 2, 2026 update

This frontend-only update deployed commit `b5b41dc` from `notes-frontend.zip`,
uploaded as `notes-frontend-20261202.zip`. It replaced `index.html` and added
the hashed assets `index-CnOU7Sw8.js` and `index-CH578XvX.css`. The API, routing
rules, favicons, and database were unchanged.

The Background menu now offers Plain and six floral backgrounds: Tulips,
Strawberries, Forget-me-not, Wisteria, Lily Bells, and Sunflowers. The eight
earlier backgrounds were removed, and a browser that remembered one of them
opens as Plain.

The deployment was checked:

- Locally, a second build of the commit produced identical assets, and the
  bundle contained none of the removed backgrounds.
- The backup had the same 45 files and 13,305,530 bytes as the live directory,
  and 27 of them, including `api/config.php` and the live bundles, had matching
  SHA-256 hashes.
- The uploaded archive matched the local package's SHA-256. After extraction,
  all six frontend files in the manifest matched, every `api/` file, including
  `config.php`, matched the backup, and `public_html/notes` held 47 files: the
  previous 45 plus the two new assets.
- Over HTTPS, the HTML, both new hashed assets, and both favicons matched the
  release bytes, and the previous assets remained available. `/admin/` served
  the built frontend. A signed-in browser loaded the new bundle, and its
  Background menu listed Plain and the six floral backgrounds.
- Requests without authentication returned 401. Direct requests for
  `api/config.php`, the other includes, `api/schema.sql`,
  `api/migrate-multi-user.sql`, both `.htaccess` files, `_Backup`, and the
  `assets/` directory listing returned 403. HTTP redirected to HTTPS.
- Editing and saving real notes were not tested during the deployment.

## December 1, 2026 update

Commit `b4e8842` added the workspace backgrounds and appearance menus. Its
deployment was not recorded at the time. On December 2 the server held its
backup in `notes_predeploy_backup_20261201/notes`, and `index.html` loaded the
hashed assets `index-CrN9gQg2.js` and `index-Dg8StNdM.css`, which matched the
commit's build over HTTPS.

## November 23, 2026 update

Hostinger File Manager copied the live app to
`notes_predeploy_backup_20261123/notes`. The release added
`index-DwN5hc1E.css` and `index-QGMD2o8T.js`, then replaced `index.html`
after both assets matched the local build over HTTPS.

The live homepage, `/admin/`, and both bundles matched the local build.
In a signed-in browser, an empty draft stayed open when the backdrop was
clicked. Autosave was checked by default and Save note was available.
The draft was then closed and the note count stayed the same.

## November 5, 2026 update

This frontend-only update deployed commit `c921a91` from `notes-frontend.zip`,
uploaded as `notes-frontend-20261105.zip`. It replaced `index.html` and added
the hashed assets `index-B5N99HgL.js` and `index-DPNpAR3A.css`. The API, routing
rules, favicons, and database were unchanged.

Reopening a note used to read a code block's `<code>` wrapper as inline code,
which excludes all other formatting, and the next save erased that formatting
from the database. Code blocks no longer accept the inline code format, and
inline code now combines with other formatting, including inside quotes. Italic
text inside a quote now appears upright, because quotes are italic by default.
Notes saved after reopening lost that formatting permanently and need it
reapplied; formatting still in the database returns when the note opens.

`index.html` is served without cache rules, so a device can keep the previous
frontend until it refreshes. Refresh each device after an update. When hashing
server files through File Manager in a browser, bypass the browser cache, which
can return the previous copy.

The deployment was checked:

- Locally, the production bundle kept 8 formats in 9 locations, including code
  blocks and quotes, through two save and reopen cycles on a disposable
  database. The 67 content and 29 code formatting checks passed.
- The backup had the same 39 files and 10,827,162 bytes as the live directory,
  including `api/config.php`.
- The uploaded archive matched the local package's SHA-256. After extraction,
  all 11 files in the manifest matched, `api/config.php` matched the backup, and
  `public_html/notes` held 41 files: the previous 39 plus the two new assets.
- Over HTTPS, the HTML, both new hashed assets, and both favicons matched the
  release bytes, and the previous assets remained available. `/admin/` served
  the built frontend, and a signed-in browser loaded the new bundle.
- A request without authentication returned 401. Direct requests for
  `api/config.php`, the other includes, `api/schema.sql`, `.htaccess`,
  `_Backup`, and directory listings returned 403. HTTP redirected to HTTPS.
- Editing and saving real notes were not tested during the deployment.

## October 29, 2026 update

This update deployed commit `8702060` with no database changes. It replaced
`index.html`, `api/index.php`, and `api/NoteContent.php`, which now preserves
text highlights. It added `api/NoteSession.php` and the hashed assets
`index-Bl92wdMb.js` and `index-DPDh9A09.css`. The routing rules, favicons, and
`api/Database.php` were unchanged.

`api/NoteSession.php` adds a rolling 30-day sign-in. Its session files are in
`.paper-notes-sessions-<hash>` in the private website directory, which the API
created on its first request after the update; `SESSION_SAVE_PATH` can override
the location. Sign-ins from before the update ended, so each device must sign in
once.

The deployment was checked:

- Locally, a fresh build of the commit matched the committed `dist/` byte for
  byte. PHP syntax and the 56 content persistence/sanitization checks passed.
- The backup had the same 36 files and 10,005,233 bytes as the live directory,
  including `api/config.php`.
- The uploaded archive matched the local package's SHA-256. After extraction,
  all 11 packaged files matched the manifest hashes, `api/config.php` matched
  the backup, and `public_html/notes` held 39 files: the previous 36 plus
  `api/NoteSession.php` and the two new assets.
- Over HTTPS, the HTML, both new hashed assets, and both favicons matched the
  release bytes. `/admin/` served the built frontend, and the app rendered its
  sign-in page.
- A request without authentication returned 401, not the 503 the API returns
  when it cannot write sessions; the session directory has mode 0700. The
  session cookie is Secure, HttpOnly, and SameSite=Lax, with a 30-day Max-Age.
- Direct requests for `api/config.php`, `api/NoteSession.php` and the other
  includes, `api/schema.sql`, `.htaccess`, `_Backup`, and directory listings
  returned 403. HTTP redirected to HTTPS.
- Signed-in requests (notes, workspaces, editing) were not tested during the
  deployment.

## October 8, 2026 update

The deployment was checked over HTTPS:

- Public HTML, both new hashed assets, and both favicons matched the release bytes.
- `/admin/` served the built frontend; the browser reported no errors or warnings.
- Existing administrator login and authenticated workspace, note, category, and
  administrator-user requests succeeded against the live database.
- Personal contained all 39 notes and 3 categories; administration still showed
  one user. Full comparisons with the exported database matched 38 notes and all
  categories. Note 42 received a newer content edit at 15:25:58 UTC during the
  deployment; that edit was retained. All its other fields matched the export.
- Requests without authentication returned 401; a workspace mutation without a
  CSRF token returned 403; an invalid workspace returned 422.
- Direct requests for configuration/includes, SQL files, `.htaccess`, `_Backup`,
  and directory listings returned 403. HTTP redirected to HTTPS.
- PHP syntax and the 44 content persistence/sanitization checks passed locally.

## Rollback

To roll back the December 5 update, copy `index.html` from
`notes_predeploy_backup_20261205/notes` back into `public_html/notes`. The
previous hashed assets are still on the server, and the new fonts and the
updated `fonts/LICENSE.txt` can stay. Browsers that chose Index, Riso, or
Lamplight open as Linen.

To roll back the December 3 header update, copy `index.html` from
`notes_predeploy_backup_20261203_header/notes` back into `public_html/notes`.
The previous hashed assets are still on the server, and the header's workspace
menu returns on phones and tablets.

To roll back the December 3 update, copy `index.html` from
`notes_predeploy_backup_20261203/notes` back into `public_html/notes`. The
previous hashed assets are still on the server, and the `fonts/` and `themes/`
folders can stay. Browsers that chose one of the new themes open as Linen, and
a background chosen before this update returns.

To roll back the December 2 update, copy `index.html` from
`notes_predeploy_backup_20261202/notes` back into `public_html/notes`. The
previous hashed assets are still on the server. Browsers that chose a floral
background open as Plain.

To roll back the December 1 update, copy `index.html` from
`notes_predeploy_backup_20261201/notes` back into `public_html/notes`. The
November 23 assets are still on the server.

To roll back the November 23 update, copy `index.html` from
`notes_predeploy_backup_20261123/notes` back into `public_html/notes`.
The previous hashed assets are still on the server.

To roll back the November 5 update, copy `index.html` from
`notes_predeploy_backup_20261105/notes` back into `public_html/notes`. The
previous hashed assets are still on the server and the API did not change, but
the code block formatting bug returns.

For older updates, copy the matching private backup back into
`public_html/notes`. Rolling back the October 29 update with
`notes_predeploy_backup_20261029` needs no database change, but devices must
sign in again because that API uses PHP's shared session storage. The October 8
backup predates workspaces: its API does not support workspace changes, so use
it only before creating additional workspaces. Restoring a database export
replaces newer data and requires a separate, deliberate recovery decision.
