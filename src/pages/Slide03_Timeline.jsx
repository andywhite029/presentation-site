import { motion } from 'framer-motion';

const experiences = [
  {
    year: '2025',
    company: 'Momenta',
    role: '品牌传播',
    desc: '参与智驾品牌传播项目，熟悉行业话语体系与媒体生态',
    icon: '🚗',
  },
  {
    year: '2025',
    company: '极氪汽车',
    role: '项目协作',
    desc: '主机厂品牌项目经验，理解车企传播逻辑',
    icon: '⚡',
  },
  {
    year: '2026.03',
    company: '轻舟智航',
    role: '品牌市场部',
    desc: '小红书冷启动 · 官网重建 · AI 布道',
    icon: '🚢',
    active: true,
  },
];

export default function Slide03_Timeline() {
  return (
    <div className="slide-content" style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #151515 100%)' }}>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-16 text-center"
      >
        履历与<span className="text-brand">行业连贯性</span>
      </motion.h2>

      <div className="flex items-center gap-8 max-w-5xl w-full">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.2, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex-1 relative"
          >
            {/* Connector line */}
            {i < experiences.length - 1 && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.6 + i * 0.2, duration: 0.4 }}
                className="absolute top-8 left-[60%] w-[80%] h-px bg-gradient-to-r from-brand/50 to-gray-700 origin-left"
              />
            )}

            <div className={`card-glass p-6 ${exp.active ? 'border-brand/40' : ''}`}>
              <div className="text-3xl mb-4">{exp.icon}</div>
              <div className="text-sm text-brand font-mono mb-2">{exp.year}</div>
              <h3 className="text-xl font-bold mb-1">{exp.company}</h3>
              <p className="text-sm text-gray-400 mb-3">{exp.role}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{exp.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-12 text-gray-500 text-sm"
      >
        从智驾技术公司 → 主机厂 → 自动驾驶解决方案商，持续深耕智能出行品牌传播
      </motion.p>
    </div>
  );
}
