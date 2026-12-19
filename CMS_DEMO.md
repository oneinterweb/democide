# CMS demo: Keystatic and Pages CMS

This branch is a **non-destructive demo**. It does not change `main`. Both CMS options edit the same extracted content files under `src/content/`.

The public site design is unchanged. Homepage, interface, page, preface, and site-setting copy now lives in JSON so either CMS can update the rendered pages.

## Test Keystatic locally

1. Install dependencies and start the dev server:

```sh
npm ci
npm run dev
```

2. Open the site at [http://127.0.0.1:4321/](http://127.0.0.1:4321/).
3. Open the Keystatic admin at [http://127.0.0.1:4321/keystatic](http://127.0.0.1:4321/keystatic).
4. Edit an entry such as **Homepage → English**, save, then refresh `/` or `/en/` to confirm the rendered copy changed.

This demo uses local storage, so Keystatic writes files on disk and does not need GitHub OAuth:

```ts
storage: {
  kind: 'local',
}
```

### Switch Keystatic to GitHub storage for production handoff

In `keystatic.config.ts`, replace the local storage block with:

```ts
storage: {
  kind: 'github',
  repo: {
    owner: 'oneinterweb',
    name: 'democide',
  },
}
```

Then deploy with a Node-capable host, create the Keystatic GitHub App from `/keystatic`, and set the generated environment variables (`KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, and `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`). Do not commit those secrets.

## Test Pages CMS on this demo branch

1. Open [https://app.pagescms.org](https://app.pagescms.org).
2. Sign in with GitHub and grant the Pages CMS GitHub App access to `oneinterweb/democide` if prompted.
3. Open the `oneinterweb/democide` repository.
4. Switch the branch selector to `cursor/keystatic-pages-cms-demo-073c`.
5. Confirm `.pages.yml` is detected, then edit the same collections: Site settings, Interface copy, Homepage, Pages, and Prefaces.
6. Save on this demo branch only. `main` stays untouched.

Media uploads go to `public/media` and are referenced as `/media/...`.

## Content map

| Content | Files |
| --- | --- |
| Site settings | `src/content/settings.json` |
| Interface copy | `src/content/ui/en.json`, `src/content/ui/bg.json` |
| Homepage | `src/content/homepage/en.json`, `src/content/homepage/bg.json` |
| About and Democide pages | `src/content/pages/{about,democide}-{en,bg}.json` |
| Prefaces | `src/content/prefaces/en.json`, `src/content/prefaces/bg.json` |
| Media | `public/media/` |
