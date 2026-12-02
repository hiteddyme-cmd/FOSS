# FOSS — Free & Open Source Software & Education Resource Directory

**Discover. Learn. Create. Free.**

FOSS is a searchable directory of free and open-source software, free education, courses, books, and developer resources. Every listing links to a verified official source — no pirated software, cracked applications, license keys, or unauthorized downloads.

## Features

- Global search across name, description, category, tags, platform and license
- Faceted filters (category, access, platform, license, type) built live from the dataset
- Dedicated directories: Software, Education, Courses, Books, Developer Resources
- Category pages, trending, and recently-added sections
- Resource detail pages with official website / download / source / docs links
- Light, dark, and system theme with persisted preference
- Fully responsive: 4 cards/row desktop, 2/row tablet, 1/row mobile
- "Suggest a Resource" form (demo — saves to `localStorage`, not a live server)
- No frameworks, no build step, no Docker

## Technology Stack

- HTML5, CSS3 (Grid + Flexbox), vanilla JavaScript, JSON
- No React/Vue/Angular/Bootstrap/Tailwind
- Code is structured so a Node.js/Express/PostgreSQL backend could be added later without a rewrite of the frontend (see [Future Backend](#future-backend))

## Installation & Running Locally

No build tools or package installation are required for the static site itself.

```bash
git clone <repository-url>
cd FOSS
python3 -m http.server 8000
```

Then open:

```
http://localhost:8000
```

That's it — no Docker, no npm install required to view the site.

### Optional: npm-based static server

If you'd rather use Node's ecosystem instead of Python:

```bash
npm install -g http-server
http-server . -p 8000
```

## Project Structure

```
FOSS/
│
├── index.html          Homepage — hero, categories, featured, trending, latest
├── software.html        Software directory (type = Software)
├── education.html       Free education directory (type = Education)
├── courses.html         Free courses directory (type = Course)
├── books.html            Free books & open textbooks (type = Book)
├── resources.html        Developer resources / documentation (type = Documentation)
├── category.html         Single-category browse (?cat=Name)
├── search.html            Global search + filters (?q=term)
├── resource.html           Resource detail page (?id=slug)
├── about.html               Mission, what we do/don't provide, privacy, terms
├── suggest.html              "Suggest a Resource" demo form
│
├── css/
│   ├── themes.css        Color tokens, light/dark variables, type scale
│   ├── style.css          Layout, components, cards, header/footer
│   └── responsive.css      Tablet/mobile breakpoints
│
├── js/
│   ├── resources.js       Loads data/resources.json, query helpers
│   ├── app.js               Icon library, card renderers, homepage logic
│   ├── filters.js            Reusable facet/filter/sort engine (FOSSBrowse)
│   ├── search.js              Global text search (FOSSSearch)
│   ├── theme.js                 Light/Dark/System theme toggle
│   └── navigation.js             Mobile drawer, header search submit
│
├── data/
│   └── resources.json     The resource database (511 verified entries)
│
├── assets/
│   ├── images/
│   └── icons/
│
└── README.md
```

## Adding Resources

Every resource lives in `data/resources.json` under the `resources` array. Minimum shape:

```json
{
  "id": "vlc",
  "name": "VLC Media Player",
  "type": "Software",
  "category": "Multimedia",
  "subcategory": "Video Editing",
  "description": "Free and open-source multimedia player.",
  "access": "FREE",
  "license": "GPL-2.0+",
  "platforms": ["Windows", "Linux", "macOS"],
  "tags": ["video", "audio", "media"],
  "officialUrl": "https://www.videolan.org/vlc/",
  "downloadUrl": "https://www.videolan.org/vlc/download.html",
  "sourceUrl": "https://code.videolan.org/videolan/vlc",
  "documentationUrl": "https://wiki.videolan.org/",
  "verified": true,
  "featured": false,
  "trending": null,
  "addedDate": "2026-01-15"
}
```

`type` should be one of `Software`, `Education`, `Course`, `Book`, `Documentation` (or a new type — pages simply filter on this field, so a new type just needs its own directory page if you want a dedicated view).

## URL Verification Policy

- Only `officialUrl` values pointing to a project's own domain or a canonical package registry (e.g. its own GitLab/GitHub org) are accepted.
- `downloadUrl`, `sourceUrl`, and `documentationUrl` are optional — omit them rather than guess.
- **Only resources with `"verified": true` are displayed anywhere in the app.** The data layer (`js/resources.js`) filters unverified entries out on load.
- Never invent placeholder domains (`example.com`, `fakegithub.com`, etc). If a URL can't be confirmed, leave the resource out until it can.
- Access labels (`FREE`, `FREE TIER`, `FREE AUDIT`, `OPEN ACCESS`, `PAID`) must reflect the resource's actual current pricing — don't relabel a paid resource as free.

## Contribution Guidelines

1. New entries go in `data/resources.json`; keep IDs lowercase, hyphenated, and unique.
2. Every entry needs a real, verifiable `officialUrl`.
3. Don't add pirated software, cracked applications, illegal license keys, pirated books, or unauthorized copyrighted material — see [About](about.html) for the full policy.
4. Keep descriptions factual and under ~160 characters.
5. Run the site locally and check the resource renders correctly on its category page, the homepage (if featured/trending), and its own detail page before submitting.

## Future Backend

The frontend already talks to `data/resources.json` exclusively through `js/resources.js`. To add a real backend later:

1. Stand up a Node.js/Express API that serves the same shape currently in `resources.json` from PostgreSQL.
2. Point `FOSSData.load()` at the API endpoint instead of the static file.
3. Wire `suggest.html`'s form submit handler to `POST` instead of `localStorage`.

No other file needs to change — every page reads through the `FOSSData` and `FOSSBrowse` abstractions.

## License

This codebase (HTML/CSS/JS/README) is provided as-is for use and modification. Linked third-party resources remain the property of their respective owners and are governed by their own licenses.
