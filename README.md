# Omega Smiles

A fictional dental clinic website with a hidden second personality: the Apokolips theme.
Plain HTML, CSS and JavaScript. No build step, no dependencies, no frameworks.

## Folder structure

```
omega-smiles/
├── index.html          Home
├── about.html          About
├── services.html       Services
├── team.html           Our Team
├── contact.html        Contact & booking
├── css/
│   └── style.css       All styles, both themes
├── js/
│   ├── main.js         Mobile menu
│   └── easter.js       Apokolips theme switch and transition
├── images/
│   ├── logo.png        Logo shown on the pages
│   ├── favicon.png     Browser tab icon (transparent background)
│   ├── dr-*.jpg        Regular team photos (Darkseid versions: dr-*-dark.jpg)
│   └── README.txt      Photo naming quick reference
├── .nojekyll           Tells GitHub Pages to serve files as-is
├── README.md
└── CHANGELOG.md
```

All paths are relative, so the site works from any repository name or folder.

## Deploying to GitHub Pages

1. Sign in to GitHub and click **New repository** (the **+** menu, top right).
2. Give it a name (for example `omega-smiles`), set it to **Public**, and click **Create repository**.
   Don't add a README there; this folder already has one.
3. On the new repository page, click **uploading an existing file**.
4. Extract the ZIP on your computer, open the extracted folder, select **everything inside it**
   (including the `css`, `js` and `images` folders) and drag it into the upload area.
   Upload the contents, not the outer folder, so `index.html` sits at the top level of the repository.
   **Check the upload list before committing:** it must include paths such as `css/style.css`,
   `js/easter.js` and `images/logo.png`. The "choose your files" link and some browsers (notably Safari)
   silently skip folders. If the folders are missing, drag the `css`, `js` and `images` folders
   themselves onto the upload area in Chrome, Edge or Firefox.
5. Click **Commit changes**.
6. Go to **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**,
   choose the **main** branch and the **/ (root)** folder, then click **Save**.
7. After a minute or two, the page shows your live address, usually
   `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

**Note on `.nojekyll`:** files starting with a dot are hidden on most computers, so drag-and-drop may
skip it. The site works without it; it just stops GitHub from running its Jekyll processor.
If you use Git instead (`git add . && git commit -m "Initial site" && git push`), it is included automatically.

**Previewing locally:** you can double-click `index.html`, but some browsers limit saved settings for
local files. For the most accurate preview, run `python3 -m http.server` in the folder and open
`http://localhost:8000`.

## Team photos

Each doctor has two photo slots. The regular photo appears in the normal theme and the Darkseid
photo appears in the Apokolips theme. The switch is handled entirely by CSS, so adding or replacing
photos never requires editing any JavaScript.

| Doctor             | Regular photo                | Darkseid photo                     |
|--------------------|------------------------------|------------------------------------|
| Dr. Bruce Wayne    | `images/dr-bruce-wayne.jpg`  | `images/dr-bruce-wayne-dark.jpg`   |
| Dr. Clark Kent     | `images/dr-clark-kent.jpg`   | `images/dr-clark-kent-dark.jpg`    |
| Dr. Diana Prince   | `images/dr-diana-prince.jpg` | `images/dr-diana-prince-dark.jpg`  |
| Dr. Harley Quinn   | `images/dr-harley-quinn.jpg` | `images/dr-harley-quinn-dark.jpg`  |
| Dr. Pamela Isley   | `images/dr-pamela-isley.jpg` | `images/dr-pamela-isley-dark.jpg`  |
| Dr. Barry Allen    | `images/dr-barry-allen.jpg`  | `images/dr-barry-allen-dark.jpg`   |

**To add or replace a photo**, save it with the exact filename above (lowercase, `.jpg`) and upload it
to the `images` folder, replacing the old file if there is one. On GitHub: open the `images` folder,
click **Add file → Upload files**, drop the photo in, and commit.

**Recommended size:** 800 × 1000 pixels (4:5 portrait), JPG, ideally under 250 KB. The frame crops
to fill, with an arched top, so keep the face in the upper-middle of the shot with some headroom.
Use the same framing for both versions of a doctor so the switch looks seamless.

**Placeholders:** each theme shows only its own photo. Until a photo is uploaded, that card shows a
"Photo coming soon" placeholder in the matching theme. Regular photos are never shown in the Apokolips
theme, and Darkseid photos are never shown in the regular theme. Upload a file with the exact name
above and it replaces the placeholder automatically.
(Your browser's developer console lists photos that haven't been uploaded yet as "404 not found".
That is expected and harmless.)

**Adding a new doctor:** copy one `<article class="card doctor">` block in `team.html`, then change
the name, role, description and the two image filenames, following the same pattern.

After uploading new photos, GitHub Pages can take a minute to update, and your browser may
show the old image until you refresh (Ctrl+Shift+R, or Cmd+Shift+R on a Mac).

## Our Story clinic images (About page)

| Theme      | File                         |
|------------|------------------------------|
| Regular    | `images/our-story-light.jpg` |
| Apokolips  | `images/our-story-dark.jpg`  |

Recommended size: 1600 × 1000 pixels (16:10 landscape), JPG, ideally under 300 KB. Use the same size for
both so nothing shifts when the theme changes. Until each file is uploaded, that theme shows a
"Photo coming soon" placeholder. Each theme only ever shows its own image.

## Online booking widget (home page)

`index.html` loads the MaxAssist booking script just before `</body>`. The widget adds its own elements
to the page and is styled entirely by MaxAssist. The site does not change its colours, fonts, position
or behaviour, and switching themes leaves it untouched, so any change you make in the MaxAssist
platform appears on the site automatically.

To keep it that way, the site's global styles in `css/style.css` (fonts, colours, box sizing and the
Apokolips dark mode) apply only to the site's own page sections, never to elements the widget adds.
If you add new global rules later, follow the "Site scope" pattern at the top of `style.css`.
The other "Book online" buttons on the site open the same booking page in a new tab.

## The Apokolips theme

Two hidden triggers switch the site to the Apokolips theme:

- Click or tap the header logo five times quickly.
- Type `darkseid` (any capitalisation) while not typing in a form field.

Return to the regular site with the **Return to Earth** button.
The choice is remembered in the browser and carries across every page and refresh.

Any element with a `data-dark="..."` attribute swaps its text in the Apokolips theme,
so you can add new themed copy by adding that attribute to the HTML.
