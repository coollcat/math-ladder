#!/usr/bin/env node
// Only validates the review protocol and its connection to the current lesson bytes.
// The evidence itself remains the responsibility of the named human/agent reviewer.
import fs from 'node:fs';
import path from 'node:path';
import { createHash, randomBytes } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PROJECT_ROOT = fileURLToPath(new URL('../../', import.meta.url));
const REVIEWS_DIR = 'scripts/knowledge-audit/reviews';
const OUTPUT_DIR = 'static/knowledge-review';
const REVIEW_STATUSES = ['verified', 'needs_correction', 'needs_verification'];
const ALL_STATUSES = [...REVIEW_STATUSES, 'stale', 'unreviewed'];
const CHECK_KINDS = ['calculation', 'code', 'source', 'counterexample'];
const RECORD_KEYS = [
  'file', 'lesson_id', 'sha256', 'reviewed_at', 'status', 'summary',
  'checked_claims', 'sources', 'checks', 'issues',
];

function requireThat(condition, message) {
  if (!condition) throw new Error(message);
}

function objectWithKeys(value, keys, label) {
  requireThat(value !== null && typeof value === 'object' && !Array.isArray(value), `${label}: expected an object`);
  for (const key of keys) {
    requireThat(Object.hasOwn(value, key), `${label}: missing ${key}`);
  }
  for (const key of Object.keys(value)) {
    requireThat(keys.includes(key), `${label}: unknown field ${key}`);
  }
}

function nonemptyText(value, label) {
  requireThat(typeof value === 'string' && value.trim().length > 0, `${label}: expected nonempty text`);
  requireThat(!value.includes('\0'), `${label}: NUL is not allowed`);
}

function arrayOf(value, label, validate, minimum = 0) {
  requireThat(Array.isArray(value) && value.length >= minimum, `${label}: expected an array with at least ${minimum} item(s)`);
  value.forEach((item, index) => validate(item, `${label}[${index}]`));
}

function inside(root, relative) {
  const absolute = path.resolve(root, relative);
  const back = path.relative(root, absolute);
  requireThat(back !== '..' && !back.startsWith(`..${path.sep}`) && !path.isAbsolute(back), `Path escapes project root: ${relative}`);
  return absolute;
}

