# checklists

A static site built with [Zola](https://www.getzola.org/) from Markdown content.

## Run locally

Install Zola, then run:

```sh
zola serve --port 8000
```

Open <http://127.0.0.1:8000>. To create a production build locally, run
`zola build`; the generated site will be in `public/`.

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` builds the site and deploys it
when changes are pushed to `main`.
