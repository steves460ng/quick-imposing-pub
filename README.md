# quick-imposing-pub

**Quick Imposing** is a Windows program that places card PDFs, such as business cards, into the fixed cells of a print sheet PDF and makes a sheet PDF ready for output. This repository is where it is introduced and released.

- Download: [latest release](https://github.com/steves460ng/quick-imposing-pub/releases/latest) · [earlier versions and release notes](https://github.com/steves460ng/quick-imposing-pub/releases)
- Bug reports and feature requests: [Issues](https://github.com/steves460ng/quick-imposing-pub/issues/new/choose)
- Questions and feedback: [Discussions](https://github.com/steves460ng/quick-imposing-pub/discussions)

The program runs on Windows 10 and 11 (64-bit) and needs nothing else installed. Its screens are in English and Korean (from 0.16.0); it starts in the Windows display language and can be switched under `Tools → Language`. The release zip includes a user guide in both languages (`User Guide.md`, `사용설명서.md`).

The rest of this page is for maintaining the site.

## Layout

| Path | Content |
|---|---|
| `site/` | The published site (plain HTML/CSS/JS, no build step) |
| `scripts/check.py` | The check command (Python standard library only) |
| `tests/` | Tests of the check script (unittest) |
| `.github/workflows/ci.yml` | Checks on PRs and pushes to main; on main, deploys `site/` to Pages |
| `.github/ISSUE_TEMPLATE/` | Bug report and feature request forms |

Release files (installers, zips) are not committed; they are uploaded to Releases. The check fails if it finds one.

## Checks

```sh
python scripts/check.py              # everything
python scripts/check.py site/a.html  # only these paths
```

One line on success; on failure, only `file:line: problem` lines.

## Local preview

```sh
python -m http.server -d site 8000
```

## Deployment

Once Settings > Pages > Source is set to **GitHub Actions**, every merge to main is deployed.

## License

[LICENSE](LICENSE)