function statIfPresent(absolute) {
  try {
    return fs.lstatSync(absolute);
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

function safePath(root, relative) {
  const absolute = inside(root, relative);
  let current = root;
  for (const segment of path.relative(root, absolute).split(path.sep).filter(Boolean)) {
    current = path.join(current, segment);
    requireThat(!statIfPresent(current)?.isSymbolicLink(), `Symbolic links are not allowed: ${relative}`);
  }
  return absolute;
}

function walk(root, relative, { optional = false, skip = () => false } = {}) {
  const directory = safePath(root, relative);
  const stat = statIfPresent(directory);
  if (!stat && optional) return { files: [], directories: [] };
  requireThat(stat?.isDirectory(), `Expected directory: ${relative}`);
  const files = [];
  const directories = [];
  function visit(dir) {
    const entries = fs.readdirSync(inside(root, dir), { withFileTypes: true })
      .sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
    for (const entry of entries) {
      const rel = `${dir}/${entry.name}`;
      if (skip(rel, entry)) continue;
      requireThat(!entry.isSymbolicLink(), `Symbolic links are not allowed: ${rel}`);
      if (entry.isDirectory()) {
        directories.push(rel);
        visit(rel);
      } else {
        requireThat(entry.isFile(), `Expected a regular file: ${rel}`);
        files.push(rel);
      }
    }
  }
  visit(relative);
  return { files, directories };
}

function lessonId(value, label) {
  nonemptyText(value, label);
  requireThat(value === value.trim() && !/[\\\u0000-\u001f\u007f]/u.test(value), `${label}: unsafe lesson_id`);
  const segments = value.split('/');
  requireThat(segments.every((part) => part && part === part.trim() && part !== '.' && part !== '..'), `${label}: unsafe lesson_id segments`);
  try {
    return `${segments.map((part) => encodeURIComponent(part)).join('/')}.json`;
  } catch {
    throw new Error(`${label}: invalid Unicode in lesson_id`);
  }
}

// The site stores lesson_id and draft as top-level scalar front matter. Parse only
// these fields, rejecting ambiguity rather than silently guessing a different ID.
function frontMatter(text, label) {
  const match = text.replace(/^\uFEFF/u, '').match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/u);
  requireThat(match, `${label}: missing front matter`);
  const values = {};
  for (const line of match[1].split(/\r?\n/u)) {
    const field = line.match(/^(lesson_id|draft):\s*(.*?)\s*$/u);
    if (!field) continue;
    const [, key, raw] = field;
    requireThat(!Object.hasOwn(values, key), `${label}: duplicate ${key} in front matter`);
    let value;
    if (raw.startsWith('"')) {
      const quoted = raw.match(/^("(?:[^"\\]|\\.)*")(?:\s+#.*)?$/u);
      requireThat(quoted, `${label}: invalid quoted ${key}`);
      try { value = JSON.parse(quoted[1]); } catch { throw new Error(`${label}: invalid quoted ${key}`); }
    } else if (raw.startsWith("'")) {
      const quoted = raw.match(/^'((?:[^']|'')*)'(?:\s+#.*)?$/u);
      requireThat(quoted, `${label}: invalid quoted ${key}`);
      value = quoted[1].replace(/''/gu, "'");
    } else {
      value = raw.replace(/\s+#.*$/u, '').trim();
      requireThat(value && !/^[|>[\]{}&*!]/u.test(value), `${label}: ${key} must be a plain or quoted scalar`);
    }
    values[key] = value;
  }
  return values;
}

function collectLessons(root) {
  const { files } = walk(root, 'docs', {
    skip: (rel) => rel === 'docs/intro.md'
      || /^docs\/17-[^/]+(?:\/|$)/u.test(rel)
      || /\/(?:index|999-references|COMPONENT_SPEC)\.md$/u.test(rel),
  });
  const byFile = new Map();
  const byId = new Map();
  for (const file of files.filter((name) => name.endsWith('.md'))) {
    const bytes = fs.readFileSync(safePath(root, file));
    const text = bytes.toString('utf8');
    const fm = frontMatter(text, file);
    if (fm.draft === 'true') continue;
    requireThat(fm.draft === undefined || fm.draft === 'false', `${file}: draft must be true or false`);
    const output = lessonId(fm.lesson_id, `${file}: lesson_id`);
    requireThat(!byId.has(fm.lesson_id), `Duplicate lesson_id ${fm.lesson_id}: ${byId.get(fm.lesson_id)?.file} and ${file}`);
    const lesson = {
      file,
      lesson_id: fm.lesson_id,
      sha256: createHash('sha256').update(bytes).digest('hex'),
      lines: text.split(/\r?\n/u),
      output,
    };
    byFile.set(file, lesson);
    byId.set(lesson.lesson_id, lesson);
  }
  requireThat(byFile.size > 0, 'No actual lessons found in docs/');
  return { byFile, byId };
}

function isoDate(value, label) {
  nonemptyText(value, label);
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d{1,9})?(Z|[+-]\d{2}:\d{2})$/u);
  requireThat(match, `${label}: expected an ISO8601 timestamp with timezone`);
  const [, y, m, d, hh, mm, ss, zone] = match;
  const year = Number(y);
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  requireThat(Number(m) >= 1 && Number(m) <= 12 && Number(d) >= 1 && Number(d) <= days[Number(m) - 1]
    && Number(hh) < 24 && Number(mm) < 60 && Number(ss) < 60
    && (zone === 'Z' || (Number(zone.slice(1, 3)) < 24 && Number(zone.slice(4)) < 60))
    && Number.isFinite(Date.parse(value)), `${label}: invalid calendar date or time`);
}

