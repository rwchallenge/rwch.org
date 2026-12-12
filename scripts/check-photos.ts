import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';
import sharp from 'sharp';

const tracked = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' });

for (const path of tracked.split('\0')) {
  assert.doesNotMatch(path, /^(originals|\.image-cache)\//i);

  if (!/\.jpe?g$/i.test(path)) {
    continue;
  }

  const hint = `${path}: prepare the photo with npm run images before committing`;
  assert.ok(statSync(path).size <= 3 * 1024 * 1024, hint);
  const { width, height } = await sharp(path).metadata();
  assert.ok(Math.max(width, height) <= 2048, hint);
}
