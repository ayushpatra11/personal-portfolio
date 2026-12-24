'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import type { GitHubStats } from '@/lib/github';
import { GITHUB_USERNAME, GITHUB_WORK_USERNAME } from '@/lib/data';

const highlights = [
  { value: '97%', label: 'Call success rate with my Layer 4 C++ allocator' },
  { value: '99.1%', label: 'Call completion rate at 2,500 calls per second' },
  { value: '~30%', label: 'Better calibration efficiency from resource safeguards' },
  { value: '87%', label: 'Intrusion detection accuracy on UNSW-NB15' },
  { value: '92.6%', label: 'CNN image classification accuracy on CIFAR' },
];

interface LeetCodeData {
  total: number;
  easy: number;
  medium: number;
  hard: number;
}

// Animates a formatted string like "97%", "~30%", "99.1%" from zero
function CountUp({ value, inView }: { value: string; inView: boolean }) {
  const match = value.match(/^(~?)(\d+\.?\d*)(.*)$/);
  const prefix = match ? match[1] : '';
  const num = match ? parseFloat(match[2]) : 0;
  const suffix = match ? match[3] : value;
  const decimals = match && match[2].includes('.') ? match[2].split('.')[1].length : 0;

  const spring = useSpring(0, { stiffness: 45, damping: 18 });
  const display = useTransform(spring, (v) =>
    match
      ? `${prefix}${decimals > 0 ? v.toFixed(decimals) : Math.round(v)}${suffix}`
      : value
  );

  useEffect(() => {
    if (inView && match) spring.set(num);
  }, [inView, num, spring, match]);

  return <motion.span>{display}</motion.span>;
}

function GitHubHeading({ label, username }: { label: string; username: string }) {
  return (
    <p className="section-label mb-1">
      {label}{' '}
      <a
        href={`https://github.com/${username}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-ink-400 hover:text-ink-900 transition-colors border-b border-ink-200 pb-px normal-case"
      >
        github.com/{username}
      </a>
    </p>
  );
}

function ContributionGraph({ username }: { username: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://ghchart.rshah.org/2d6a4f/${username}`}
      alt={`GitHub contribution graph for ${username}`}
      className="w-full"
      loading="lazy"
    />
  );
}

// Animates a plain integer from zero
function CountUpNum({ value, inView }: { value: number; inView: boolean }) {
  const spring = useSpring(0, { stiffness: 45, damping: 18 });
  const display = useTransform(spring, (v) => Math.round(v).toString());

  useEffect(() => {
    if (inView) spring.set(value);
  }, [inView, value, spring]);

  return <motion.span>{display}</motion.span>;
}

function AnimatedStat({ label, value, inView }: { label: string; value: number; inView: boolean }) {
  return (
    <div className="py-4 border-t border-ink-100">
      <div className="font-display italic text-2xl text-ink-900">
        <CountUpNum value={value} inView={inView} />
      </div>
      <div className="text-xs text-ink-300 mt-0.5">{label}</div>
    </div>
  );
}

