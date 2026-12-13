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
  const record = (changes = {}) => ({
    file: FILE,
    lesson_id: ID,
    sha256: createHash('sha256').update(fs.readFileSync(path.join(root, FILE))).digest('hex'),
    reviewed_at: '2026-12-11T10:30:00+08:00',
    status: 'verified',
    summary: '已读全文，核对加法定义；未验证页面交互。',
    checked_claims: ['1 + 1 = 2'],
    sources: [{ title: '大学教材', url: 'https://example.edu/math#addition', supports: '加法定义' }],
    checks: [{ kind: 'calculation', description: '计算两个单位之和', result: '1 + 1 = 2' }],
    issues: [],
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
  return { severity: 'error', line: 7, claim: '1 + 1 = 2', reason: '用于测试错误状态的依据。', suggestion: '重新核对。', ...changes };
}

test('all lessons get deterministic artifacts and coverage includes unreviewed lessons', (t) => {
  const f = fixture(t);
  f.write('docs/01-test/20-unreviewed.md', TEXT.replace(ID, 'test/unreviewed'));
  for (const file of ['docs/intro.md', 'docs/01-test/index.md', 'docs/01-test/999-references.md', 'docs/01-test/COMPONENT_SPEC.md', 'docs/17-what-next/10-guide.md']) {
    f.write(file, 'Guide without lesson front matter');
  }
  f.write('docs/01-test/30-draft.md', '---\ndraft: true\n---\nDraft');
  f.review();
  const { summary } = f.run();
  assert.equal(summary.total_lessons, 2);
  assert.equal(summary.reviewed_lessons, 1);
  assert.equal(summary.current_reviews, 1);
  assert.equal(summary.counts.verified, 1);
  assert.equal(summary.counts.unreviewed, 1);
  assert.deepEqual(summary.coverage, { reviewed_ratio: 0.5, current_ratio: 0.5, verified_ratio: 0.5 });
  assert.equal(f.read().status, 'verified');
  assert.equal(f.read('test/unreviewed.json').status, 'unreviewed');
  assert.deepEqual(Object.keys(f.read()), ['schema_version', 'lesson_id', 'file', 'status', 'reviewed_at', 'summary', 'checked_claims', 'sources', 'checks', 'issues']);
  assert.equal(f.run().written, 0);
  assert.equal(f.run({ check: true }).written, 0);
});

test('a missing reviews directory is valid and does not invent evidence', (t) => {
  const f = fixture(t);
  assert.equal(f.run().summary.current_reviews, 0);
  assert.deepEqual(f.read(), {
    schema_version: 1, lesson_id: ID, file: FILE, status: 'unreviewed', reviewed_at: null,
    summary: '尚无本课审查记录。', checked_claims: [], sources: [], checks: [], issues: [],
  });
});

test('raw-byte hash changes invalidate green status, including BOM and CRLF', (t) => {
  const f = fixture(t);
  f.write(FILE, `\uFEFF${TEXT.replace(/\n/g, '\r\n')}`);
  f.review();
  f.run();
  assert.equal(f.read().status, 'verified');
  f.write(FILE, `\uFEFF${TEXT.replace(/\n/g, '\r\n')}\r\n`);
  assert.throws(() => f.run({ check: true }), /out of sync/);
  const { summary } = f.run();
  assert.equal(f.read().status, 'stale');
  assert.equal(summary.counts.verified, 0);
  assert.equal(summary.counts.stale, 1);
  assert.equal(summary.recorded_counts.verified, 1);
  assert.equal(summary.current_reviews, 0);
  assert.equal(summary.reviewed_lessons, 1);
  assert.equal(summary.coverage.verified_ratio, 0);
  assert.equal(summary.coverage.current_ratio, 0);
});

test('current issues are listed with provenance; stale issues retain historical evidence', (t) => {
  const f = fixture(t);
  f.review([f.record({ status: 'needs_correction', issues: [problem()] })]);
  let { summary } = f.run();
  assert.equal(summary.counts.needs_correction, 1);
  assert.equal(summary.issues[0].lesson_id, ID);
  assert.equal(summary.issues[0].review_file, REVIEW);
  assert.equal(summary.issues[0].status, 'needs_correction');
  f.write(FILE, TEXT.replace('1 + 1 = 2', '2 + 2 = 4'));
  ({ summary } = f.run());
  assert.equal(summary.issues[0].status, 'stale');
  assert.equal(summary.issues[0].review_status, 'needs_correction');
  assert.equal(f.read().issues[0].claim, '1 + 1 = 2');
});

test('needs_verification preserves its specific limits', (t) => {
  const f = fixture(t);
  f.review([f.record({ status: 'needs_verification', summary: '定义已核对；仍待核实测验答案。', issues: [problem({ severity: 'warning' })] })]);
  assert.equal(f.run().summary.counts.needs_verification, 1);
  assert.match(f.read().summary, /仍待核实测验答案/);
});

const invalidRecords = [
  ['unknown field', (r) => { r.checked_claim = r.checked_claims; }, /unknown field/],
  ['missing evidence field', (r) => { delete r.checks; }, /missing checks/],
  ['empty checked claims', (r) => { r.checked_claims = []; }, /checked_claims/],
  ['empty sources', (r) => { r.sources = []; }, /sources/],
  ['empty checks', (r) => { r.checks = []; }, /checks/],
  ['blank check result', (r) => { r.checks[0].result = ' '; }, /result/],
  ['unknown check kind', (r) => { r.checks[0].kind = 'passed'; }, /check kind/],
  ['source missing support', (r) => { delete r.sources[0].supports; }, /supports/],
  ['unsafe source protocol', (r) => { r.sources[0].url = 'javascript:alert(1)'; }, /HTTP/],
  ['relative source URL', (r) => { r.sources[0].url = '/source'; }, /invalid URL/],
  ['URL credentials', (r) => { r.sources[0].url = 'https://user:secret@example.edu/'; }, /credentials/],
  ['invalid SHA256', (r) => { r.sha256 = 'ABC'; }, /sha256/],
  ['invalid timestamp', (r) => { r.reviewed_at = '2026-02-30T00:00:00Z'; }, /calendar/],
  ['timestamp without timezone', (r) => { r.reviewed_at = '2026-12-11T00:00:00'; }, /ISO8601/],
  ['generated-only status', (r) => { r.status = 'stale'; }, /status/],
  ['verified with unresolved issue', (r) => { r.issues = [problem({ severity: 'warning' })]; }, /no unresolved issues/],
  ['correction without error', (r) => { r.status = 'needs_correction'; }, /requires an error/],
  ['error mislabeled as pending', (r) => { r.status = 'needs_verification'; r.issues = [problem()]; }, /error issues require/],
  ['invalid issue severity', (r) => { r.status = 'needs_correction'; r.issues = [problem({ severity: 'critical' })]; }, /severity/],
  ['noninteger issue line', (r) => { r.status = 'needs_correction'; r.issues = [problem({ line: 7.5 })]; }, /line number/],
  ['wrong quote or line', (r) => { r.status = 'needs_correction'; r.issues = [problem({ line: 6 })]; }, /claim does not match/],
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
  f.run();
  assert.equal(f.read(`${id.split('/').map(encodeURIComponent).join('/')}.json`).lesson_id, id);
});

for (const id of ['../escape', 'test/../escape', 'test//escape', '/absolute', 'test\\escape', 'summary']) {
  test(`unsafe or reserved lesson ID is rejected: ${id}`, (t) => {
    const f = fixture(t);
    f.write(FILE, TEXT.replace(ID, `'${id}'`));
    assert.throws(() => f.run(), /unsafe lesson_id|Output path collision/);
    assert.equal(fs.existsSync(path.join(f.root, OUT)), false);
  });
}

test('file/directory output collisions are rejected before writing', (t) => {
  const f = fixture(t);
  f.write(FILE, TEXT.replace(ID, 'test'));
  f.write('docs/01-test/20-other.md', TEXT.replace(ID, 'test.json/other'));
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
  f.write(`${OUT}/${ID}.json`, '{"status":"verified"}\n');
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
