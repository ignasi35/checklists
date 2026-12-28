# checklists

A static site built with [Zola](https://www.getzola.org/) from Markdown content.

## Run locally

Install Zola, then run:

```sh
zola serve --port 8000
```

Open <http://127.0.0.1:8000>. To create a production build locally, run
`zola build`; the generated site will be in `public/`.

## Run tests

Install Node.js 22 or newer, then run the test suite from the repository root:

```sh
npm test
```

The tests use Node's built-in test runner and need no additional packages.

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` builds the site and deploys it
when changes are pushed to `main`.

1. Push this repository to GitHub.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push a commit to `main` (or run the **Publish GitHub Pages** workflow from
   the **Actions** tab). Wait for the workflow's build and deploy jobs to
   complete.
5. The site will be available at <https://ignasi35.github.io/checklists/>.

The workflow needs the `pages: write` and `id-token: write` permissions, which
are declared in the workflow file. If you rename or transfer the repository,
update `base_url` in `config.toml` to the new Pages URL.

For a user or organization site named `OWNER.github.io`, use
`https://OWNER.github.io` as `base_url` instead (without the repository path).

