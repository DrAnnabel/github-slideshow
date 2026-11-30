# Security review: github-slideshow

Reviewed 30 November 2026. Scope: all 58 open Dependabot alerts, the current
slideshow templates and scripts, tracked Git history for secrets, and the build
and hosting configuration. This is a static GitHub training starter containing
one welcome slide, with no application accounts, database, or backend API.

## Findings and patches

| Priority | Affected dependency / surface | Remediation |
| --- | --- | --- |
| Critical / high | Nokogiri 1.11.5 in Gemfile.lock; crafted XML and vulnerable bundled native libraries | Upgrade to 1.19.7, including native macOS and Linux locks |
| Critical / high | Kramdown 1.17.0 in Gemfile.lock; unsafe document conversion and file access | Upgrade to 2.6.1 through Jekyll 4.4.1 |
| High | Active Support 4.2.11.1; string/number helper XSS and denial of service | Upgrade to 8.1.4.1 |
| High / medium / low | Addressable 2.7.0; URI template denial of service and misleading URI display | Upgrade to 2.10.0 |
| High / low | Concurrent Ruby 1.1.5; lock and atomic-reference defects | Upgrade to 1.3.8 |
| High | TZInfo 1.2.5; relative path traversal while loading zone files | Upgrade to 2.0.6 |
| High / medium | Commonmarker 0.17.13; crafted Markdown memory corruption / resource exhaustion | Remove unused CommonMark dependencies; site uses Kramdown |
| High | Rubyzip 2.0.0; archive path traversal | Remove unused remote-theme/archive dependencies |
| Medium | reveal.js 3.9.2; browser XSS reported in GHSA-hhqj-cfjx-vj25 | Upgrade to 5.2.1 and migrate asset paths / plugin initialization |

The legacy github-pages metapackage pinned unused vulnerable dependencies.
The Gemfile now declares the actual Jekyll and jemoji requirements, plus the
HTML validator and local server. Ruby 3.3 replaces the incompatible legacy Ruby
bundle. The new Actions workflow builds from the lockfiles rather than relying
on GitHub Pages' fixed legacy dependency set.

The primary untrusted input surfaces are authored Markdown/HTML at build time
and browser presentation URLs/messages. Repository contributors remain trusted
to author HTML; this is not a sandbox for arbitrary public uploads. The patched
reveal.js browser runtime replaces the vulnerable vendored copy. Upstream demo,
test, multiplex-server and notes-server sources are no longer published.
Template page titles are HTML-escaped. No custom authentication, SQL queries,
request handlers, or upload endpoints were found in project-owned code.

## Verification

- Compared all 58 open GitHub dependency alerts against the refreshed lockfiles:
  zero vulnerable-version matches remain (removed packages counted as removed).
- Ruby advisory database scan: no vulnerabilities found, database commit
  `c87703e7f2c64f8745ce032711308a17d10cda55` (1,411 advisories).
- npm audit: zero vulnerabilities.
- Bundle installation and actual Jekyll build passed on Ruby 3.3.13.
- HTML-Proofer checked generated HTML, internal links, images and scripts.
- Chrome smoke checks confirmed reveal.js 5.2.1 initializes, one slide renders,
  and the welcome-slide text is preserved.
- Gitleaks scanned Git history with redacted output: no secrets found.
- Actionlint validated the workflow. Actions are pinned to verified commit IDs;
  pull request jobs are read-only and deployment permissions are isolated.

## Limits and rollout

GitHub code scanning has no analysis results; GitHub secret scanning is disabled.
The local secret scan does not prove the absence of all possible secrets.
No claim is made that arbitrary Markdown or future added content is safe.
External links/fonts are excluded from the deterministic internal link check.
The Linux lockfile is resolved, but Linux CI must still run the real build.

The branch requires an approving reviewer, including for administrators. Patches
and resolved-version comparisons do not close default-branch alerts until merged.
The Pages source must then be switched from the legacy build to GitHub Actions
as described in README.md. Existing hosting settings have not been changed.
The earlier Nokogiri-only PR #16 is superseded by this broader update, which
also includes the later Nokogiri security releases.
