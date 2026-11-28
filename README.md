# Website redesign draft

This worktree holds the editorial redesign on `draft/editorial-redesign`.
The live website continues to deploy from `main` at https://ahabedsoltan.github.io/.
Pushing this draft branch does not trigger the production deployment workflow.

## Local preview

The built preview is in the ignored `dist/` directory:

```sh
python3 -m http.server 1314 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:1314/.

For live editing, use the package manager declared in `package.json`:

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm dev --hostname 127.0.0.1 --port 1314
```

The draft includes a visible notice and a no-index directive. Remove these when
the redesign is approved for production. Keep application materials out of this
repository; only the selected public research content belongs here.
