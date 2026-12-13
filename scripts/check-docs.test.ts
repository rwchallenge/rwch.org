import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test, { type TestContext } from 'node:test';
import { fileURLToPath } from 'node:url';

function fixture(t: TestContext) {
  const cwd = mkdtempSync(join(tmpdir(), 'rwch-docs-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));

  const write = (file: string, body: string) => {
    const path = join(cwd, file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, body);
  };

  execFileSync('git', ['init', '-q'], { cwd });

  write(
    'package.json',
    JSON.stringify({
      scripts: { test: 'node --test', 'lint:all': 'eslint .' },
    }),
  );

  write('.gitignore', 'docs/local.md\n');

  write(
    'README.md',
    '# Привет мир\n[link](#привет-мир)\n[route](src/pages/[id].astro#L1-L2)\n[example](.env.example)\n',
  );

  write('src/pages/[id].astro', 'one\ntwo\n');
  write('.env.example', '');
  execFileSync('git', ['add', '--', 'README.md'], { cwd });

  return {
    write,
    run: () =>
      spawnSync(
        process.execPath,
        [fileURLToPath(new URL('./check-docs.ts', import.meta.url))],
        { cwd, encoding: 'utf8' },
      ),
  };
}

test('tracked and new guides, routes, examples, history and exclusions', (t) => {
  const { write, run } = fixture(t);

  write(
    'docs/new.md',
    '[root](..\\README.md#привет-мир)\n[external](https://example.org/)\n`npm run lint:all` and npm test\n`[sample](missing)`\n~~~md\n[bad](missing)\n~~~',
  );

  for (const path of [
    'docs/local.md',
    'tasks/active/review-local.md',
    'dist/example.md',
    'originals/raw.md',
    'src/content/page.md',
  ]) {
    write(path, '[bad](missing)');
  }

  write('tasks/templates/task.md', '# Task\nStatus: Active\n- [ ] Example');

  write(
    'tasks/archive/2026-01-01-old.md',
    '# Old\nStatus: Completed\nnpm run retired\n- [x] Done\n## Summary\nDone',
  );

  write(
    'tasks/README.md',
    '## Archive\n| Docs | master | [Old](archive/2026-01-01-old.md) | Completed |',
  );

  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Checked 5 documentation files/);
});

test('checks shell commands, fence boundaries and Dockerfile line references', (t) => {
  const { write, run } = fixture(t);
  write('Dockerfile', 'one\ntwo\n');
  write('docs/a b.md', '# Test');

  write(
    'docs/new.md',
    '[line](../Dockerfile#L2)\n[guide](<a b.md>)\n~~~sh\nnpm test\n~~~',
  );

  const valid = run();
  assert.equal(valid.status, 0, valid.stderr);

  write(
    'docs/new.md',
    '[broken](missing file.md)\n~~~sh\nnpm run absent\n~~~\n~~~md',
  );

  const invalid = run();
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /new.md:1: Invalid inline link/);
  assert.match(invalid.stderr, /new.md:3: Unknown npm script/);
  assert.match(invalid.stderr, /new.md:5: Unclosed code fence/);
});

test('requires dated archives in the archive table', (t) => {
  const { write, run } = fixture(t);

  write(
    'tasks/archive/old.md',
    '# Old\nStatus: Cancelled\n## Summary\nStopped',
  );

  write(
    'tasks/README.md',
    '## Current work\n| Docs | master | [Old](archive/old.md) | Cancelled |',
  );

  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Archive filename/);
  assert.match(result.stderr, /Move row .* to Archive/);
});

test('reports each broken target and command at its source line', (t) => {
  const { write, run } = fixture(t);

  write(
    'docs/new.md',
    [
      '[bad](../README.md#absent)',
      '[gone](../src/pages/[id].astro#L3)',
      '[private](../.env.local)',
      'npm run absent',
      'C:\\Users\\example',
      '[escape](../../README.md)',
      '[broken](%zz)',
      'ADR-999',
      '[ignored](local.md)',
    ].join('\n'),
  );

  write('.env.local', '');
  write('docs/local.md', '');
  const result = run();
  assert.equal(result.status, 1);

  for (let i = 1; i <= 9; i++) {
    assert.ok(result.stderr.includes(`docs/new.md:${i}:`), result.stderr);
  }
});

test('compares compact branch metadata and reports actual field lines', (t) => {
  const { write, run } = fixture(t);

  write(
    'tasks/README.md',
    '## Current work\n| Docs | topic | [Work](active/work.md) | Active |',
  );

  const file = 'tasks/active/work.md';
  write(file, '# Work\n\nStatus: Active\nBranch:other\nBaseline: abc');
  const mismatch = run();
  assert.equal(mismatch.status, 1);
  assert.match(mismatch.stderr, /tasks\/README.md:2: Check status and Branch/);
  write(file, '# Work\n\nStatus: Invalid\nBranch:topic\nBaseline: abc');
  const invalid = run();
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /tasks\/active\/work.md:3: Expected status/);
});

test('checks inline decision IDs and exact fragments outside literal examples', (t) => {
  const { write, run } = fixture(t);
  write('docs/decisions/README.md', '[ADR-001](001-choice.md)');

  write(
    'docs/decisions/001-choice.md',
    '# ADR-001 Choice\nStatus: Accepted\nEvidence: [Guide](../../README.md)',
  );

  write(
    'docs/guide.md',
    '# Heading\n[self](#heading)\n`ADR-001`\n~~~text\nnpm run absent\n~~~',
  );

  const valid = run();
  assert.equal(valid.status, 0, valid.stderr);
  write('docs/guide.md', '# Heading\n[self](#Heading)\n`ADR-999`\n[line](#L1)');
  const invalid = run();
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /guide.md:2: Unknown anchor/);
  assert.match(invalid.stderr, /guide.md:3: Unknown ADR-999/);
  assert.match(invalid.stderr, /guide.md:4: Unknown anchor/);
});

test('rejects duplicate status and mismatched archive branch', (t) => {
  const { write, run } = fixture(t);

  write(
    'tasks/README.md',
    '## Archive\n| Docs | master | [Old](archive/2026-01-01-old.md) | Completed |',
  );

  write(
    'tasks/archive/2026-01-01-old.md',
    '# Old\nStatus: Completed\nStatus: Completed\nBranch: topic\n## Summary\nDone',
  );

  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /old.md:3: Expected one nonempty Status/);
  assert.match(result.stderr, /README.md:2: Check status and Branch/);
});

test('rejects inconsistent plans, incomplete archives and missing decision references', (t) => {
  const { write, run } = fixture(t);

  write(
    'tasks/README.md',
    '| Docs | other | [Work](active/work.md) | Blocked |',
  );

  write('tasks/active/work.md', '# Work\nStatus: Active\nBranch: topic');
  write('tasks/proposed/idea.md', '# Idea\nStatus: Active\nPriority: P9');

  write(
    'tasks/archive/2026-01-01-old.md',
    '# Old\nStatus: Completed\n- [ ] Pending',
  );

  write('docs/decisions/001-new.md', '# ADR-002 — Title');
  const result = run();
  assert.equal(result.status, 1);

  for (const msg of [
    'nonempty Baseline',
    'Check status and Branch',
    'Expected status Proposed',
    'Expected P0',
    'Expected one row',
    'Unchecked completed task',
    'Archive requires Summary',
    'unique ADR number',
    'Add record',
    'Link decision evidence',
    'Missing ADR status',
  ]) {
    assert.ok(result.stderr.includes(msg), result.stderr);
  }
});
