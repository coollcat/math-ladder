import React, { useEffect, useState } from 'react';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './KnowledgeReview.module.css';

const STATUS = {
  verified: {
    label: '已核验',
    note: '已阅读全文并核对记录中的核心知识；不代表所有程序与交互均已验证。',
  },
  needs_correction: {
    label: '需修正',
    note: '审查发现需要修正的知识问题，请结合具体问题与依据阅读。',
  },
  needs_verification: {
    label: '待核实',
    note: '仍有未核实的内容，具体原因与范围见下方记录。',
  },
  unreviewed: {
    label: '未审查',
    note: '暂无本课可用的核验记录，或记录暂时无法读取。',
  },
  stale: {
    label: '内容变更，需复核',
    note: '课文已在审查后变更；以下为旧版审查记录，需要重新核对当前内容。',
  },
};

const CHECK_KIND = {
  calculation: '计算',
  code: '代码实跑',
  source: '资料核对',
  counterexample: '边界与反例',
};

function text(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function objects(value) {
  return Array.isArray(value)
    ? value.filter((item) => item && typeof item === 'object' && !Array.isArray(item))
    : [];
}

function reviewPath(lessonId) {
  const segments = lessonId.split('/');
  if (segments.some((segment) => !segment || segment === '.' || segment === '..')) return '';
  try {
    return `knowledge-review/${segments.map((segment) => encodeURIComponent(segment)).join('/')}.json`;
  } catch {
    return '';
  }
}

function readReview(data, lessonId) {
  if (
    !data
    || data.schema_version !== 1
    || data.lesson_id !== lessonId
    || !Object.prototype.hasOwnProperty.call(STATUS, data.status)
    || !['checked_claims', 'sources', 'checks', 'issues'].every((key) => Array.isArray(data[key]))
  ) return null;
  return data;
}

function sourceUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

export default function KnowledgeReview() {
  const { frontMatter } = useDoc();
  const lessonId = text(frontMatter?.lesson_id);
  const url = useBaseUrl(lessonId ? reviewPath(lessonId) : '');
  const [record, setRecord] = useState(null);

  useEffect(() => {
    setRecord(null);
    if (!lessonId || !url) return undefined;

    const controller = new AbortController();
    let active = true;
    async function loadReview() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        const data = response.ok ? await response.json() : null;
        if (active) setRecord({ lessonId, url, review: readReview(data, lessonId) });
      } catch {
        if (active) setRecord(null);
      }
    }
    loadReview();
    return () => {
      active = false;
      controller.abort();
    };
  }, [lessonId, url]);

  if (!lessonId) return null;

  // 身份不符时首帧即降级，避免 effect 清理前短暂显示上一课的核验结论。
  const review = record?.lessonId === lessonId && record?.url === url ? record.review : null;
  const status = review?.status || 'unreviewed';
  const { label, note } = STATUS[status];
  const claims = (review?.checked_claims || []).map(text).filter(Boolean);
  const sources = objects(review?.sources);
  const checks = objects(review?.checks);
  const issues = objects(review?.issues);
  const reviewedAt = text(review?.reviewed_at);
  const reviewedDate = reviewedAt && Number.isFinite(Date.parse(reviewedAt))
    ? new Date(reviewedAt).toISOString().slice(0, 10)
    : '';
  const summaryLabel = status === 'needs_verification'
    ? '待核实原因与范围'
    : status === 'stale' ? '历史核验结论' : '核验结论';

  return (
    <details key={lessonId} className={`${styles.review} ${styles[status]}`} aria-label="课程知识核验">
      <summary className={styles.summary}>
        <span className={styles.title}>知识核验</span>
        <span className={styles.badge} role="status" aria-live="polite" aria-atomic="true">{label}</span>
        <span className={styles.hint} aria-hidden="true">查看依据</span>
        <span className={styles.chevron} aria-hidden="true">▸</span>
      </summary>
      <div className={styles.body}>
        <p className={styles.note}>{note}</p>
        {reviewedDate && (
          <p className={styles.date}>
            {status === 'stale' ? '原审查日期：' : '审查日期：'}
            <time dateTime={reviewedAt}>{reviewedDate}</time>
          </p>
        )}
        {text(review?.summary) && (
          <section aria-label={summaryLabel}>
            <p className={styles.sectionTitle}><strong>{summaryLabel}</strong></p>
            <p>{review.summary}</p>
          </section>
        )}
        {claims.length > 0 && (
          <section aria-label="核验范围">
            <p className={styles.sectionTitle}><strong>核验范围</strong></p>
            <ul className={styles.list}>
              {claims.map((claim, index) => <li key={index}>{claim}</li>)}
            </ul>
          </section>
        )}
        {sources.length > 0 && (
          <section aria-label="参考依据">
            <p className={styles.sectionTitle}><strong>参考依据</strong></p>
            <ul className={styles.list}>
              {sources.map((source, index) => {
                const href = sourceUrl(source.url);
                const title = text(source.title) || (href ? text(source.url) : '资料');
                return (
                  <li key={index}>
                    {href ? <a href={href} target="_blank" rel="noopener noreferrer">{title}</a> : title}
                    {text(source.supports) && <p>{source.supports}</p>}
                  </li>
                );
              })}
            </ul>
          </section>
        )}
        {checks.length > 0 && (
          <section aria-label="检查记录">
            <p className={styles.sectionTitle}><strong>检查记录</strong></p>
            <ul className={styles.list}>
              {checks.map((check, index) => (
                <li key={index}>
                  <strong>
                    {Object.prototype.hasOwnProperty.call(CHECK_KIND, text(check.kind))
                      ? CHECK_KIND[text(check.kind)] : '检查'}
                  </strong>
                  {text(check.description) && <p>{check.description}</p>}
                  {text(check.result) && <p>结果：{check.result}</p>}
                </li>
              ))}
            </ul>
          </section>
        )}
        {issues.length > 0 && (
          <section aria-label="具体问题">
            <p className={styles.sectionTitle}><strong>具体问题</strong></p>
            <ul className={styles.list}>
              {issues.map((issue, index) => (
                <li key={index}>
                  <strong>
                    {issue.severity === 'error' ? '错误' : '提醒'}
                    {Number.isInteger(issue.line) && issue.line > 0 ? ` · 第 ${issue.line} 行` : ''}
                  </strong>
                  {text(issue.claim) && <blockquote className={styles.claim}>{issue.claim}</blockquote>}
                  {text(issue.reason) && <p>原因：{issue.reason}</p>}
                  {text(issue.suggestion) && <p>建议：{issue.suggestion}</p>}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </details>
  );
}
