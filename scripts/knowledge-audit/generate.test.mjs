import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { generateKnowledgeReviews } from './generate.mjs';

const FILE = 'docs/01-test/10-lesson.md';
const ID = 'test/lesson';
const OUT = 'static/knowledge-review';
const REVIEW = 'scripts/knowledge-audit/reviews/test.json';
const TEXT = '---\ntitle: 测试课程\nlesson_id: test/lesson\n---\n\n# 定义\n精确引文：1 + 1 = 2。\n';

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ml-knowledge-audit-test-'));
  t.after(() => {
    assert.ok(path.resolve(root).startsWith(path.join(os.tmpdir(), 'ml-knowledge-audit-test-')));
    fs.rmSync(root, { recursive: true, force: true });
  });
  const write = (file, text) => {
    const target = path.resolve(root, file);
    assert.ok(target.startsWith(`${root}${path.sep}`));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, text);
  };
  write(FILE, TEXT);
  const record = ({ file = FILE, lesson_id = ID, ...changes } = {}) => ({
    file,
    lesson_id,
    sha256: createHash('sha256').update(fs.readFileSync(path.join(root, file))).digest('hex'),
    sources: [{ title: '大学教材', url: 'https://example.edu/math#addition', supports: '加法定义' }],
    issues: [problem()],
    ...changes,
  });
  const review = (records = [record()], top = {}) => {
    write(REVIEW, JSON.stringify({ schema_version: 1, reviewer: '测试审查员', scope: '01', reviews: records, ...top }));
  };
  const read = (name = `${ID}.json`) => JSON.parse(fs.readFileSync(path.join(root, OUT, name), 'utf8'));
  const run = (options = {}) => generateKnowledgeReviews({ rootDir: root, ...options });
  return { root, write, record, review, read, run };
}

function problem(changes = {}) {
  return { severity: 'error', line: 7, claim: '1 + 1 = 2', reason: '用于测试错误的依据。', suggestion: '重新核对。', ...changes };
}

test('only lessons with problem records get artifacts', (t) => {
  const f = fixture(t);
  f.write('docs/01-test/20-unreviewed.md', TEXT.replace(ID, 'test/unreviewed'));
  for (const file of ['docs/intro.md', 'docs/01-test/index.md', 'docs/01-test/999-references.md', 'docs/01-test/COMPONENT_SPEC.md', 'docs/17-what-next/10-guide.md']) {
    f.write(file, 'Guide without lesson front matter');
  }
  f.write('docs/01-test/30-draft.md', '---\ndraft: true\n---\nDraft');
  f.review();
  const { summary } = f.run();
  assert.equal(summary.total_lessons, 2);
  assert.equal(summary.lessons_with_issues, 1);
  assert.equal(summary.issues.length, 1);
  assert.equal(summary.issues[0].lesson_id, ID);
  assert.equal(summary.issues[0].severity, 'error');
  assert.deepEqual(Object.keys(f.read()), ['schema_version', 'lesson_id', 'file', 'sources', 'issues']);
  assert.equal(fs.existsSync(path.join(f.root, OUT, 'test/unreviewed.json')), false);
  assert.equal(f.run().written, 0);
  assert.equal(f.run({ check: true }).written, 0);
});

test('a missing reviews directory is valid and does not invent records', (t) => {
  const f = fixture(t);
  const result = f.run();
  assert.equal(result.summary.lessons_with_issues, 0);
  assert.deepEqual(result.summary.issues, []);
  assert.equal(fs.existsSync(path.join(f.root, OUT, `${ID}.json`)), false);
  assert.deepEqual(f.read('summary.json'), {
    schema_version: 1, total_lessons: 1, lessons_with_issues: 0, issues: [],
  });
});