function LeetCodeCard({ username }: { username: string }) {
  const [data, setData] = useState<LeetCodeData | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);

    fetch(`https://alfa-leetcode-api.onrender.com/${username}/solved`, {
      signal: controller.signal,
    })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) =>
        setData({
          total: d.solvedProblem,
          easy: d.easySolved,
          medium: d.mediumSolved,
          hard: d.hardSolved,
        })
      )
      .catch(() => setFailed(true))
      .finally(() => clearTimeout(timeout));

    return () => controller.abort();
  }, [username]);

  return (
    <div className="border border-ink-100 rounded-sm p-6 max-w-sm">
      <div className="flex items-baseline justify-between mb-1">
        <a
          href={`https://leetcode.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-display italic text-ink-700 text-lg hover:text-ink-900 transition-colors"
        >
          {username}
        </a>
        <span className="text-xs text-ink-300">leetcode.com ↗</span>
      </div>

      {!data && !failed && (
        <div className="pt-5 border-t border-ink-100 space-y-3 mt-4">
          <div className="h-8 bg-ink-100/60 rounded animate-pulse w-16" />
          <div className="h-3 bg-ink-100/60 rounded animate-pulse w-28" />
          <div className="flex gap-6 pt-3">
            {[20, 16, 12].map((w) => (
              <div key={w} className={`h-3 bg-ink-100/60 rounded animate-pulse w-${w}`} />
            ))}
          </div>
        </div>
      )}

      {data && (
        <>
          <div className="py-4 border-t border-ink-100 mt-4">
            <div className="font-display italic text-3xl text-ink-900">{data.total}</div>
            <div className="text-xs text-ink-300 mt-0.5 tracking-wide uppercase font-mono">problems solved</div>
          </div>
          <div className="grid grid-cols-3 pt-4 border-t border-ink-100 gap-2">
            <div>
              <div className="font-mono text-sm text-ink-700">{data.easy}</div>
              <div className="text-xs text-ink-300 mt-0.5">Easy</div>
            </div>
            <div>
              <div className="font-mono text-sm text-ink-700">{data.medium}</div>
              <div className="text-xs text-ink-300 mt-0.5">Medium</div>
            </div>
            <div>
              <div className="font-mono text-sm text-ink-700">{data.hard}</div>
              <div className="text-xs text-ink-300 mt-0.5">Hard</div>
            </div>
          </div>
        </>
      )}

      {failed && (
        <a
          href={`https://leetcode.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block pt-5 border-t border-ink-100 mt-4 text-sm text-ink-500 hover:text-ink-900 transition-colors"
        >
          View solve history on LeetCode →
        </a>
      )}
    </div>
  );
}

export default function StatsClient({
  gh,
  leetcodeUsername,
}: {
  gh: GitHubStats;
  leetcodeUsername: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="stats" className="max-w-5xl mx-auto px-6 py-24 border-t border-ink-100">
      <div className="grid md:grid-cols-[200px_1fr] gap-12 md:gap-20">
        {/* Label */}
        <div className="pt-1 relative">
          <span aria-hidden className="absolute top-0 right-0 font-display font-bold text-[5rem] leading-none text-ink-100 select-none pointer-events-none">
            06
          </span>
          <motion.p
            ref={ref}
            initial={{ opacity: 0, x: -6 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label relative z-10"
          >
            06 · Stats
          </motion.p>
        </div>

        <div>
          <div className="overflow-hidden mb-10">
            <motion.h2
              initial={{ y: '105%' }}
              animate={inView ? { y: '0%' } : {}}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
              className="font-display text-3xl md:text-4xl text-ink-900 leading-snug"
            >
              By the numbers
            </motion.h2>
          </div>

          {/* Career highlights with count-up */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-14"
          >
            <p className="section-label mb-1">Career highlights</p>
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.06 }}
                className="flex items-baseline gap-6 py-3.5 border-t border-ink-100"
              >
                <span className="font-display italic text-2xl text-ink-900 w-20 shrink-0">
                  <CountUp value={h.value} inView={inView} />
                </span>
                <span className="text-ink-500 text-sm">{h.label}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* GitHub with count-up stats */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mb-14"
          >
            <GitHubHeading label="Personal GitHub" username={GITHUB_USERNAME} />

            <div className="grid grid-cols-3 gap-0 mt-2">
              <AnimatedStat label="public repos" value={gh.publicRepos} inView={inView} />
              <AnimatedStat label="total stars" value={gh.totalStars} inView={inView} />
              <AnimatedStat label="followers" value={gh.followers} inView={inView} />
            </div>

            {/* GitHub contribution graph */}
            <div className="mt-8 pt-5 border-t border-ink-100">
              <p className="text-xs text-ink-300 mb-4 tracking-wide uppercase font-mono">Contribution activity</p>
              <ContributionGraph username={GITHUB_USERNAME} />
            </div>

            <div className="mt-8 pt-5 border-t border-ink-100">
              <GitHubHeading label="Work GitHub (Canonical)" username={GITHUB_WORK_USERNAME} />
              <p className="text-xs text-ink-300 mb-4">This is my work account.</p>
              <ContributionGraph username={GITHUB_WORK_USERNAME} />
            </div>
          </motion.div>

          {/* LeetCode */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.65 }}
          >
            <p className="section-label mb-4">LeetCode</p>
            <LeetCodeCard username={leetcodeUsername} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
