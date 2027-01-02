# Utku Bakay portfolio

Plain HTML and CSS with a little JavaScript. Nothing to install or build: change a file, and the site changes.

## Where things are

| I want to change… | Open |
| --- | --- |
| The column on the left: names, order, links | `js/menu.js`, the list at the top |
| Home page | `index.html` |
| About text, contact | `about.html` |
| A project's text or photos | `projects/`, one file per project |
| Colours, fonts, spacing | `css/style.css`, main colours are at the top under `:root` |
| Photos | `images/`, one folder per project |
| The "Dize Ünlü" lettering | `images/dize/dize-unlu.svg` for the colour, `.names` in `css/style.css` for size, spacing and sliding speed |
| Photo viewer, running figures | `js/main.js`, rarely needs touching |

## Making a change

On GitHub: open the file, click the pencil, edit, then "Commit changes".

On your computer: open the folder in an editor such as VS Code and double-click `index.html` to see the result in your browser.

Every commit is kept in the repository's history, so you can always look up or restore an older version.

## Texts still to write

Search the files for `TODO`. Each one is a note to yourself between `<!--` and `-->`. Visitors don't see it on the page, though it is visible in the page source. Replace the whole note with a paragraph:

```html
<p>Your text here.</p>
```

## Replacing a photo

Save the new photo over the old one with exactly the same file name. Browsers may keep showing the old photo for a while; to avoid that, add `?v=2` after the file name in the HTML (`street-1.jpg?v=2`), and raise the number each time. If its shape is different, also update `width`, `height` and `--r` (see below).

Export photos as JPG, about 1800 pixels on the longest side.

## Adding a photo

1. Put it in the project's folder, for example `images/street/street-9.jpg`.
   Give the file its final name before you upload it. Renaming a large photo on GitHub can leave you with an empty file.
2. In `projects/street.html`, copy a row and change it:

```html
<div class="row" style="--sum:2.167">
  <button class="photo" style="--r:0.667">
    <img src="../images/street/street-9.jpg" width="1200" height="1800" loading="lazy" alt="What is in the photo">
  </button>
  <button class="photo" style="--r:1.5">
    <img src="../images/street/street-10.jpg" width="1800" height="1200" loading="lazy" alt="What is in the photo">
  </button>
</div>
```

- `--r` is the photo's width divided by its height: 1200 / 1800 = 0.667.
- `--sum` is all the `--r` values in that row added up.
- `alt` describes the photo for people who can't see it.

The photo viewer picks up new photos by itself.

## Adding a project

1. Copy a file in `projects/`, such as `doors.html`, and rename it using lowercase letters and hyphens.
2. Change the `<title>`, the description, the heading, text and photos. On `<body>`, change `data-page` to the file name without `.html`, and set the two colours: `--bg` is the background, `--fg` the text.
3. In `js/menu.js`, copy a line in the list at the top and change it. The project then appears in the menu on every page.
   For the list on phones, save a small copy of its photo (300 pixels high) in `images/small/`, with the same name as the page: `images/small/doors.jpg`.
4. Update the "Next project" link on the project before it.