function source(value, label) {
  objectWithKeys(value, ['title', 'url', 'supports'], label);
  for (const key of ['title', 'url', 'supports']) nonemptyText(value[key], `${label}.${key}`);
  requireThat(value.url === value.url.trim() && !/[\s\u0000-\u001f\u007f]/u.test(value.url), `${label}.url: invalid URL`);
  let url;
  try { url = new URL(value.url); } catch { throw new Error(`${label}.url: invalid URL`); }
  requireThat(/^https?:\/\//u.test(value.url) && ['http:', 'https:'].includes(url.protocol)
    && url.hostname && !url.username && !url.password, `${label}.url: only absolute HTTP(S) URLs without credentials are allowed`);
}

function check(value, label) {
  objectWithKeys(value, ['kind', 'description', 'result'], label);
  requireThat(CHECK_KINDS.includes(value.kind), `${label}.kind: invalid check kind`);
  nonemptyText(value.description, `${label}.description`);
  nonemptyText(value.result, `${label}.result`);
}

function issue(value, label, lesson, current) {
  objectWithKeys(value, ['severity', 'line', 'claim', 'reason', 'suggestion'], label);
  requireThat(['error', 'warning'].includes(value.severity), `${label}.severity: invalid severity`);
  requireThat(Number.isSafeInteger(value.line) && value.line > 0, `${label}.line: expected a positive line number`);
  for (const key of ['claim', 'reason', 'suggestion']) nonemptyText(value[key], `${label}.${key}`);
  // Stale records refer to historical bytes, so their quotes cannot be checked
  // against today's lesson. Their historical issues remain visible as stale.
  if (current) {
    const quoted = value.claim.replace(/\r\n/gu, '\n');
    const excerpt = lesson.lines.slice(value.line - 1, value.line - 1 + quoted.split('\n').length).join('\n');
    requireThat(value.line <= lesson.lines.length && excerpt.includes(quoted), `${label}: claim does not match the lesson at line ${value.line}`);
  }
}

function collectReviews(root, lessons) {
  const records = new Map();
  const seenFiles = new Map();
  const reviewFiles = walk(root, REVIEWS_DIR, { optional: true }).files.filter((name) => name.endsWith('.json'));
  for (const file of reviewFiles) {
    let document;
    try { document = JSON.parse(fs.readFileSync(safePath(root, file), 'utf8')); } catch (error) {
      throw new Error(`${file}: cannot read review JSON: ${error.message}`);
    }
    objectWithKeys(document, ['schema_version', 'reviewer', 'scope', 'reviews'], file);
    requireThat(document.schema_version === 1, `${file}: unsupported schema_version`);
    nonemptyText(document.reviewer, `${file}.reviewer`);
    nonemptyText(document.scope, `${file}.scope`);
    arrayOf(document.reviews, `${file}.reviews`, (record, label) => {
      objectWithKeys(record, RECORD_KEYS, label);
      nonemptyText(record.file, `${label}.file`);
      requireThat(record.file.startsWith('docs/') && record.file.endsWith('.md')
        && !/[\\\u0000-\u001f\u007f]/u.test(record.file)
        && record.file.split('/').every((part) => part && part !== '.' && part !== '..')
        && path.posix.normalize(record.file) === record.file, `${label}.file: unsafe lesson file path`);
      safePath(root, record.file);
      lessonId(record.lesson_id, `${label}.lesson_id`);
      const lesson = lessons.byFile.get(record.file);
      requireThat(lesson, `${label}.file: not an actual lesson: ${record.file}`);
      requireThat(record.lesson_id === lesson.lesson_id, `${label}: lesson_id does not match ${record.file}`);
      requireThat(!records.has(record.lesson_id) && !seenFiles.has(record.file), `${label}: duplicate review for ${record.lesson_id} (previous: ${seenFiles.get(record.file)})`);
      requireThat(typeof record.sha256 === 'string' && /^[a-f0-9]{64}$/u.test(record.sha256), `${label}.sha256: expected 64 lowercase hexadecimal digits`);
      isoDate(record.reviewed_at, `${label}.reviewed_at`);
      requireThat(REVIEW_STATUSES.includes(record.status), `${label}.status: invalid review status`);
      nonemptyText(record.summary, `${label}.summary`);
      arrayOf(record.checked_claims, `${label}.checked_claims`, nonemptyText, 1);
      arrayOf(record.sources, `${label}.sources`, source, 1);
      arrayOf(record.checks, `${label}.checks`, check, 1);
      arrayOf(record.issues, `${label}.issues`, (item, itemLabel) => issue(item, itemLabel, lesson, record.sha256 === lesson.sha256));
      const errors = record.issues.filter((item) => item.severity === 'error');
      requireThat(record.status !== 'verified' || record.issues.length === 0, `${label}: verified must have no unresolved issues`);
      requireThat(record.status !== 'needs_correction' || errors.length > 0, `${label}: needs_correction requires an error issue`);
      requireThat(errors.length === 0 || record.status === 'needs_correction', `${label}: error issues require needs_correction`);
      records.set(record.lesson_id, { record, reviewer: document.reviewer, review_file: file });
      seenFiles.set(record.file, file);
    });
  }
  return { records, reviewFiles };
}

