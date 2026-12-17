# klima3d.com

The Klima3D website and example files.

- `content/`: pages, user guides and images
- `data/`: validation data published on the site
- `examples/`: files the Klima3D plugins offer for download; see [examples](examples/README.md)

Static documentation and validation website for **GitHub Pages**. There is no server runtime, paid hosting dependency or client-side router. Deep links are real HTML files. Relative links also work under a GitHub project subpath.

## Build and preview

```sh
python3 -m pip install -r requirements.txt
python3 scripts/build.py
python3 scripts/check.py
python3 -m http.server 4173 --directory dist
```

Open <http://localhost:4173>. The deployable folder is `dist/`.

## Publishing on GitHub Pages

The workflow in `.github/workflows/website.yml` builds and checks the site, uploads only `dist/`, and deploys through GitHub Pages. In the repository's **Settings → Pages**, choose **GitHub Actions** as the source. Push these changes to `main`, or run **Publish Klima3D documentation** from Actions after the workflow is present on GitHub.

Set **Custom domain** to `klima3d.com` in **Settings → Pages**. Actions-based publishing requires this setting; `dist/CNAME` alone does not set the domain. Then configure the apex DNS using an ALIAS/ANAME to `tkdogan.github.io`, or the four GitHub Pages A records:

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

An optional `www` CNAME can point to `tkdogan.github.io`. Enable **Enforce HTTPS** when GitHub makes the certificate available. Official setup references: [custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages), [custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Content and provenance

The website mark is the supplied Klima3D logo. Header and footer marks inherit the site theme’s blue accent; the SVG favicon follows the browser’s light/dark preference. The supplied vector geometry is unchanged.

- Published operating instructions are maintained in `content/guides/`.
- The home and validation page templates are in `content/`. Calculation methods are in `content/guides/methodology.md`.
- Retired API and developer-documentation URLs redirect to relevant operating guides. Generated HTML is refreshed on every build so obsolete pages do not remain in the published output.
- `data/` is copied from the application repository by `python3 scripts/sync_data.py [path to Klima3d]`, by default from `../Klima3d` beside this folder. Run it after the recorded validation results change. Do not edit `data/` by hand.
- EnergyPlus explorer values are the recorded tables in `data/surface-temperature.md`. They are not invented or silently updated by a new test run.
- AIJ metrics come from the recorded results in `data/aij/README.md`. CFD plots derive from the committed point-pair files. They are explicitly labelled as OpenFOAM reference outputs, separately from the diagnostic Klima3D model.
- The archive retains the exact committed release 3.10.1 fixtures, original manifest, individual citations and an attribution README. Experimental data are CC BY 4.0; derived charts are labelled.
- `content/assets/klima3d-light.webp` and `klima3d-dark.webp` are actual application screenshots. Both are copied to the output and required by the publication check. Replace these source WebP images when updating the screenshots. Never synthesize UI screenshots.
- `content/validation/` contains the actual all-case AIJ point predictions reproduced on 4 November 2026, with a SHA-256 manifest and sanitised run record. The explorer supports experiment → Klima3D, experiment → profile and, when unique IDs and observed horizontal speeds match, Klima3D → CFD. Direct model agreement is descriptive, without a regression acceptance threshold. Update this snapshot explicitly after a full successful benchmark run; the website build never pretends to rerun physics tests.
- Theme follows the system until a visitor chooses an override; that choice persists in local storage. The application screenshot and full-image link switch with it.

## Verification

`scripts/check.py` verifies generated local links and anchors, both screenshot assets, data counts, the custom domain file and the licensed data archive. GitHub Actions runs it before deployment. Browser QA covers appearance switching, search, thermal selectors, wind case/quantity controls and responsive layout. Physics experiments remain in the application's .NET test suite; the site does not report skipped tests as validated cases.
