import process from 'node:process';
import console from 'node:console';
import { createHash } from 'node:crypto';

import {
  existsSync,
  globSync,
  mkdirSync,
  readFileSync,
  renameSync,
  statSync,
  writeFileSync,
} from 'node:fs';

import { dirname, join } from 'node:path';

const archive = 'originals';
const cache = '.image-cache/photos.json';
const maxSide = 2048;
const quality = 92;

interface ImageCacheEntry {
  input: string;
  output: string;
  digest: string;
}

type ImageCache = Record<string, ImageCacheEntry>;

function stamp(path: string): string {
  const { size, mtimeMs, ctimeMs } = statSync(path);
  return [size, mtimeMs, ctimeMs].join(':');
}

function hash(data: Buffer): string {
  return createHash('sha256').update(data).digest('hex');
}

function save(path: string, data: Buffer | string): void {
  mkdirSync(dirname(path), { recursive: true });
  const temp = path + '.' + process.pid + '.tmp';
  writeFileSync(temp, data, { flag: 'wx' });
  renameSync(temp, path);
}

async function prepare(): Promise<void> {
  if (!existsSync(archive)) {
    return;
  }

  const previous: ImageCache = existsSync(cache)
    ? JSON.parse(readFileSync(cache, 'utf8'))
    : {};

  const records: ImageCache = {};
  let changed = 0;
  let sharp: typeof import('sharp').default | undefined;

  for (const file of globSync('**/*', { cwd: archive })) {
    if (!/\.jpe?g$/i.test(file)) {
      continue;
    }

    const source = join(archive, file);
    const target = join('src/content', file);
    const input = [maxSide, quality, stamp(source)].join(':');
    const output = existsSync(target) ? stamp(target) : null;
    const last = previous[file];

    if (last?.input === input && last.output === output) {
      records[file] = last;
      continue;
    }

    sharp ??= (await import('sharp')).default;
    const original = readFileSync(source);
    const image = sharp(original);
    const { width, height, orientation } = await image.metadata();

    const prepared =
      Math.max(width, height) <= maxSide && (!orientation || orientation === 1)
        ? original
        : await image
            .autoOrient()
            .resize(maxSide, maxSide, {
              fit: 'inside',
              withoutEnlargement: true,
            })
            .jpeg({ quality, chromaSubsampling: '4:4:4' })
            .toBuffer();

    const current = output && hash(readFileSync(target));
    const digest = hash(prepared);

    if (current !== digest) {
      if (current && current !== last?.digest && current !== hash(original)) {
        throw new Error(
          'Photo already exists with different content: ' + target,
        );
      }

      save(target, prepared);
      changed++;
    }

    records[file] = { input, output: stamp(target), digest };
  }

  if (JSON.stringify(previous) !== JSON.stringify(records)) {
    save(cache, JSON.stringify(records, null, 2));
  }

  console.log('Photos updated:', changed);
}

await prepare();
