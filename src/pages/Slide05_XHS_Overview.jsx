import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';

function AnimatedNumber({ value, suffix = '', delay = 0 }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString());

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 2,
      delay,
      ease: [0.25, 0.1, 0.25, 1],
    });
    return controls.stop;
  }, [count, value, delay]);

  return (
    <motion.span className="number-roll">
      {rounded}
      {suffix}
    </motion.span>
  );
}

const stats = [
  { label: '笔记发布', value: 25, suffix: ' 篇', delay: 0.2 },
  { label: '总曝光', value: 130535, suffix: '', delay: 0.4 },
  { label: '峰值粉丝', value: 1915, suffix: '', delay: 0.6 },
  { label: '互动率', value: 4.86, suffix: '%', delay: 0.8, isFloat: true },
];

export default function Slide05_XHS_Overview() {
  return (
    <div className="slide-content" style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #111 100%)' }}>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-4 text-center"
      >
        小红书账号<span className="text-brand">冷启动</span>
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-500 text-sm mb-16"
      >
        运营周期：2026.03 — 至今 · 从 0 到 1,915 粉丝
      </motion.p>

      <div className="grid grid-cols-2 gap-8 max-w-4xl w-full">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
            className="card-glass p-8 text-center"
          >
            <div className="text-5xl font-bold text-brand mb-3">
              {stat.isFloat ? (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: stat.delay + 1 }}
                >
                  4.86%
                </motion.span>
              ) : (
                <AnimatedNumber value={stat.value} suffix={stat.suffix} delay={stat.delay} />
              )}
            </div>
            <div className="text-gray-400 text-sm">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-12 flex items-center gap-4 text-sm text-gray-500"
      >
        <span className="px-3 py-1 rounded-full bg-brand/10 text-brand text-xs">关键战役</span>
        <span>北京车展首日单日涨粉 +213，验证事件营销转化能力</span>
      </motion.div>
    </div>
  );
}