function emptyCounts(statuses) {
  return Object.fromEntries(statuses.map((status) => [status, 0]));
}

function buildOutputs(lessons, reviews) {
  const outputs = new Map();
  const counts = emptyCounts(ALL_STATUSES);
  const recordedCounts = emptyCounts(REVIEW_STATUSES);
  const lessonSummaries = [];
  const issues = [];
  const encodeJson = (value) => `${JSON.stringify(value, null, 2)}\n`;
  for (const lesson of lessons.byFile.values()) {
    const reviewed = reviews.records.get(lesson.lesson_id);
    const record = reviewed?.record;
    const status = !record ? 'unreviewed' : record.sha256 === lesson.sha256 ? record.status : 'stale';
    const output = {
      schema_version: 1,
      lesson_id: lesson.lesson_id,
      file: lesson.file,
      status,
      reviewed_at: record?.reviewed_at ?? null,
      summary: record?.summary ?? '尚无本课审查记录。',
      checked_claims: record?.checked_claims ?? [],
      sources: record?.sources ?? [],
      checks: record?.checks ?? [],
      issues: record?.issues ?? [],
    };
    requireThat(lesson.output !== 'summary.json' && !outputs.has(lesson.output), `Output path collision for ${lesson.lesson_id}`);
    outputs.set(lesson.output, encodeJson(output));
    counts[status]++;
    if (record) recordedCounts[record.status]++;
    const provenance = {
      lesson_id: lesson.lesson_id,
      file: lesson.file,
      status,
      review_status: record?.status ?? null,
      reviewer: reviewed?.reviewer ?? null,
      review_file: reviewed?.review_file ?? null,
    };
    lessonSummaries.push({
      ...provenance,
      sha256: lesson.sha256,
      reviewed_sha256: record?.sha256 ?? null,
      reviewed_at: output.reviewed_at,
      summary: output.summary,
      issue_count: output.issues.length,
    });
    issues.push(...output.issues.map((item) => ({ ...provenance, ...item })));
  }
  const total = lessons.byFile.size;
  const reviewed = reviews.records.size;
  const current = reviewed - counts.stale;
  const summary = {
    schema_version: 1,
    total_lessons: total,
    reviewed_lessons: reviewed,
    current_reviews: current,
    counts,
    recorded_counts: recordedCounts,
    coverage: {
      reviewed_ratio: reviewed / total,
      current_ratio: current / total,
      verified_ratio: counts.verified / total,
    },
    review_files: reviews.reviewFiles,
    issues,
    lessons: lessonSummaries,
  };
  outputs.set('summary.json', encodeJson(summary));
  // A lesson ID ending in .json can otherwise make a file also be a parent
  // directory of another lesson's output. Check the complete plan before writes.
  for (const name of outputs.keys()) {
    const parts = name.split('/');
    for (let length = 1; length < parts.length; length++) {
      requireThat(!outputs.has(parts.slice(0, length).join('/')), `Output file/directory collision: ${name}`);
    }
  }
  return { outputs, summary };
}

