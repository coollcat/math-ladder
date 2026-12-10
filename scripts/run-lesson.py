#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""单课实跑体检：python 围栏、exercise 初始代码与 @check、MDX 三坑。

用法：
  python scripts/run-lesson.py <课.md> [--json out.json] [--timeout 20] [--no-run]

检查项：
  1. MDX 三坑（静态，永远检查）：
     - 行内公式里的字面 \\{ / \\}
     - 多行 $$ 显示公式（必须单行）
     - quiz 围栏里出现 $（quiz 不支持 KaTeX）
  2. python 围栏：
     - 一律 compile()；--no-run 之外还按文档顺序在**同一命名空间**里执行
       （与浮窗控制台的持久命名空间一致）。
     - 带 `# sliders:` 的块跳过：变量由滑块注入，裸跑必然 NameError。
     - plt.show() 换成 plt.close('all')：无头环境 show 会阻塞。
     - `py` 围栏是解答区片段，不保证能跑（同 check-py-run.mjs），只计数不执行。
  3. exercise 围栏：
     - 初始代码必须能跑、且**不能**直接通过 @check（那是答案泄漏）；
     - 写了 `# @expect-error:` 的题，初始代码抛错才算通过。
     - @check 的比对语义是 src/pyrunner/enhancer.js 的移植
       （normalizeOut + sameOutput，与 scripts/audit-py-solutions.py 同一份规则）。

