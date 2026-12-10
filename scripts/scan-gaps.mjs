#!/usr/bin/env node
// 内容缺口扫描：按 LESSON_TEMPLATE 九段式与能力组件逐课统计缺口。
// 用法：node scripts/scan-gaps.mjs [docs目录] [--json[=out.json]]
//   —— 不传 docs 时默认 <仓库根>/docs；--json 单独用时把完整结果打到 stdout，
//      --json=out.json 时写入文件（人类可读汇总仍打印）。
// 口径与 _ai-workspace 的 coverage 审计一致：
//   课文件 = 章目录下除 index.md / 999-references.md / COMPONENT_SPEC.md 的 .md；
//   围栏按开启行计数（``` 与 ~~~ 都认，收尾围栏必须同字符且不短于开启行）；
//   章级能力统计包含该章全部 .md（含 index / 999-references）。
// 退出码恒为 0（这是报告工具，不是闸门）。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const jsonArg = argv.find((a) => a === '--json' || a.startsWith('--json='));
const dirArg = argv.find((a) => !a.startsWith('--'));
const DOCS = path.resolve(dirArg || path.join(ROOT, 'docs'));
const JSON_OUT = jsonArg ? (jsonArg.includes('=') ? jsonArg.slice(jsonArg.indexOf('=') + 1) : '') : null;
const JSON_STDOUT = jsonArg === '--json';

if (!fs.existsSync(DOCS)) {
  console.error('✗ docs 目录不存在：' + DOCS);
  process.exit(1);
}

const SKIP = new Set(['index.md', '999-references.md', 'COMPONENT_SPEC.md']);
const readLines = (f) => fs.readFileSync(f, 'utf8').split(/\r?\n/);
const rel = (f) => path.relative(ROOT, f).split(path.sep).join('/');

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'node_modules' || e.name.startsWith('.')) continue;
      walk(p, acc);
    } else acc.push(p);
  }
  return acc;
}

// ---- 围栏解析 --------------------------------------------------------------
const BT = String.fromCharCode(96);
function fenceInfo(line) {
  const t = line.trimStart();
  const ch = t[0];
  if (ch !== BT && ch !== '~') return null;
  let n = 0;
  while (t[n] === ch) n++;
  if (n < 3) return null;
  return { ch, n, info: t.slice(n).trim() };
}
function scanFences(lines) {
  const blocks = [];
  let open = null;
  lines.forEach((line, i) => {
    const f = fenceInfo(line);
    if (!open) {
      if (f) open = { ...f, start: i };
    } else if (f && f.ch === open.ch && f.n >= open.n && f.info === '') {
      blocks.push({ lang: (open.info.split(/\s+/)[0] || 'plain').toLowerCase(), info: open.info, start: open.start, end: i, content: lines.slice(open.start + 1, i) });
      open = null;
    }
  });
  if (open) blocks.push({ lang: (open.info.split(/\s+/)[0] || 'plain').toLowerCase(), info: open.info, start: open.start, end: lines.length, content: lines.slice(open.start + 1) });
  return blocks;
}

// ---- 九段式 -----------------------------------------------------------------
// 段号全站并不统一（同一章内一致），所以按关键词认段，不按编号。
const SECTIONS = [
  ['场景', /场景|开场钩子/],
  ['直觉', /直觉/],
  ['定义', /正式定义|定义/],
  ['例题', /例题/],
  ['实验', /实验/],
  ['误区', /误区/],
  ['练习', /练习/],
  ['选读', /选读/],
  ['下一站', /下一站/],
];
const SECTION_NAMES = SECTIONS.map(([n]) => n);

