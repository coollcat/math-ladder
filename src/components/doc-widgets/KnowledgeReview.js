import React, { useEffect, useState } from 'react';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './KnowledgeReview.module.css';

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
    || !Array.isArray(data.issues)
    || !Array.isArray(data.sources)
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

  // 身份不符时首帧即降级，避免 effect 清理前短暂显示上一课的问题。
  const review = record?.lessonId === lessonId && record?.url === url ? record.review : null;
  const issues = objects(review?.issues);
  if (issues.length === 0) return null;
  const sources = objects(review?.sources);

  return (
    <details key={lessonId} className={styles.review} aria-label="课程知识核验">
      <summary className={styles.summary}>
        <span className={styles.title}>知识核验</span>
        <span className={styles.count}>{issues.length} 个问题</span>
        <span className={styles.hint} aria-hidden="true">查看详情</span>
        <span className={styles.chevron} aria-hidden="true">▸</span>
      </summary>
      <div className={styles.body}>
        <section aria-label="具体问题">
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
      </div>
    </details>
  );
}