test('raw-byte hash changes drop outdated records, including BOM and CRLF', (t) => {
  const f = fixture(t);
  f.write(FILE, `\uFEFF${TEXT.replace(/\n/g, '\r\n')}`);
  f.review();
  f.run();
  assert.equal(f.read().issues.length, 1);
  f.write(FILE, `\uFEFF${TEXT.replace(/\n/g, '\r\n')}\r\n`);
  assert.throws(() => f.run({ check: true }), /out of sync/);
  const result = f.run();
  assert.equal(fs.existsSync(path.join(f.root, OUT, `${ID}.json`)), false);
  assert.equal(result.summary.lessons_with_issues, 0);
  assert.equal(result.skippedOutdated, 1);
});

const invalidRecords = [
  ['status field', (r) => { r.status = 'verified'; }, /unknown field status/],
  ['summary field', (r) => { r.summary = '已读全文。'; }, /unknown field summary/],
  ['empty issue list', (r) => { r.issues = []; }, /at least one problem/],
  ['empty sources', (r) => { r.sources = []; }, /sources/],
  ['source missing support', (r) => { delete r.sources[0].supports; }, /supports/],
  ['unsafe source protocol', (r) => { r.sources[0].url = 'javascript:alert(1)'; }, /HTTP/],
  ['relative source URL', (r) => { r.sources[0].url = '/source'; }, /invalid URL/],
  ['URL credentials', (r) => { r.sources[0].url = 'https://user:secret@example.edu/'; }, /credentials/],
  ['invalid SHA256', (r) => { r.sha256 = 'ABC'; }, /sha256/],
  ['invalid issue severity', (r) => { r.issues = [problem({ severity: 'critical' })]; }, /severity/],
  ['noninteger issue line', (r) => { r.issues = [problem({ line: 7.5 })]; }, /line number/],
  ['wrong quote or line', (r) => { r.issues = [problem({ line: 6 })]; }, /claim does not match/],
  ['wrong lesson identity', (r) => { r.lesson_id = 'test/other'; }, /does not match/],
  ['case-mismatched lesson identity', (r) => { r.lesson_id = 'test/Lesson'; }, /does not match/],
  ['case-mismatched lesson file', (r) => { r.file = 'docs/01-test/10-Lesson.md'; }, /not an actual lesson/],
  ['path traversal', (r) => { r.file = 'docs/../secret.md'; }, /unsafe lesson file path/],
  ['absolute path', (r) => { r.file = '/tmp/secret.md'; }, /unsafe lesson file path/],
  ['backslash path', (r) => { r.file = 'docs\\01-test\\10-lesson.md'; }, /unsafe lesson file path/],
  ['noncanonical path', (r) => { r.file = 'docs//01-test/10-lesson.md'; }, /unsafe lesson file path/],
  ['unknown lesson file', (r) => { r.file = 'docs/01-test/absent.md'; }, /not an actual lesson/],
];
for (const [name, mutate, error] of invalidRecords) {
  test(`reject ${name} before modifying existing artifacts`, (t) => {
    const f = fixture(t);
    f.review();
    f.run();
    const previous = fs.readFileSync(path.join(f.root, OUT, `${ID}.json`), 'utf8');
    const record = f.record();
    mutate(record);
    f.review([record]);
    assert.throws(() => f.run(), error);
    assert.equal(fs.readFileSync(path.join(f.root, OUT, `${ID}.json`), 'utf8'), previous);
  });
}

test('malformed or incompatible review documents fail before creating output', (t) => {
  const f = fixture(t);
  f.write(REVIEW, '{');
  assert.throws(() => f.run(), /cannot read review JSON/);
  f.review([], { schema_version: 2 });
  assert.throws(() => f.run(), /schema_version/);
  f.review([], { reviewer: '' });
  assert.throws(() => f.run(), /reviewer/);
  assert.equal(fs.existsSync(path.join(f.root, OUT)), false);
});

test('duplicate reviews within or across source files are rejected', (t) => {
  const f = fixture(t);
  f.review([f.record(), f.record()]);
  assert.throws(() => f.run(), /duplicate review/);
  f.review();
  f.write('scripts/knowledge-audit/reviews/duplicate.json', fs.readFileSync(path.join(f.root, REVIEW), 'utf8'));
  assert.throws(() => f.run(), /duplicate review/);
});

