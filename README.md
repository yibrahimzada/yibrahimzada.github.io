# Yusif Ibrahimzada — Personal Portfolio

A responsive personal portfolio introducing Yusif Ibrahimzada and presenting his background, interests, and selected projects.

## Technologies

- **HTML** — page structure and content
- **CSS** — shared visual design, responsive layouts, and hover/motion effects
- **JavaScript** — `script.js` updates the active navigation item and footer year, adds a back-to-top control, and opens project images in a lightbox.

## Website structure

```text
.
├── index.html          # Home page and introduction
├── about.html          # Education, achievements, activities, and interests
├── projects.html       # Project cards and descriptions
├── style.css           # Shared styles for all pages
├── script.js           # JavaScript entry file
└── images/
    ├── profile.jpeg
    ├── project1.jpeg
    ├── project2.jpeg
    └── project3.jpeg
```

## Run locally

Open `index.html` in a browser, or serve the project directory locally. For example, with Python 3 installed, run this from the repository root:

```sh
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## GitHub Pages deployment

This portfolio is published on GitHub Pages as a user site. To configure or verify publishing, open the repository's **Settings → Pages**, choose **Deploy from a branch**, select `main` and the root folder (`/(root)`), and save. The site files are served from the repository root.

## Links

- **Live website:** [https://yibrahimzada.github.io/](https://yibrahimzada.github.io/)
- **GitHub repository:** [https://github.com/yibrahimzada/yibrahimzada.github.io](https://github.com/yibrahimzada/yibrahimzada.github.io)