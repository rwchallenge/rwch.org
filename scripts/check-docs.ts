import { execFileSync } from 'node:child_process';
import { lstatSync, readFileSync } from 'node:fs';
import { posix } from 'node:path';

const files = execFileSync(
  'git',
  ['ls-files', '-z', '--cached', '--others', '--exclude-standard'],
  { encoding: 'utf8' },
)
  .split('\0')
  .filter(Boolean);

const paths = new Set<string>();
const docs = new Map<string, string[]>();
const scripts = JSON.parse(readFileSync('package.json', 'utf8')).scripts;
const task = /^tasks\/(active|proposed|archive)\/([^/]+)\.md$/;
const decision = /^docs\/decisions\/(?!README\.md$)([^/]+)\.md$/;

const privatePath =
  /^(?:originals|\.image-cache|node_modules|dist|\.astro|tasks\/active\/review-.*|\.env[^/]*)(?:\/|$)/i;

function error(file: string, line: number, message: string) {
  console.error(`${file}:${line}: ${message}`);
  process.exitCode = 1;
}

// Keep source line numbers while hiding literal Markdown examples.
function lines(file: string) {
  let fence = '';
  let opening = 0;
  let shell = false;

  const body = readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .map((line, i) => {
      if (fence) {
        if (line.trim().startsWith(fence) && /^(\x60+|~+)$/.test(line.trim())) {
          fence = '';
        }

        return shell && /^\s*npm\s/.test(line) ? line : '';
      }

      fence = line.match(/^ {0,3}(\x60{3,}|~{3,})/)?.[1] ?? '';

      if (fence) {
        opening = i + 1;
        shell = /^(sh|bash)$/.test(line.trim().slice(fence.length).trim());
      }

      return fence ? '' : line;
    });

  if (fence) {
    error(file, opening, 'Unclosed code fence');
  }

  return body;
}

for (const file of files) {
  if (
    (file !== '.env.example' && privatePath.test(file)) ||
    !lstatSync(file, { throwIfNoEntry: false })?.isFile()
  ) {
    continue;
  }

  paths.add(file);

  for (let dir = posix.dirname(file); dir !== '.'; dir = posix.dirname(dir)) {
    paths.add(dir);
  }

  if (
    /^(?:[^/]+|\.github\/pull_request_template|(?:docs|tasks)\/.+)\.md$/.test(
      file,
    )
  ) {
    docs.set(file, lines(file));
  }
}

