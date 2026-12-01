# Publish Language Packs

Call `.github/workflows/language-pack.yml@v3` after the stable Free or Pro release build, passing the edition's `text_domain` and `secrets: inherit`. The job requires `contents: write`.

The workflow attaches one `{text-domain}-locales.zip` to the existing published stable release. It reads committed PO and MO catalogs. It adds the JSON catalog for a locale when that file exists. A locale with no JSON catalog stays in the archive. A locale with no PO catalog, or an MO catalog with no PO-Revision-Date, is left out. The workflow never uploads PHP catalogs. It does not compile new translations or create per-locale tags.

After uploading, it updates a hidden `publishpress-locales` marker in the existing release notes. This sends an edited-release webhook to the Package Server GitHub App after the archive exists. Visible release notes, tags and plugin ZIP bytes are preserved. Re-running the workflow sends another edit so failed imports can be retried.

## Retry a published release

Do not delete the GitHub release or the tag. A new release event runs the WordPress.org deploy again. `composer build` fails when that version is already on wordpress.org. `--allow-published` only skips that check. The deploy job still builds a new plugin ZIP and replaces the GitHub release assets. The WordPress.org action then exits without an SVN commit when that tag already exists. Use the manual caller below for a catalog retry.

`release_tag` defaults to the release event tag. A manual caller passes the existing tag. The job checks out that tag, replaces `{text-domain}-locales.zip`, and edits the hidden marker. WordPress.org stays as published.

Add this caller. Set `text_domain` to the same value as the release workflow. Merge it to the default branch. Merge this `release_tag` input to `v3` first. The Actions form is **Retry language packs**.

```yaml
name: Retry language packs
on:
  workflow_dispatch:
    inputs:
      release_tag:
        description: Existing stable release tag, for example v4.0.3.
        required: true
        type: string
permissions:
  contents: write
jobs:
  language-packs:
    uses: publishpress/github-workflows/.github/workflows/language-pack.yml@v3
    with:
      text_domain: simple-tags
      release_tag: ${{ inputs.release_tag }}
    secrets: inherit
```

Re-run failed jobs keeps the reusable workflow SHA from the first attempt. That does not pick up a later fix on `v3`. Re-run all jobs does pick up `v3`, and it also runs the WordPress.org job. Use this caller instead.

Configure the product's Pro and Free repository fields on the WordPress site, and grant the matching Package Server App access to both repositories. The WordPress registry approves Free repositories only for translation imports, not Pro plugin distribution. EDD and Simba use the same Worker behavior.

`PACKAGE_SERVER_BASE_URL` and `PACKAGE_SERVER_SYNC_TOKEN` remain accepted for compatibility with older callers but are no longer used. Delivery uses the GitHub App webhook, not an admin sync request; no dashboard or minting token belongs in these Actions secrets.

Release this shared workflow update at `v3` before testing the updated Cart callers. A normal Free release workflow also deploys to WordPress.org; use a controlled staging fixture for publication tests.