test('duplicate or ambiguous lesson identities are rejected', (t) => {
  const f = fixture(t);
  f.write('docs/01-test/20-duplicate.md', TEXT);
  assert.throws(() => f.run(), /Duplicate lesson_id/);
  f.write('docs/01-test/20-duplicate.md', TEXT.replace(`lesson_id: ${ID}`, `lesson_id: test/other\nlesson_id: test/second`));
  assert.throws(() => f.run(), /duplicate lesson_id in front matter/);
});

test('output names encode each lesson ID segment', (t) => {
  const f = fixture(t);
  const id = '数学/边界 + 单位';
  f.write(FILE, TEXT.replace(ID, `"${id}" # a YAML comment`));
  f.review([f.record({ lesson_id: id })]);
  f.run();
  assert.equal(f.read(`${id.split('/').map(encodeURIComponent).join('/')}.json`).lesson_id, id);
});

for (const id of ['../escape', 'test/../escape', 'test//escape', '/absolute', 'test\\escape', 'summary']) {
  test(`unsafe or reserved lesson ID is rejected: ${id}`, (t) => {
    const f = fixture(t);
    f.write(FILE, TEXT.replace(ID, `'${id}'`));
    f.review([f.record({ lesson_id: id })]);
    assert.throws(() => f.run(), /unsafe lesson_id|Output path collision/);
    assert.equal(fs.existsSync(path.join(f.root, OUT)), false);
  });
}

test('file/directory output collisions are rejected before writing', (t) => {
  const f = fixture(t);
  f.write(FILE, TEXT.replace(ID, 'test'));
  const other = 'docs/01-test/20-other.md';
  f.write(other, TEXT.replace(ID, 'test.json/other'));
  f.review([f.record({ lesson_id: 'test' }), f.record({ file: other, lesson_id: 'test.json/other' })]);
  assert.throws(() => f.run(), /file\/directory collision/);
});

test('input and output symbolic links cannot escape the project', (t) => {
  const f = fixture(t);
  const outside = path.join(f.root, 'outside');
  fs.mkdirSync(outside);
  fs.symlinkSync(outside, path.join(f.root, 'docs', 'linked'));
  assert.throws(() => f.run(), /Symbolic links/);
  fs.unlinkSync(path.join(f.root, 'docs', 'linked'));
  fs.mkdirSync(path.join(f.root, 'static'));
  fs.symlinkSync(outside, path.join(f.root, OUT));
  assert.throws(() => f.run(), /Symbolic links/);
  assert.deepEqual(fs.readdirSync(outside), []);
});

test('--check detects missing, changed and orphan artifacts without writing', (t) => {
  const f = fixture(t);
  assert.throws(() => f.run({ check: true }), /missing/);
  assert.equal(fs.existsSync(path.join(f.root, OUT)), false);
  f.review();
  f.run();
  f.write(`${OUT}/${ID}.json`, '{"issues":[]}\n');
  f.write(`${OUT}/orphan.json`, '{}\n');
  const summaryPath = path.join(f.root, OUT, 'summary.json');
  fs.unlinkSync(summaryPath);
  const snapshot = fs.readFileSync(path.join(f.root, OUT, `${ID}.json`), 'utf8');
  const mtime = fs.statSync(path.join(f.root, OUT, `${ID}.json`)).mtimeMs;
  assert.throws(() => f.run({ check: true }), /missing.*summary\.json[\s\S]*changed[\s\S]*extra.*orphan\.json/);
  assert.equal(fs.existsSync(summaryPath), false);
  assert.equal(fs.existsSync(path.join(f.root, OUT, 'orphan.json')), true);
  assert.equal(fs.readFileSync(path.join(f.root, OUT, `${ID}.json`), 'utf8'), snapshot);
  assert.equal(fs.statSync(path.join(f.root, OUT, `${ID}.json`)).mtimeMs, mtime);
  f.run();
  assert.equal(fs.existsSync(path.join(f.root, OUT, 'orphan.json')), false);
  assert.doesNotThrow(() => f.run({ check: true }));
});