function lessonSections(lines, blocks) {
  const inFence = new Set();
  for (const b of blocks) for (let i = b.start; i <= Math.min(b.end, lines.length - 1); i++) inFence.add(i);
  const found = new Set();
  lines.forEach((line, i) => {
    if (inFence.has(i)) return;
    const h = line.match(/^#{2,4}\s+(.*)$/);
    if (h) for (const [name, re] of SECTIONS) if (re.test(h[1])) found.add(name);
    if (/^:::\s*warning\[常见误区\]/.test(line.trim())) found.add('误区');
    if (/<summary[^>]*>[^<]*选读/.test(line)) found.add('选读');
  });
  if (blocks.some((b) => b.lang === 'exercise')) found.add('练习');
  return found;
}

// ---- 首现注释线索（启发式，只作提示）----------------------------------------
// 对每课 python/py 代码里「第一次出现」的 import / def / class / 控制流关键字 /
// 受管内置函数调用，检查同一行是否有中文注释。校验器管不到这条写作纪律，
// 所以这里只给线索数，不当成硬错误。
const BUILTINS = new Set(['abs', 'sum', 'min', 'max', 'round', 'pow', 'divmod', 'len', 'range', 'sorted', 'enumerate', 'zip', 'map', 'filter', 'print']);
function firstCommentClues(codeLines) {
  const seen = new Set();
  let clues = 0;
  let hasComment = false;
  for (const line of codeLines) {
    const code = line.replace(/#.*$/, '');
    if (!code.trim()) continue;
    const hasCjkComment = /#.*[\u4e00-\u9fff]/.test(line);
    if (hasCjkComment) hasComment = true;
    const marks = [];
    for (const m of code.matchAll(/^\s*import\s+([A-Za-z_][\w.]*)/g)) marks.push('import:' + m[1]);
    for (const m of code.matchAll(/^\s*from\s+([A-Za-z_][\w.]*)\s+import/g)) marks.push('from:' + m[1]);
    for (const m of code.matchAll(/\b(?:def|class)\s+([A-Za-z_]\w*)/g)) marks.push('def:' + m[1]);
    for (const kw of ['for', 'while', 'with', 'try']) if (new RegExp('^\\s*' + kw + '\\b').test(code)) marks.push('kw:' + kw);
    for (const m of code.matchAll(/\b([A-Za-z_]\w*)\s*\(/g)) if (BUILTINS.has(m[1])) marks.push('builtin:' + m[1]);
    for (const k of marks) {
      if (seen.has(k)) continue;
      seen.add(k);
      if (!hasCjkComment) clues++;
    }
  }
  return { clues, hasComment };
}

// ---- 主循环 -----------------------------------------------------------------
const mdFiles = walk(DOCS).filter((f) => f.endsWith('.md')).sort();
const chapterDirs = fs.readdirSync(DOCS, { withFileTypes: true })
  .filter((e) => e.isDirectory() && /^\d{2}-/.test(e.name))
  .map((e) => e.name).sort();

const chapters = [];
const lessons = [];
const capabilityTotals = { lab: 0, viz: 0, python: 0, py: 0, exercise: 0, quiz: 0, paper: 0 };
const sectionTotals = Object.fromEntries(SECTION_NAMES.map((n) => [n, 0]));

for (const ch of chapterDirs) {
  const dir = path.join(DOCS, ch);
  const files = mdFiles.filter((f) => path.dirname(f) === dir);
  const lessonFiles = files.filter((f) => !SKIP.has(path.basename(f)));
  const fences = {};
  for (const f of files) {
    for (const b of scanFences(readLines(f))) fences[b.lang] = (fences[b.lang] || 0) + 1;
  }
  for (const k of Object.keys(capabilityTotals)) capabilityTotals[k] += fences[k] || 0;

  const stat = { chapter: ch, lessons: lessonFiles.length, fences, missingSections: Object.fromEntries(SECTION_NAMES.map((n) => [n, 0])), noVisual: 0, noQuiz: 0, noExercise: 0, noPython: 0, noComment: 0, commentClues: 0 };

  for (const lf of lessonFiles) {
    const lines = readLines(lf);
    const blocks = scanFences(lines);
    const counts = {};
    for (const b of blocks) counts[b.lang] = (counts[b.lang] || 0) + 1;
    const found = lessonSections(lines, blocks);
    const missing = SECTION_NAMES.filter((n) => !found.has(n));
    for (const n of missing) { stat.missingSections[n]++; sectionTotals[n]++; }
    const noVisual = !counts.viz && !counts.lab;
    const noQuiz = !counts.quiz;
    const noExercise = !counts.exercise;
    const noPython = !counts.python && !counts.py;
    if (noVisual) stat.noVisual++;
    if (noQuiz) stat.noQuiz++;
    if (noExercise) stat.noExercise++;
    if (noPython) stat.noPython++;
    const codeLines = blocks.filter((b) => b.lang === 'python' || b.lang === 'py').flatMap((b) => b.content);
    const { clues, hasComment } = firstCommentClues(codeLines);
    const noComment = codeLines.length > 0 && !hasComment;
    if (noComment) stat.noComment++;
    stat.commentClues += clues;
    lessons.push({ file: rel(lf), chapter: ch, fences: counts, missingSections: missing, noVisual, noQuiz, noExercise, noPython, noComment, commentClues: clues });
  }
  chapters.push(stat);
}

const zero = (key) => chapters.filter((c) => !(c.fences[key] || 0)).map((c) => c.chapter.slice(0, 2));
const summary = {
  chapters: chapters.length,
  lessons: lessons.length,
  mdFiles: mdFiles.length,
  capabilityTotals,
  sectionMissingTotals: sectionTotals,
  zeroCapabilityChapters: { lab: zero('lab'), viz: zero('viz'), python: zero('python'), exercise: zero('exercise'), quiz: zero('quiz'), paper: zero('paper') },
  lessonsWithout: {
    visual: lessons.filter((l) => l.noVisual).length,
    quiz: lessons.filter((l) => l.noQuiz).length,
    exercise: lessons.filter((l) => l.noExercise).length,
    python: lessons.filter((l) => l.noPython).length,
    comment: lessons.filter((l) => l.noComment).length,
  },
  commentClues: lessons.reduce((a, l) => a + l.commentClues, 0),
};

const result = { root: rel(DOCS), summary, chapters, lessons };
if (JSON_OUT || JSON_STDOUT) {
  const text = JSON.stringify(result, null, 2);
  if (JSON_OUT) fs.writeFileSync(path.resolve(JSON_OUT), text + '\n');
  else console.log(text);
}
if (JSON_STDOUT) process.exit(0);

// ---- 人类可读汇总 -----------------------------------------------------------
console.log(`\n扫描 ${summary.chapters} 章 / ${summary.lessons} 课 / ${summary.mdFiles} 个 md（根目录：${DOCS}）\n`);
console.log('九段式缺段（全站）：' + SECTION_NAMES.map((n) => `${n} ${sectionTotals[n]}`).join(' · '));
console.log('能力缺口（课级）：' + `无 viz/lab ${summary.lessonsWithout.visual} · 无 quiz ${summary.lessonsWithout.quiz} · 无 exercise ${summary.lessonsWithout.exercise} · 无 python ${summary.lessonsWithout.python} · 有 python 但无中文注释 ${summary.lessonsWithout.comment} · 首现注释线索 ${summary.commentClues}`);
console.log('能力为 0 的章：' + Object.entries(summary.zeroCapabilityChapters).map(([k, v]) => `${k} ${v.length}${v.length ? '(' + v.join(',') + ')' : ''}`).join(' · ') + '\n');
const head = ['章目录', '课数', 'lab', 'viz', 'python', 'py', 'exercise', 'quiz', '缺段', '无viz/lab', '无quiz', '无ex', '无注释', '线索'];
const rows = chapters.map((c) => [
  c.chapter,
  c.lessons,
  c.fences.lab || 0,
  c.fences.viz || 0,
  c.fences.python || 0,
  c.fences.py || 0,
  c.fences.exercise || 0,
  c.fences.quiz || 0,
  Object.values(c.missingSections).reduce((a, b) => a + b, 0),
  c.noVisual,
  c.noQuiz,
  c.noExercise,
  c.noComment,
  c.commentClues,
]);
const widths = head.map((h, i) => Math.max(String(h).length, ...rows.map((r) => String(r[i]).length)));
const fmt = (r) => r.map((v, i) => (i === 0 ? String(v).padEnd(widths[i]) : String(v).padStart(widths[i]))).join('  ');
console.log(fmt(head));
rows.forEach((r) => console.log(fmt(r)));