export function generateKnowledgeReviews({ rootDir = PROJECT_ROOT, check: checkOnly = false } = {}) {
  const root = fs.realpathSync(rootDir);
  const lessons = collectLessons(root);
  const reviews = collectReviews(root, lessons);
  const { outputs, summary } = buildOutputs(lessons, reviews);
  const previous = walk(root, OUTPUT_DIR, { optional: true });
  for (const file of previous.files) {
    requireThat(file.endsWith('.json'), `Unexpected non-JSON file in generated directory: ${file}`);
  }
  const actual = new Map(previous.files.map((file) => [file.slice(OUTPUT_DIR.length + 1), file]));
  const missing = [];
  const changed = [];
  for (const [name, content] of outputs) {
    safePath(root, `${OUTPUT_DIR}/${name}`);
    if (!actual.has(name)) missing.push(name);
    else if (fs.readFileSync(safePath(root, actual.get(name)), 'utf8') !== content) changed.push(name);
  }
  const extra = [...actual.keys()].filter((name) => !outputs.has(name));
  const differences = { missing, changed, extra };
  if (checkOnly) {
    const details = Object.entries(differences).filter(([, names]) => names.length)
      .map(([kind, names]) => `${kind} (${names.length}): ${names.slice(0, 8).join(', ')}${names.length > 8 ? ', …' : ''}`);
    requireThat(details.length === 0, `Knowledge review output is out of sync; run npm run gen:knowledge-review\n${details.join('\n')}`);
    return { summary, differences, written: 0 };
  }

  // Validation and path inspection above finish before touching any artifacts.
  for (const name of extra) fs.unlinkSync(safePath(root, `${OUTPUT_DIR}/${name}`));
  for (const directory of previous.directories.sort((a, b) => b.length - a.length)) {
    const absolute = safePath(root, directory);
    if (fs.readdirSync(absolute).length === 0) fs.rmdirSync(absolute);
  }
  for (const name of [...missing, ...changed]) {
    const target = safePath(root, `${OUTPUT_DIR}/${name}`);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    const temporary = safePath(root, `${OUTPUT_DIR}/${name}.${process.pid}-${randomBytes(6).toString('hex')}.tmp`);
    try {
      fs.writeFileSync(temporary, outputs.get(name), { encoding: 'utf8', flag: 'wx' });
      fs.renameSync(temporary, safePath(root, `${OUTPUT_DIR}/${name}`));
    } finally {
      if (statIfPresent(temporary)) fs.unlinkSync(safePath(root, path.relative(root, temporary)));
    }
  }
  return { summary, differences, written: missing.length + changed.length };
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  try {
    const args = process.argv.slice(2);
    requireThat(args.length <= 1 && args.every((arg) => arg === '--check'), 'Usage: node scripts/knowledge-audit/generate.mjs [--check]');
    const { summary } = generateKnowledgeReviews({ check: args.includes('--check') });
    console.log(`${args.includes('--check') ? 'Checked' : 'Generated'} knowledge reviews: ${summary.total_lessons} lessons; `
      + `${summary.current_reviews} current / ${summary.reviewed_lessons} recorded; `
      + ALL_STATUSES.map((status) => `${status}=${summary.counts[status]}`).join(', '));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
