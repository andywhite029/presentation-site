import { motion } from 'framer-motion';

export default function Slide02_Positioning() {
  const words = [
    { text: '以', highlight: false },
    { text: 'AI', highlight: true },
    { text: '原生工作流', highlight: true },
    { text: '完成', highlight: false },
    { text: '品牌内容冷启动', highlight: true },
    { text: '、', highlight: false },
    { text: '官网前端重建', highlight: true },
    { text: '与', highlight: false },
    { text: '团队赋能', highlight: true },
  ];

  return (
    <div className="slide-content" style={{ background: '#0a0a0a' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        className="text-center max-w-5xl"
      >
        <div className="text-4xl md:text-5xl font-bold leading-relaxed mb-12">
          {words.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
              className={w.highlight ? 'text-brand glow-text' : 'text-white'}
            >
              {w.text}
            </motion.span>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto"
        >
          验证
          <span className="text-white font-medium"> "技术背景 + AI 工具 + 品牌传播" </span>
          的复合能力模型
          <br />
          在智驾品牌场景中的落地价值
        </motion.div>
      </motion.div>
    </div>
  );
}
