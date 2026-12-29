# Serhii Andreshkiv — portfolio site

A one-page portfolio built with plain HTML, CSS and a little vanilla JavaScript.
No framework, no build step, no external requests. Double-click `index.html` to preview it.

## Files

| File | What it is |
| --- | --- |
| `index.html` | All the content (hero, facts, experience, projects, skills, education, contact) |
| `styles.css` | Design: colours, type scale, layout, light and dark themes |
| `script.js` | Profile links config, theme toggle, "Copy address" button |
| `Andreshkiv_Serhii_CV.pdf` | The file behind the "Download CV" buttons |

## Fill in your links (do this first)

Open `script.js`. The `PROFILE` object is at the very top:

```js
var PROFILE = {
  linkedin: "https://www.linkedin.com/in/your-handle/",
  github:   "https://github.com/your-handle",
  telegram: "https://t.me/your-handle",
  location: "City, Country"
};
```

- Links must be full URLs starting with `https://`.
- Leave a value as `""` to hide it. Empty values render nothing, so the layout never shows a broken or empty link.
- Filled values appear under the hero buttons and in the Contact section.

## Edit the content

Everything is plain text in `index.html`, grouped under comments such as `<!-- Experience -->`.

- **Pitch and role line**: the `hero` section.
- **Fact strip**: the `proof` section; each fact is a `<dt>` (big text) and `<dd>` (caption).
- **Experience**: each job is one `<li class="role">`. Copy a block to add a job.
- **Projects**: each project is one `<li class="card">`. Add `card--wide` to make a card span the full width.
- **Skills**: one `<div><dt>Group</dt><dd>items</dd></div>` per group.
- **Email**: search for `again.this.coder@gmail.com` and replace every occurrence (four places).
- **CV**: replace `Andreshkiv_Serhii_CV.pdf` with a new file of the same name.
- **Page title and description**: the `<title>`, `meta name="description"` and `og:` tags in the `<head>`.

Keep the site in step with the CV: when one changes, change the other.

### Colours

The accent colour and all other colours are CSS variables at the top of `styles.css`.
Dark-theme values appear twice (once for "follow the system", once for the toggle); change both blocks.

### Theme

The site follows the visitor's system theme. The toggle in the header overrides it and remembers the choice.
Adding `?theme=dark` or `?theme=light` to the URL forces a theme for that visit.

## Deploy for free

The folder is the website. No build command, no output directory.

### GitHub Pages

1. Create a public repository on GitHub and upload the contents of this folder (`index.html` must be at the repository root).
2. Repository **Settings → Pages → Build and deployment**: Source "Deploy from a branch", branch `main`, folder `/ (root)`.
3. After a minute the site is live at `https://<username>.github.io/<repository>/`.
   Naming the repository `<username>.github.io` gives the shorter address `https://<username>.github.io/`.

### Netlify

1. Sign in at netlify.com, then **Add new site → Deploy manually**.
2. Drag this folder onto the page. Done.

### Vercel

1. Push the folder to a GitHub repository.
2. At vercel.com choose **Add New → Project**, import the repository, keep framework preset "Other" and leave the build settings empty.

### After deploying

Link previews (LinkedIn, Telegram, Slack) work better with two extra tags that need the final address.
Add them to the `<head>` of `index.html` once you know it:

```html
<link rel="canonical" href="https://your-address/">
<meta property="og:url" content="https://your-address/">
```

Optionally add a preview image (1200×630 px) to the folder and reference it with an absolute URL:

```html
<meta property="og:image" content="https://your-address/preview.png">
```
