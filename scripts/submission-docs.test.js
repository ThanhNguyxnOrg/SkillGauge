const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

const workflow = read('.github/workflows/submit-repo-bot.yml');
const submissionBot = read('scripts/submit-bot.mjs');
const submitSkill = read('packages/web/src/components/SubmitSkill.tsx');
const docs = {
  'README.md': read('README.md'),
  'CONTRIBUTING.md': read('CONTRIBUTING.md'),
  'packages/web/src/components/SubmitSkill.tsx': submitSkill,
};

test('web submission opens a GitHub issue that waits for the maintainer label', () => {
  assert.match(submitSkill, /https:\/\/github\.com\/\$\{targetOwner\}\/\$\{targetRepo\}\/issues\/new\?/);
  assert.match(submitSkill, /\[Submission\]/);
  assert.match(workflow, /github\.event\.label\.name == 'submission-request'/);
  assert.match(workflow, /startsWith\(github\.event\.issue\.title, '\[Submission\]'\)/);
});

test('submission docs describe the issue, sign-in and approval steps', () => {
  for (const [file, text] of Object.entries(docs)) {
    assert.doesNotMatch(text, /no login|requires no login|without (a )?login|no sign-?in/i, file);
    assert.doesNotMatch(text, /dispatch token|trigger a background Action/i, file);
    assert.match(text, /submission-request/, file);
    assert.match(text, /GitHub issue|\[Submission\]/, file);
    assert.match(text, /signed in|sign(ed)?-in|GitHub account/i, file);
  }
});

test('the bot links issue-triggered PRs back to the intake issue', () => {
  assert.match(workflow, /SUBMISSION_ISSUE_NUMBER: \$\{\{ github\.event\.issue\.number \}\}/);
  assert.match(submissionBot, /const issueNumber = process\.env\.SUBMISSION_ISSUE_NUMBER/);
  assert.match(submissionBot, /`Closes #\$\{issueNumber\}`/);
  assert.match(submissionBot, /if \(closingLine\) prBody \+=/);
  assert.match(submissionBot, /existingPr\.body[\s\S]*?\['pr', 'edit'/);
});

const invalidRepositoryIds = ['.', '..', '-name'].flatMap(part => [`${part}/repo`, `owner/${part}`]);

test('the submission bot rejects invalid repository inputs before cloning', () => {
  for (const url of [
    'https://github.com/invalid owner/repo',
    'https://github.com/owner/invalid repo',
    'https://not-github.com/github.com/owner/repo',
    ...invalidRepositoryIds.map(id => `https://github.com/${id}`),
  ]) {
    const result = spawnSync(process.execPath, ['scripts/submit-bot.mjs', '--repository', url], {
      cwd: root,
      encoding: 'utf8',
    });

    assert.equal(result.status, 1, url);
    assert.match(result.stderr, /Invalid GitHub repository URL/, url);
    assert.doesNotMatch(result.stdout, /Cloning/, url);
  }
});

test('the CLI rejects invalid repository identifiers in shorthand and URLs', async () => {
  const { parseGitUrl } = await import('../packages/cli/src/parse-git-url.js');
  for (const id of invalidRepositoryIds) {
    for (const target of [id, `https://github.com/${id}`]) {
      assert.throws(() => parseGitUrl(target), /Unsupported Git repository URL or identifier/, target);
    }
  }
  assert.deepEqual(parseGitUrl('https://github.com/owner/my.repo.git/'), { owner: 'owner', repo: 'my.repo' });
});