function headings(body: string[]) {
  const ids = new Set<string>();

  for (const line of body) {
    const title = line.match(/^#{1,6}\s+(.+)/)?.[1];

    if (!title) {
      continue;
    }

    const base = title
      .toLowerCase()
      .trim()
      .replace(/[^\p{L}\p{M}\p{N}_ -]/gu, '')
      .replaceAll(' ', '-');

    let id = base;

    for (let n = 1; ids.has(id); n++) {
      id = `${base}-${n}`;
    }

    ids.add(id);
  }

  return ids;
}

const anchors = new Map(
  [...docs].map(([path, body]) => [path, headings(body)]),
);

const references = new Map<string, string[]>();

function checkLink(file: string, num: number, url: string) {
  if (/^(?:https?:|mailto:|\/\/)/i.test(url)) {
    return;
  }

  let path, anchor;

  try {
    const [raw, hash = ''] = url.split('#');
    path = decodeURIComponent(raw.split('?')[0]).replaceAll('\\', '/');
    anchor = decodeURIComponent(hash);
  } catch {
    error(file, num, 'Invalid escaping in ' + url);
    return;
  }

  const target = path
    ? posix.join(posix.dirname(file), path).replace(/\/$/, '')
    : file;

  if (path.startsWith('/') || !paths.has(target)) {
    error(file, num, 'Missing or non-relative target ' + url);
    return;
  }

  const links = references.get(file) ?? [];
  links.push(target);
  references.set(file, links);

  if (!anchor || anchors.get(target)?.has(anchor)) {
    return;
  }

  const range = anchor.match(/^L(\d+)(?:-L(\d+))?$/);

  if (
    range &&
    !target.endsWith('.md') &&
    lstatSync(target).isFile() &&
    (posix.basename(target) === 'Dockerfile' ||
      /\.(?:[cm]?[jt]sx?|astro|json|php|ya?ml|css)$/.test(target))
  ) {
    const start = Number(range[1]);
    const end = Number(range[2] ?? start);

    if (
      start > 0 &&
      end >= start &&
      end <= readFileSync(target, 'utf8').replace(/\n$/, '').split('\n').length
    ) {
      return;
    }
  }

  error(file, num, 'Unknown anchor or line range ' + url);
}

for (const [file, body] of docs) {
  body.forEach((line, i) => {
    const report = (msg: string) => error(file, i + 1, msg);

    if (
      /(?:\b[A-Za-z]:[\\/]|file:\/\/|(?:^|[\s(`])(?:~|\/Users|\/home|\/mnt|\/private|\/tmp)[\\/])/i.test(
        line,
      )
    ) {
      report('Replace machine-specific path with repository-relative guidance');
    }

    if (!file.startsWith('tasks/archive/')) {
      for (const [, name, alias] of line.matchAll(
        /\bnpm\s+(?:run(?:-script)?\s+([\w:-]+)|(test|start|stop|restart)\b)/g,
      )) {
        const script = name ?? alias;

        if (!Object.hasOwn(scripts, script)) {
          report('Unknown npm script ' + script);
        }
      }
    }

    const prose = line.replace(/`[^`]*`/g, '');

    for (const link of prose.matchAll(/\]\((?!(?:https?:|mailto:|\/\/))/gi)) {
      const match = prose
        .slice(link.index + 2)
        .match(/^(?:<([^<>]+)>|([^()\s]+))(?:\s+"[^"]*")?\)/);

      if (!match) {
        report('Invalid inline link. Encode spaces and parentheses in paths');
        continue;
      }

      const url = match[1] ?? match[2];
      checkLink(file, i + 1, url);
    }
  });
}

function taskField(file: string, body: string[], key: string, required = true) {
  const entries = body.flatMap((line, i) =>
    line.startsWith(key + ':')
      ? [{ value: line.slice(key.length + 1).trim(), line: i + 1 }]
      : [],
  );

  const field = entries[0] ?? { value: '', line: 1 };

  if (entries.length > 1 || (required && !field.value)) {
    error(file, entries[1]?.line ?? field.line, 'Expected one nonempty ' + key);
  }

  return field;
}

function checkTask(file: string, body: string[], folder: string) {
  const statusField = taskField(file, body, 'Status');
  const status = statusField.value;

  const archived = folder === 'archive';
  const proposed = folder === 'proposed';

  const section = archived
    ? 'Archive'
    : proposed
      ? 'Proposals'
      : 'Current work';

  if (archived && !/^\d{4}-\d{2}-\d{2}-.+\.md$/.test(posix.basename(file))) {
    error(file, 1, 'Archive filename must start with YYYY-MM-DD-');
  }

  const allowed = archived
    ? ['Completed', 'Cancelled']
    : proposed
      ? ['Proposed']
      : ['Active', 'Blocked', 'Review'];

  if (!allowed.includes(status)) {
    error(file, statusField.line, 'Expected status ' + allowed.join(' or '));
  }

  if (
    !body[0].startsWith('# ') ||
    body.filter((s) => s.startsWith('# ')).length !== 1
  ) {
    error(file, 1, 'Expected one task title');
  }

  if (folder === 'active') {
    taskField(file, body, 'Baseline');
  }

  const key = proposed ? 'Priority' : 'Branch';

  const field = taskField(file, body, key, !archived);

  if (proposed && !/^P[0-3]$/.test(field.value)) {
    error(file, field.line, 'Expected P0 to P3');
  }

  const index = 'tasks/README.md';

  const indexLines = docs.get(index) ?? [];

  const rows = indexLines
    .map((line, i) => ({ cells: line.split('|').map((c) => c.trim()), i }))
    .filter(({ cells }) => cells[3]?.includes('](' + file.slice(6) + ')'));

  if (rows.length !== 1) {
    error(index, 1, 'Expected one row for ' + file);
  }

  for (const { cells, i } of rows) {
    const heading = indexLines
      .slice(0, i)
      .findLast((line) => line.startsWith('## '));

    if (heading !== '## ' + section) {
      error(index, i + 1, 'Move row for ' + file + ' to ' + section);
    }

    if (
      cells[4] !== status ||
      ((!archived || field.value) && cells[2] !== field.value)
    ) {
      error(index, i + 1, 'Check status and ' + key + ' against ' + file);
    }
  }

  if (archived && !body.includes('## Summary')) {
    error(file, 1, 'Archive requires Summary');
  }

  if (status === 'Completed') {
    body.forEach((line, i) => {
      if (/^\s*[-*+] \[ \]/.test(line)) {
        error(file, i + 1, 'Unchecked completed task');
      }
    });
  }
}

const records = new Set<string>();

for (const [file, body] of docs) {
  const folder = file.match(task)?.[1];

  if (folder) {
    checkTask(file, body, folder);
  }

  if (!decision.test(file)) {
    continue;
  }

  const id = posix.basename(file).match(/^(\d{3})-/)?.[1];

  if (!id || records.has(id) || !body[0].startsWith('# ADR-' + id + ' ')) {
    error(file, 1, 'Expected unique ADR number matching filename');
  } else {
    records.add(id);
  }

  if (!references.get('docs/decisions/README.md')?.includes(file)) {
    error(file, 1, 'Add record to decision index');
  }

  if (!body.some((line) => /^Evidence: .*\]\(/.test(line))) {
    error(file, 1, 'Link decision evidence');
  }

  const status = taskField(file, body, 'Status');

  if (
    !/^(Proposed|Accepted|In use|Completed|Superseded)(?: |$)/.test(
      status.value,
    )
  ) {
    error(file, status.line, 'Missing ADR status or unsupported value');
  }
}

for (const [file, body] of docs) {
  body.forEach((line, i) => {
    for (const [, id] of line.matchAll(/\bADR-(\d+)\b/g)) {
      if (!records.has(id)) {
        error(file, i + 1, 'Unknown ADR-' + id);
      }
    }
  });
}

if (!process.exitCode) {
  console.log(`Checked ${docs.size} documentation files.`);
}
