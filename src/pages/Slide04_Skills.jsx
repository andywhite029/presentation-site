import { motion } from 'framer-motion';

const categories = [
  {
    title: '内容创作',
    tools: ['Kimi', 'Claude', 'DeepSeek', '飞书龙虾'],
    desc: 'AI 辅助选题、文案、排版',
  },
  {
    title: '设计视觉',
    tools: ['Figma', 'Photoshop', 'AI 生成'],
    desc: '品牌物料、封面、视觉系统',
  },
  {
    title: '前端开发',
    tools: ['React', 'Next.js', 'Claude Code'],
    desc: '官网重建、交互实现',
  },
  {
    title: '数据分析',
    tools: ['小红书后台', '飞书多维表格'],
    desc: '内容效果追踪与优化',
  },
];

export default function Slide04_Skills() {
  return (
    <div className="slide-content" style={{ background: '#0a0a0a' }}>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-12 text-center"
      >
        AI 原生<span className="text-brand">工具链</span>
      </motion.h2>

      <div className="grid grid-cols-2 gap-6 max-w-4xl w-full">
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
            className="card-glass p-6 hover:border-brand/30 transition-colors"
          >
            <h3 className="text-lg font-semibold mb-4">{cat.title}</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {cat.tools.map((tool, j) => (
                <span
                  key={j}
                  className="px-3 py-1 text-xs rounded-full bg-brand/10 text-brand border border-brand/20"
                >
                  {tool}
                </span>
              ))}
            </div>
            <p className="text-xs text-gray-500">{cat.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-10 text-center"
      >
        <p className="text-gray-400 text-sm">
          核心方法论：
          <span className="text-brand font-medium"> "人定标准，AI 执行" </span>
          —— 把人的精力释放到审美决策与策略把控
        </p>
      </motion.div>
    </div>
  );
}
