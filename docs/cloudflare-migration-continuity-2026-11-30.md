# Portfolio Cloudflare Migration Continuity

## Migration date

November 30, 2026

## Objective

Restore the professional portfolio following the Vercel
Hobby hosting suspension, using Cloudflare Workers with
a zero-monthly-hosting-cost objective.

## Production infrastructure

- Canonical URL: https://tayobolarinwa.dev
- WWW: Permanent 301 redirect to canonical domain
- Domain registrar: Vercel
- DNS provider: Cloudflare
- Hosting provider: Cloudflare Workers
- Worker name: tayobolarinwa-portfolio-preview
- Repository: tsbproject/tayobolarinwa-portfolio
- Migration branch: feature/cloudflare-migration-2026-11-30

## Technology

- Next.js 16.4.5
- OpenNext Cloudflare 1.20.19
- Wrangler 4.169.1
- Node.js compatibility enabled
- Static assets incremental cache
- Cache interception enabled

## Verified acceptance evidence

- Local HTTP regression: 33/33
- Local browser acceptance: 10/10
- Hosted HTTP regression: 34/34
- Hosted browser acceptance: 11/11
- Production HTTP regression: 34/34
- Production browser acceptance: 11/11
- Combined final acceptance: 133/133
- Initial observed median CPU time: 5.18 ms
- Initial observed Worker error rate: 0%
- Initial observed asset cache hit rate: 93.05%
- Compressed Worker package: 2566.79 KiB

## Restricted public release

The portfolio is operating in restricted public mode.

Available:
- Public portfolio pages
- Product case studies
- Engineering journals
- Resume download
- Public research information
- Consultation information

Restricted:
- Consultation submissions
- Research submissions
- Research administration
- Admin login and logout
- CSV and Excel exports

The original backend source remains preserved.

No production Neon, Resend, Upstash, Turnstile or research
administration credentials were connected to the Worker
during the initial migration.

## Cloudflare redirect rule

Rule name: WWW to primary domain

Filter expression:
http.host eq "www.tayobolarinwa.dev"

Dynamic destination:
concat("https://tayobolarinwa.dev", http.request.uri.path)

Status: 301
Preserve query string: enabled

The redirect is managed in Cloudflare zone settings.

## Deployment safeguards

- Preserve existing domain registration.
- Preserve Resend and verification DNS records.
- Retain the existing Worker name.
- Do not enable research submissions prematurely.
- Set NEXT_PUBLIC_SOSTAIN_SURVEY_OPEN=false at build time.
- Keep production backend credentials disconnected.
- Do not rely exclusively on experimental Next.js proxy support.
- Do not commit environment files or generated build artifacts.
- Review deployment diffs before publishing.

## Windows build considerations

Native Windows OpenNext builds may encounter symlink and
long-path filesystem issues.

Developer Mode was enabled for symlink support.

Use Node.js filesystem cleanup with namespaced paths
when PowerShell cannot delete generated build directories.

Do not terminate unrelated Node.js processes.

## Outstanding engineering work

- Confirm Workers Free subscription.
- Apply persisted production Wrangler configuration.
- Disable temporary workers.dev endpoint.
- Deploy finalized privacy disclosure.
- Verify final deployment and production routing.
- Commit and push migration branch.
- Safely separate Vercel hosting.
- Implement consultation distributed rate limiting.
- Implement consultation Turnstile verification.
- Correct Resend error-response handling.
- Establish Cloudflare trusted client IP handling.
- Verify authenticated research backend compatibility.
- Verify ExcelJS runtime compatibility.
- Review dependency security advisories.
- Monitor CPU percentiles and resource limit errors.
- Review experimental proxy and direct eval warnings.

## Current checkpoint

CF9-A: Production configuration persistence completed.

CF9-B: Final privacy disclosure and continuity documentation
prepared locally, pending final validation.

CF10: Full backend restoration deferred.

---

## Final corrected production release

Deployment timestamp: 2026-11-30T22:57:09.238Z

Active Worker version:
b433bc0f-20e7-451a-a869-fc14404949d3

Build identifier:
YLGonSEb57DCi9dNiHsvX

Worker name:
tayobolarinwa-portfolio-preview

Production custom domains:
- tayobolarinwa.dev
- www.tayobolarinwa.dev

Deployment allocation: 100%

Worker startup time: 248 ms
Uncompressed package: 11364.56 KiB
Compressed package: 2567.54 KiB
Wrangler asset inventory: 161 files

## Journal regression and resolution

The second production deployment returned HTTP 404 for
the engineering journal article.

The Next.js build had generated the article HTML,
metadata and React Server Component output correctly.

OpenNext had generated the incremental route cache,
but the cache was not populated into the Worker
static asset directory before deployment.

The defective Wrangler asset inventory was 101 files.

Running the OpenNext local cache population command
restored the missing assets and increased the Wrangler
asset inventory to 161 files.

The journal cache file measured 108346 bytes.

The corrected production deployment restored the
journal article to HTTP 200.

## Permanent preparation workflow

The package.json scripts now include:

cf:cache:
opennextjs-cloudflare populateCache local

cf:prepare:
npm run cf:build && npm run cf:cache

Future releases must use the following sequence:

1. Verify branch and environment isolation.
2. Explicitly initialize approved feature flags.
3. Run npm run cf:prepare.
4. Verify the current build identifier.
5. Verify generated route cache assets.
6. Run local runtime and browser acceptance.
7. Perform Wrangler deployment dry run.
8. Deploy the exact validated build.
9. Perform production regression.
10. Update deployment continuity documentation.

Do not rebuild between artifact acceptance and deployment.

Do not bypass incremental cache population.

## Final corrected release acceptance

Production smoke tests: 9/9
Production automated regression: 38/38
Production browser acceptance: 7/7

Combined corrected production acceptance: 54/54

Earlier successful migration acceptance: 133/133

These represent separate testing rounds, not unique
test cases.

Additional verified production results:

- Primary domain: HTTP 200
- WWW canonical redirect: HTTP 301
- Redirect preserves path and query string
- Engineering journal article: HTTP 200
- Invalid journal article: HTTP 404
- Research administration: HTTP 404
- Consultation submissions: HTTP 503
- Research submissions: HTTP 503
- Restricted responses: private, no-store
- Restricted indexing: noindex, nofollow
- Final Cloudflare hosting disclosure: verified
- Temporary workers.dev endpoint: HTTP 404

Wrangler configuration explicitly disables workers.dev
and preview URLs.

## Remaining limitations

- Workers Free subscription confirmation outstanding.
- Native Windows OpenNext compatibility warnings.
- Experimental Node.js middleware support.
- Generated server direct eval warning.
- Previously identified dependency security advisories.
- Full backend functionality remains disabled.
- Privacy disclosure needs further clarification of
  historical data storage versus inactive providers.
- Latest pre-deployment automated local regression
  output was not supplied; it is not counted as verified.
- Long-term resource consumption requires monitoring.

## Updated migration checkpoint

CF0-CF8: Completed.
CF9-A: Completed.
CF9-B: Completed.
CF9-C: Completed for restricted public release.
CF9-D.1: Final continuity documentation updated.
CF9-D.2: Git commit and push pending.
CF9-D.3: Remote branch verification pending.
CF9-E: Safe Vercel hosting separation pending.
CF10: Full backend restoration deferred.

The production portfolio is operational independently
of Vercel hosting.

Domain registration remains with Vercel and must
not be deleted or cancelled during hosting separation.
