# TitanBans Wiki

[English](https://mizukilab.github.io/TitanBans-Wiki/) · [简体中文](https://mizukilab.github.io/TitanBans-Wiki/zh/)

The English and Simplified Chinese handbook for TitanBans. The documentation repository is independent of the server plugin.

## Local development

Use Node.js 22 or 24 with npm. Run the following from this folder.

```sh
npm ci
npm run dev
```

English is the default at `/`. Simplified Chinese lives at `/zh/`. Keep matching filenames in `docs/` and `docs/zh/` so the language selector can open the same article.

## Validate a release

```sh
npm run build
npm run check
npm run preview
```

The check reads the generated pages, compares the two sets of articles and verifies local links, images and language assignments. To simulate a project site, set `DOCS_BASE` to `/TitanBans-Wiki/` for all three commands. Use a web server to preview the build.

## Publish on GitHub Pages

1. Use a dedicated documentation repository with a `main` branch.
2. Under **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main` or run **Publish documentation** under **Actions**. The workflow reads the Pages base path and deploys only `docs/.vitepress/dist`.
4. Open the deployment URL and test both languages and search. After connecting a custom domain, run the workflow again to regenerate asset paths.

## Editing

- Add both translations to the matching directories and update `docs/.vitepress/navigation.mjs`.
- Store localized game captures in `docs/public/images/en/` and `docs/public/images/zh/`. Use test accounts and exclude private server data.
- Keep release numbers and tested builds in the two compatibility articles. Use directory names and stable filenames in tutorials.
- To refresh the Java reference, run `./gradlew :titanbans-api:javadoc` in the plugin project. Replace `docs/public/api/reference/` with the contents of `titanbans-api/build/docs/javadoc/`, including search indexes, licenses and assets. Review the public packages and run the checks before pushing.
- Never include plugin binaries, credentials, production logs or databases in this repository.
