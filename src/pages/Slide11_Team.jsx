import { motion } from 'framer-motion';

const steps = [
  {
    title: '第16期 AI 布道师',
    desc: '全员分享，覆盖研发/产品/运营等 70 人',
    icon: '🎤',
  },
  {
    title: '飞书龙虾落地',
    desc: 'AI 工具栈在品牌部标准化，输出权限开通教程',
    icon: '🚀',
  },
  {
    title: '方法论沉淀',
    desc: '"AI 把人从执行者升级为审美决策者"',
    icon: '📐',
  },
];

export default function Slide11_Team() {
  return (
    <div className="slide-content" style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #111 100%)' }}>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-16 text-center"
      >
        团队<span className="text-brand">AI 赋能</span>
      </motion.h2>

      <div className="flex items-center gap-6 max-w-4xl w-full">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.2, duration: 0.6 }}
            className="flex-1 relative"
          >
            {i < steps.length - 1 && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5 + i * 0.2, duration: 0.4 }}
                className="absolute top-8 left-[70%] w-[60%] h-px bg-gradient-to-r from-brand/50 to-transparent origin-left"
              />
            )}
            <div className="card-glass p-6 text-center h-full">
              <div className="text-4xl mb-4">{step.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-16 text-center"
      >
        <div className="inline-block card-glass px-8 py-4">
          <p className="text-xl font-medium text-brand mb-1">"人定标准，AI 执行"</p>
          <p className="text-sm text-gray-500">AI 的最大价值不是替代人的专业判断，而是释放团队精力</p>
        </div>
      </motion.div>
    </div>
  );
}
