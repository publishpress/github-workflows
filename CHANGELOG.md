# Changelog

The format is based on [Keep a Changelog](http://keepachangelog.com/)
and this project adheres to [Semantic Versioning](http://semver.org/).

## Unreleased

- Added: `language-pack.yml` accepts `release_tag` so a manual retry can attach catalogs to an existing published release. The retry does not deploy to WordPress.org.
- Fixed: `language-pack.yml` publishes a locale that has a PO catalog and an MO catalog when the JSON catalog is absent, #60.
- Added: `code-quality.yml` measures a release or the default branch and posts the scores to the infra dashboard. Codex scores security, architecture, maintainability, and documentation from the skills and from the measured packet. It does not search the repository. The run prints the model cost and the dashboard stores it. The organization secret is `OPENAI_API_KEY`.

[3.8.4] - 16 November, 2026

- Fixed: Pin signing and language-pack composite actions to full commit SHAs for repositories that enforce SHA-only action policies.
- Fixed: Accept legacy `.VERSION.zip` release assets alongside `-VERSION.zip` when backfilling signatures, while rejecting ambiguous matches and preserving original ZIPs and existing signatures.
- Changed: Clarify that existing-release signing accepts an exact tag or `all`, and document the caller description needed to show this in the Run workflow form.
- Added: CI regression coverage for action pinning and legacy versioned ZIP selection.

[3.8.3] - 16 November, 2026

- Fixed: Notify the Package Server GitHub App after attaching language catalogs, preserve visible release notes, reject draft/pre-release publication, and allow repeated import attempts without storing admin tokens in Actions.

[3.8.2] - 12 November, 2026

- Added: Bulk signing of unsigned stable release ZIPs using `release_tag: all`, preserving original ZIPs and existing signatures, with per-release results and download links.
- Fixed: Signing tests resolve Bash from PATH instead of a machine-specific installation path.

[3.8.1] - 11 November, 2026

- Security: Build and sign stable free and Pro ZIPs in CI using the organization Ed25519 key and the `v1 <key-id> <base64>` signature contract, #37, #88.
- Added: Signed pre-release artifacts with optional translation and release-check skips, and a signature-only workflow for existing release bytes.

[3.8.0] - 11 November, 2026

- Added: `deploy-pro.yml` can sign the exact release ZIP with an Ed25519 organization key and upload a sibling detached `.sig` asset for Package Server verification, #77.

[3.7.1] - 20 October, 2026

- Fixed: Fixed unit and integration tests commands in the workflows.

[3.7.0] - 20 October, 2026

- Added: `language-pack.yml` builds one `{text-domain}-locales.zip` (`.po`, `.mo`, and `.json` for every locale) and uploads it to the plugin release. There is no GitHub release per locale.

[3.6.0] - 12 October, 2026

- Added: `build-zip.yml` builds an installable plugin zip from any branch, tag, commit, or pull request and uploads it as a workflow artifact.

[3.5.0] - 30 September, 2026

- Added: `issue-types.yml` classifies open issues that have no type with JEV and applies the chosen organization issue type.

[3.4.2] - 28 August, 2026

- Fixed: `deploy-free.yml` accepts GitHub release tags with an optional `v` prefix (`v4.0.0` matches plugin version `4.0.0`).

[3.4.1] - 28 August, 2026

- Added: `deploy-free.yml` rejects GitHub releases whose tag is not a stable `x.y.z` version, whose commit is not on `stable_branch` (default `master`), or whose built plugin version does not match the tag.
- Changed: `sync-changelog.yml` writes a GitHub Actions job summary for production and staging (status, source, and updated targets).
- Fixed: `deploy-free.yml` checks out the release validation helper from this reusable workflow's commit (`job.workflow_sha`) instead of the caller plugin's SHA.
- Fixed: Changelog sync endpoint failures no longer fail the calling workflow.

[3.4.0] - 08 July, 2026

- Added a reusable changelog sync workflow.

[3.3.0] - 11 Jun, 2026

- Added: Introduced a Composer dependency security audit workflow for the `lib` directory.

[3.2.1] - 09 Jun, 2026

- Changed: Simplify the release-pro workflow, temporarily, removing any write operation since the ZIP package is actually uploaded by hand on the release for now.

[3.2.0] - 29 May, 2026

- Added: Introduced a reusable Dependabot triage workflow that dismisses non-critical development-scope alerts while keeping runtime, critical, and allowlisted packages open.

[3.1.6] - 27 May, 2026

- Fixed: Updated `deploy-free-assets.yml` to create the root `.env` file before running Composer so dev-workspace hooks can read plugin metadata during asset publishing.

[3.1.5] - 27 May, 2026

- Fixed: Updated `deploy-free.yml` to use `extra.plugin-folder` as the WordPress.org SVN slug while keeping the build directory aligned with the plugin folder.
- Fixed: Updated `deploy-free-assets.yml` to use `extra.plugin-folder` as the WordPress.org SVN slug.

[3.1.4] - 21 May, 2026

- Fixed: Updated the `deploy-free-assets.yml` workflow to avoid installing unnecessary dependencies during the asset publishing process.

[3.1.3] - 05 May, 2026

- Fixed: Removed the unnecessary pack:dir step from the integration tests workflow for improved clarity and efficiency.

[3.1.2] - 05 May, 2026

- Fixed: Resolved issue where the build:dir command was not found.

[3.1.1] - 05 May, 2026

- Fixed: Updated integration tests workflow to dynamically use plugin metadata instead of hardcoded values.
- Fixed: Added a step in the tests workflow to build Codeception support classes.

[3.1.0] - 05 May, 2026

- Added: Introduced a dedicated integration tests workflow.

[3.0.1] - 05 May, 2026

- Changed: Enabled strict Composer validation for improved reliability on all the workflows.
- Changed: Improved dependency installation by adjusting Composer flags on all the workflows.

[3.0.0] - 05 May, 2026

- Changed: Renamed workflow files for clarity and consistency.
- Changed: Added timeouts to workflow jobs to prevent hangs.
- Changed: Secured setup by explicitly requiring Composer v2.
- Changed: Enabled strict Composer validation for improved reliability on the code-standards.yml workflow.
- Changed: Improved dependency installation by adjusting Composer flags on the code-standards.yml workflow.

[2.0.0] - 28 April, 2026

- Changed: Change the actions to run on `ubuntu-latest` instead of custom runners.

[1.0.0] - 27 April, 2026

- First version, based on custom runners.
