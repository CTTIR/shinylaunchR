# Release qualification

Release: **1.0.0**, 22 December 2026. The installers are unsigned. The evidence below was collected for the 0.2.0-rc.1 candidate (21 September and 14 November 2026); 1.0.0 adds dependency security updates and documentation changes. The release workflow for tag `v1.0.0` repeats the three-platform checks and packaged smoke runs on the tagged revision; its job results and receipts are the evidence for the published installers.

## Executed checks

Application revisions are exercised by [the three-platform qualification workflow](https://github.com/CTTIR/shinylaunchR/actions/workflows/check.yml). Consult each job result and its downloadable receipts for the exact runner, architecture, checks and outcomes. The pipeline runs types, lint, regression tests, fresh CRAN and pak libraries, a real Shiny HTTP lifecycle, packaging/fuse verification, and sandboxed renderer checks. Native process tests run on their respective platforms; platform-specific skips are reported. Linux smoke uses X11 software rendering on the virtual display; this preserves sandboxing and native keyboard input but does not certify every GPU/driver combination.

Local Linux validation passed 224 regression tests; four default-suite skips cover two opt-in R integration tests and two Windows-native tests. Separate real-R integration passed. The Debian package was installed over 0.1.0; the installed application archive matched the tested build, and the installed executable passed sandboxed checks.

Packaged checks exercise actual notification denial, blocked navigation/popups, rejection of foreign-renderer IPC, native keyboard modal interactions, and eight dark/light accessibility views. Automated axe checks reported no violations; incomplete/manual checks are not considered passed.

An isolated Linux keyring test migrated a synthetic legacy token, verified encrypted disk storage, restored it in a separate process, and removed it. No personal token was used. A separate private display running Orca verified the AT-SPI application tree, accessible Add app action, dialog role and focused control. This is integration evidence, not a human screen-reader usability certification.

## macOS ARM64 packaging check, 14 November 2026

A fresh Node24/Electron45.2.3 build initially exited before startup with macOS
`SIGKILL (Code Signature Invalid)` after the packaging hook changed Electron's
fuses. The hook now resets the ad-hoc signature for arm64/universal macOS builds
using the supported Electron fuses option. The fuse policy is unchanged and a
later distribution-signing step can still replace this local signature.

The repaired ARM64 application passed strict recursive signature verification
and the existing packaged smoke: sandbox/preload isolation, eight dark/light
accessibility views, native modal keyboard interactions, denied notifications,
blocked navigation/popups, and foreign-renderer IPC rejection. Credential checks
were explicitly skipped; the smoke used a disposable profile. This was a local
ad-hoc build, not a signed/notarized installer, clean-install test, credential-store
qualification, or human screen-reader assessment.

## Known limitations of 1.0.0

The following checks have not been carried out for 1.0.0. They remain open for a later release.


- Exercise signed Windows and signed/notarized macOS artifacts, including the reduced macOS entitlements. Signing credentials are not configured in the repository.
- Qualify Windows/macOS native credential stores and locked-backend behavior with disposable credentials.
- Complete clean-install, upgrade and uninstall checks for every distributed installer and architecture, including GUI-start R discovery, missing/custom R and runtime changes. Current Linux upgrade evidence and host-architecture CI do not cover every artifact.
- Exercise a controlled private GitHub installation, including authentication failure and cancellation. Public R/pak success and request-routing regressions do not establish this result.
- Complete human screen-reader and keyboard usability review on the supported desktop platforms.
- Unsigned installers trigger macOS Gatekeeper and Windows SmartScreen warnings; that warning is not evidence of safety or of a problem.

Release metadata (package, lockfile, CITATION, Zenodo, changelog) was aligned on 22 December 2026; the archive DOI is 10.5281/zenodo.21889984.

Managed libraries are shared within an R version/architecture. Source replacement uses directory swaps and rollback but is not a fully journaled multi-file transaction across power loss. R discovery uses common locations and an explicit picker rather than executing login-shell startup files. These are the documented operating boundaries.

Detailed local receipts, rollback archives and the merged finding ledger are retained in the Git-ignored `audit/2026-09-21/` directory. They must be transferred separately and can include sensitive user-data backups; do not publish that directory.
