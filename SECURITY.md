# Security policy

## Design commitments

GoodOMen is local-first. The application has no account system, analytics, remote configuration, remote code loading, or runtime network dependency. Its Tauri capability surface intentionally exposes no filesystem, shell, or network plugins.

## Reporting a vulnerability

Please do not publish a vulnerability before a fix is available. Open a private GitHub security advisory in the repository and include a minimal reproduction and the GoodOMen version. Maintainters should acknowledge reports within 7 days.

## Release checklist

- Run `npm audit --omit=dev` and `cargo audit`.
- Review the Tauri permissions/capabilities: additions require an explicit security review.
- Keep the Content Security Policy restrictive; never add `connect-src *`, `unsafe-eval`, or remote script sources.
- Sign published Windows installers and publish checksums with releases.
