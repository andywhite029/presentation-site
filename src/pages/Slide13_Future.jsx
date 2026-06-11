import { motion } from 'framer-motion';

const plans = [
  {
    period: '3 个月内',
    title: '品牌内容升级',
    desc: '持续运营小红书等平台，重点发力高质量视频内容制作',
  },
  {
    period: '3-6 个月',
    title: 'AI 工具深化',
    desc: '探索 AI 在品牌传播全链路中的赋能场景，推动团队工作流标准化',
  },
  {
    period: '6-12 个月',
    title: 'B 端品牌拓展',
    desc: '主动参与面向 B 端销售的品牌项目，完善全链路认知',
  },
];

export default function Slide13_Future() {
  return (
    <div className="slide-content" style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #111 100%)' }}>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-10 text-center"
      >
        未来<span className="text-brand">规划</span>
      </motion.h2>

      <div className="max-w-4xl w-full mb-12">
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[120px] top-0 bottom-0 w-px bg-white/10" />

          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.2, duration: 0.6 }}
              className="flex items-start gap-8 mb-8 relative"
            >
              <div className="w-[120px] text-right flex-shrink-0">
                <span className="text-brand font-mono text-sm">{plan.period}</span>
              </div>
              <div className="relative">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.2 }}
                  className="absolute -left-[34px] top-1 w-3 h-3 rounded-full bg-brand border-2 border-dark-900"
                />
                <div className="card-glass p-5">
                  <h3 className="text-lg font-semibold mb-2">{plan.title}</h3>
                  <p className="text-sm text-gray-400">{plan.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Growth path */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="flex items-center gap-4 mb-12"
      >
        <span className="text-sm text-gray-500">个人发展路径：</span>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-white/5 text-sm">内容运营</span>
          <span className="text-brand">→</span>
          <span className="px-3 py-1 rounded-full bg-brand/10 text-brand text-sm">品牌策略</span>
          <span className="text-brand">→</span>
          <span className="px-3 py-1 rounded-full bg-brand/20 text-brand border border-brand/30 text-sm font-medium">品牌骨干</span>
        </div>
      </motion.div>

      {/* Closing */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="text-center"
      >
        <h3 className="text-2xl font-bold mb-3">感谢聆听</h3>
        <p className="text-gray-500 text-sm mb-6">恳请领导批准转正</p>
        <div className="flex items-center justify-center gap-6 text-sm text-gray-400">
          <span>andywhite029.github.io</span>
          <span className="text-gray-600">·</span>
          <span>接下来进入 Q&A 环节</span>
        </div>
      </motion.div>
    </div>
  );
}
