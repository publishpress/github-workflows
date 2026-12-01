import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const workflow = readFileSync(new URL('../.github/workflows/language-pack.yml', import.meta.url), 'utf8');
const tag = 'inputs.release_tag || github.event.release.tag_name';

test('a manual retry and a release event use the same tag expression', () => {
  const uses = workflow.split(tag).length - 1;
  assert.equal(uses, 3);
  assert.match(workflow, /release_tag:[\s\S]*required: false/);
  assert.match(workflow, /ref: \$\{\{ inputs\.release_tag \|\| github\.event\.release\.tag_name \}\}/);
  assert.match(workflow, /RELEASE_TAG: \$\{\{ inputs\.release_tag \|\| github\.event\.release\.tag_name \}\}/);
  assert.match(workflow, /release-tag: \$\{\{ inputs\.release_tag \|\| github\.event\.release\.tag_name \}\}/);
});
