# Parth Shah

Personal engineering portfolio and blog built with Astro and published to GitHub Pages at [parthshah.site](https://parthshah.site).

## Local development

Requires Node.js 24.14 or newer and pnpm 12.24.0.

```sh
pnpm install
pnpm dev
```

Check and build the static site:

```sh
pnpm run build
pnpm preview
```

The generated site is written to `dist/`.

## GitHub Pages setup

The workflow in `.github/workflows/deploy.yml` deploys the `main` branch. In the repository's **Settings → Pages**, choose **GitHub Actions** as the publishing source.

The custom domain is set in `public/CNAME` and `astro.config.ts`. Configure the apex domain with your DNS provider using GitHub Pages' current A records:

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

IPv6 AAAA records can also be added using GitHub's [custom domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). After DNS resolves and the site deploys, enable **Enforce HTTPS** in the Pages settings.
