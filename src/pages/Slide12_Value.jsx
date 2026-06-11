import { motion } from 'framer-motion';

const dimensions = [
  {
    title: '技术理解力',
    desc: 'Momenta/极氪经历 → 智驾行业认知储备',
    level: 85,
  },
  {
    title: '大众翻译力',
    desc: '技术背景 → 复杂概念的大众翻译',
    level: 90,
  },
  {
    title: 'AI 执行力',
    desc: '同时覆盖内容 + 开发两个职能',
    level: 88,
  },
  {
    title: '品牌策略力',
    desc: '从内容运营向品牌策略进阶',
    level: 70,
  },
];

export default function Slide12_Value() {
  return (
    <div className="slide-content" style={{ background: '#0a0a0a' }}>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-12 text-center"
      >
        差异化<span className="text-brand">价值</span>
      </motion.h2>

      <div className="grid grid-cols-2 gap-6 max-w-4xl w-full">
        {dimensions.map((dim, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
            className="card-glass p-6"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold">{dim.title}</h3>
              <span className="text-brand font-mono text-sm">{dim.level}%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${dim.level}%` }}
                transition={{ delay: 0.5 + i * 0.15, duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
                className="h-full bg-brand rounded-full"
              />
            </div>
            <p className="text-xs text-gray-400">{dim.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-10 text-center max-w-2xl"
      >
        <p className="text-gray-400 text-sm leading-relaxed">
          智驾品牌的传播者，需要同时具备
          <span className="text-brand font-medium"> "技术理解力" </span>
          和
          <span className="text-brand font-medium"> "大众翻译力" </span>
          <br />
          AI 原生工作流让我能同时覆盖"内容 + 开发"两个职能
        </p>
      </motion.div>
    </div>
  );
}
