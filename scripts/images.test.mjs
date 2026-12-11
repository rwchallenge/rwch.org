import process from 'node:process';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';

import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { URL, fileURLToPath } from 'node:url';
import sharp from 'sharp';

const script = fileURLToPath(new URL('./images.mjs', import.meta.url));

test('import is optional, incremental and protects local edits', async (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'rwch-images-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));

  const run = () =>
    spawnSync(process.execPath, [script], { cwd, encoding: 'utf8' });

  assert.equal(run().status, 0);
  const source = join(cwd, 'originals/teams/photo.jpg');
  const target = join(cwd, 'src/content/teams/photo.jpg');
  mkdirSync(join(cwd, 'originals/teams'), { recursive: true });

  const original = await sharp({
    create: { width: 2400, height: 1200, channels: 3, background: 'red' },
  })
    .withMetadata({ orientation: 6 })
    .jpeg()
    .toBuffer();

  writeFileSync(source, original);
  assert.equal(run().status, 0);
  assert.deepEqual(readFileSync(source), original);
  const { width, height } = await sharp(target).metadata();
  assert.deepEqual([width, height], [1024, 2048]);
  const modified = statSync(target).mtimeMs;
  assert.match(run().stdout, /updated: 0/);
  assert.equal(statSync(target).mtimeMs, modified);
  const small = await sharp(original).resize(50).jpeg().toBuffer();
  writeFileSync(source, small);
  assert.equal(run().status, 0);
  assert.deepEqual(readFileSync(target), small);
  writeFileSync(target, 'edited');
  assert.match(run().stderr, /different content/);
  assert.equal(readFileSync(target, 'utf8'), 'edited');
});