退出码：0 全过；1 有问题；2 参数/文件错误。
"""
import contextlib
import io
import json
import os
import re
import signal
import subprocess
import sys
import traceback

# ---- 围栏解析（与 scripts/scan-gaps.mjs 同一口径）----------------------------
def fence_info(line):
    t = line.lstrip()
    if not t or t[0] not in '`~':
        return None
    ch, n = t[0], 0
    while n < len(t) and t[n] == ch:
        n += 1
    return (ch, n, t[n:].strip()) if n >= 3 else None


def parse_blocks(lines):
    blocks, opened = [], None
    for i, line in enumerate(lines):
        f = fence_info(line)
        if opened is None:
            if f:
                opened = (f[0], f[1], f[2], i)
        elif f and f[0] == opened[0] and f[1] >= opened[1] and f[2] == '':
            blocks.append({'lang': (opened[2].split() or ['plain'])[0].lower(),
                           'info': opened[2], 'start': opened[3], 'end': i,
                           'content': lines[opened[3] + 1:i]})
            opened = None
    if opened is not None:                       # 未闭合：按到文件尾处理
        blocks.append({'lang': (opened[2].split() or ['plain'])[0].lower(),
                       'info': opened[2], 'start': opened[3], 'end': len(lines),
                       'content': lines[opened[3] + 1:]})
    return blocks


# ---- 判题语义：与 scripts/audit-py-solutions.py 同口径的 enhancer.js 移植 ----
NUM_SPLIT = re.compile(r'(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)')
NUM_ONLY = re.compile(r'^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$')
BIG_INT = re.compile(r'^-?\d{16,}$')
REL_TOL = 1e-9


def normalize_out(text):
    lines = [l.strip() for l in str(text).replace('\r', '').split('\n')]
    out, prev_empty = [], False
    for l in lines:
        empty = l == ''
        if empty and prev_empty:
            continue
        out.append(l)
        prev_empty = empty
    return '\n'.join(out).strip()


def same_output(got, want):
    if got == want:
        return True
    g = [x for x in NUM_SPLIT.split(str(got)) if x != '']
    w = [x for x in NUM_SPLIT.split(str(want)) if x != '']
    if len(g) != len(w):
        return False
    for a, b in zip(g, w):
        if NUM_ONLY.match(a) and NUM_ONLY.match(b):
            if BIG_INT.match(a) or BIG_INT.match(b):
                if re.sub(r'^(-?)0+(?=\d)', r'\1', a) != re.sub(r'^(-?)0+(?=\d)', r'\1', b):
                    return False
                continue
            try:
                fa, fb = float(a), float(b)
            except ValueError:
                return False
            if fb != fb or fa != fa:            # NaN
                return False
            if abs(fa - fb) > abs(fb) * REL_TOL:
                return False
        elif a != b:
            return False
    return True


# ---- 元数据 -----------------------------------------------------------------
CHECK = re.compile(r'^#\s*@check:\s*(.*)$', re.M)
TITLE = re.compile(r'^#\s*@title:\s*(.*)$', re.M)
EXPECT_ERROR = re.compile(r'^#\s*@expect-error:\s*(.*)$', re.M)
SLIDERS = re.compile(r'^\s*#\s*sliders:', re.M)


class Timeout(Exception):
    pass


@contextlib.contextmanager
def deadline(seconds):
    if not seconds or seconds <= 0 or not hasattr(signal, 'SIGALRM'):
        yield
        return
    def _hit(signum, frame):
        raise Timeout()
    old = signal.signal(signal.SIGALRM, _hit)
    signal.alarm(int(seconds))
    try:
        yield
    finally:
        signal.alarm(0)
        signal.signal(signal.SIGALRM, old)


def run_in_process(code, g, timeout):
    """在给定命名空间里跑一段代码，返回 (stdout, 异常文本或 None)。"""
    buf = io.StringIO()
    old_stdin, sys.stdin = sys.stdin, io.StringIO('')   # input() 立刻 EOF，不挂住体检
    try:
        with deadline(timeout), contextlib.redirect_stdout(buf):
            exec(compile(code, '<block>', 'exec'), g)
        return buf.getvalue(), None
    except Timeout:
        return buf.getvalue(), 'timeout（>%ss，可能有死循环）' % timeout
    except BaseException:
        return buf.getvalue(), traceback.format_exc().strip().splitlines()[-1]
    finally:
        sys.stdin = old_stdin


def run_subprocess(code, timeout):
    """初始代码用子进程跑，避免死循环带走体检进程（同 audit-py-solutions.py）。"""
    try:
        r = subprocess.run([sys.executable, '-I', '-X', 'utf8', '-'], input=code.encode('utf-8'),
                           stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=timeout)
        return r.stdout.decode('utf-8', 'replace'), r.stderr.decode('utf-8', 'replace'), r.returncode
    except subprocess.TimeoutExpired:
        return '', '', 'timeout'


# ---- 主流程 -----------------------------------------------------------------
def main():
    args = [a for a in sys.argv[1:]]
    if not args or args[0].startswith('--'):
        print(__doc__.strip().splitlines()[2], file=sys.stderr)
        return 2
    lesson = args[0]
    opts = {'no_run': '--no-run' in args, 'timeout': 20, 'json': ''}
    for i, a in enumerate(args):
        if a == '--timeout' and i + 1 < len(args):
            opts['timeout'] = int(args[i + 1])
        if a == '--json' and i + 1 < len(args):
            opts['json'] = args[i + 1]
        if a.startswith('--json='):
            opts['json'] = a.split('=', 1)[1]
    if not os.path.exists(lesson):
        print('✗ 文件不存在：' + lesson, file=sys.stderr)
        return 2

    lines = open(lesson, encoding='utf-8').read().split('\n')
    blocks = parse_blocks(lines)
    in_fence = set()
    for b in blocks:
        for i in range(b['start'], min(b['end'], len(lines) - 1) + 1):
            in_fence.add(i)

    issues = []
    mdx = {'inline_braces': [], 'multiline_dollar': [], 'quiz_dollar': []}

    # 1) MDX 三坑
    display_from = None
    for i, line in enumerate(lines):
        if i in in_fence:
            continue
        for m in re.finditer(r'\\[{}]', line):
            mdx['inline_braces'].append({'line': i + 1, 'text': m.group(0)})
        if line.count('$$') % 2 == 1:            # 本行 $$ 落单 → 显示公式跨行
            if display_from is None:
                display_from = i + 1
            else:
                mdx['multiline_dollar'].append({'from': display_from, 'to': i + 1})
                display_from = None
    if display_from is not None:
        mdx['multiline_dollar'].append({'from': display_from, 'to': len(lines)})
    for b in blocks:
        if b['lang'] != 'quiz':
            continue
        for j, line in enumerate(b['content']):
            if '$' in line:
                mdx['quiz_dollar'].append({'line': b['start'] + 2 + j, 'text': line.strip()[:80]})
    for x in mdx['inline_braces']:
        issues.append('MDX 行内 \\{ \\}：第 %d 行 `%s`（改 \\lbrace / \\rbrace）' % (x['line'], x['text']))
    for x in mdx['multiline_dollar']:
        issues.append('MDX 多行 $$：第 %d–%d 行（显示公式必须单行）' % (x['from'], x['to']))
    for x in mdx['quiz_dollar']:
        issues.append('MDX quiz 内 $：第 %d 行 `%s`' % (x['line'], x['text']))

    # 2) python / py 围栏
    os.environ.setdefault('MPLBACKEND', 'Agg')
    # `py` 按约定是解答区片段，不保证能跑（同 check-py-run.mjs / audit-py-solutions.py），只计数不执行。
    py_blocks = [b for b in blocks if b['lang'] in ('python', 'python3')]
    py_fragments = [b for b in blocks if b['lang'] == 'py']
    py_result = {'total': len(py_blocks), 'py_fragments': len(py_fragments), 'skipped_sliders': 0, 'ok': 0, 'failed': []}
    ns = {'__name__': '__main__'}
    for b in py_blocks:
        src = '\n'.join(b['content'])
        if SLIDERS.search(src):
            py_result['skipped_sliders'] += 1
            continue
        src = re.sub(r'plt\.show\s*\(\s*\)', "plt.close('all')", src)
        try:
            compile(src, '<block>', 'exec')
        except SyntaxError as e:
            py_result['failed'].append({'line': b['start'] + 1, 'error': 'SyntaxError: %s' % e})
            issues.append('python 语法错误：第 %d 行 %s' % (b['start'] + 1, e))
            continue
        if opts['no_run']:
            py_result['ok'] += 1
            continue
        _, err = run_in_process(src, ns, opts['timeout'])
        if err:
            py_result['failed'].append({'line': b['start'] + 1, 'error': err})
            issues.append('python 运行失败：第 %d 行 %s' % (b['start'] + 1, err))
        else:
            py_result['ok'] += 1

    # 3) exercise 初始代码 vs @check
    ex_blocks = [b for b in blocks if b['lang'] == 'exercise']
    ex_result = {'total': len(ex_blocks), 'no_check': 0, 'expect_error_ok': 0,
                 'initial_passes_check': [], 'initial_error': [], 'skipped': opts['no_run']}
    for b in ex_blocks:
        body = '\n'.join(b['content'])
        checks = [c.strip() for c in CHECK.findall(body) if c.strip()]
        expect_error = bool(EXPECT_ERROR.search(body))
        title = (TITLE.search(body) or [None, ''])[1]
        if not checks and not expect_error:
            ex_result['no_check'] += 1
            continue
        if opts['no_run']:
            continue
        out, err, rc = run_subprocess(body, 8)
        if expect_error:
            if rc != 0 and rc != 'timeout':
                ex_result['expect_error_ok'] += 1
            else:
                ex_result['initial_error'].append({'line': b['start'] + 1, 'title': title,
                                                   'error': '声明了 @expect-error 但初始代码没抛错'})
                issues.append('exercise 第 %d 行「%s」：@expect-error 未触发' % (b['start'] + 1, title))
            continue
        if rc == 'timeout':
            ex_result['initial_error'].append({'line': b['start'] + 1, 'title': title, 'error': 'timeout'})
            issues.append('exercise 第 %d 行「%s」：初始代码超时' % (b['start'] + 1, title))
            continue
        if rc != 0:
            first = (err.strip().splitlines() or [''])[-1]
            ex_result['initial_error'].append({'line': b['start'] + 1, 'title': title, 'error': first})
            issues.append('exercise 第 %d 行「%s」：初始代码抛错 %s' % (b['start'] + 1, title, first))
            continue
        got, want = normalize_out(out), normalize_out('\n'.join(checks))
        if same_output(got, want):
            ex_result['initial_passes_check'].append({'line': b['start'] + 1, 'title': title, 'checks': checks})
            issues.append('exercise 第 %d 行「%s」：初始代码直接通过 @check（答案泄漏）' % (b['start'] + 1, title))

    result = {'lesson': lesson, 'mdx': mdx, 'python': py_result, 'exercise': ex_result,
              'issues': issues}
    if opts['json']:
        open(opts['json'], 'w', encoding='utf-8').write(json.dumps(result, ensure_ascii=False, indent=2) + '\n')

    print('\n课：%s' % lesson)
    print('  MDX：行内 \\{ \\} %d · 多行 $$ %d · quiz 内 $ %d' %
          (len(mdx['inline_braces']), len(mdx['multiline_dollar']), len(mdx['quiz_dollar'])))
    print('  python 围栏 %d（滑块块跳过 %d，py 片段跳过 %d）：通过 %d · 失败 %d' %
          (py_result['total'], py_result['skipped_sliders'], py_result['py_fragments'],
           py_result['ok'], len(py_result['failed'])))
    for f in py_result['failed']:
        print('    ✗ 第 %d 行：%s' % (f['line'], f['error']))
    print('  exercise %d：无 @check %d · @expect-error 通过 %d · 初始代码直接判过 %d · 初始代码出错 %d%s' %
          (ex_result['total'], ex_result['no_check'], ex_result['expect_error_ok'],
           len(ex_result['initial_passes_check']), len(ex_result['initial_error']),
           '（--no-run 未执行）' if ex_result['skipped'] else ''))
    for f in ex_result['initial_passes_check']:
        print('    ✗ 第 %d 行「%s」直接通过 @check' % (f['line'], f['title']))
    for f in ex_result['initial_error']:
        print('    ✗ 第 %d 行「%s」%s' % (f['line'], f['title'], f['error']))
    print('  结果：%s\n' % ('✓ 无问题' if not issues else '%d 个问题' % len(issues)))
    return 0 if not issues else 1


if __name__ == '__main__':
    sys.exit(main())
