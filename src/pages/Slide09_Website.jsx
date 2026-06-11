import { motion } from 'framer-motion';

export default function Slide09_Website() {
  return (
    <div className="slide-content" style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #111 100%)' }}>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-10 text-center"
      >
        官方网站<span className="text-brand">前端重建</span>
      </motion.h2>

      <div className="flex gap-8 max-w-5xl w-full mb-10">
        {/* Before */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1 card-glass p-6"
        >
          <div className="text-gray-500 text-sm mb-4 font-mono">传统外包模式</div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">开发周期</span>
              <span className="text-red-400 font-mono">2-4 周</span>
            </div>
            <div className="h-px bg-white/5" />
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">沟通成本</span>
              <span className="text-red-400">高</span>
            </div>
            <div className="h-px bg-white/5" />
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">修改灵活性</span>
              <span className="text-red-400">低</span>
            </div>
            <div className="h-px bg-white/5" />
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">综合成本</span>
              <span className="text-red-400 font-mono">￥￥￥</span>
            </div>
          </div>
        </motion.div>

        {/* Arrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center"
        >
          <div className="text-brand text-3xl">→</div>
        </motion.div>

        {/* After */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex-1 card-glass p-6 border-brand/30"
        >
          <div className="text-brand text-sm mb-4 font-mono">AI 协作模式</div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">开发周期</span>
              <span className="text-brand font-bold font-mono">小时级</span>
            </div>
            <div className="h-px bg-white/5" />
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">沟通成本</span>
              <span className="text-brand">低</span>
            </div>
            <div className="h-px bg-white/5" />
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">修改灵活性</span>
              <span className="text-brand">高</span>
            </div>
            <div className="h-px bg-white/5" />
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">综合成本</span>
              <span className="text-brand font-bold font-mono">人力成本</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Screenshot */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="max-w-4xl w-full"
      >
        <div className="card-glass p-2">
          <img
            src="/images/website.jpg"
            alt="轻舟智航官网"
            className="w-full rounded-lg"
          />
        </div>
        <p className="text-center text-xs text-gray-500 mt-3">
          前端开发已完成，进入与外部设计公司联合设计阶段
        </p>
      </motion.div>
    </div>
  );
}
