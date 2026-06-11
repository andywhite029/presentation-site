import { motion } from 'framer-motion';

export default function Slide07_XHS_Viral() {
  return (
    <div className="slide-content" style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #111 100%)' }}>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-12 text-center"
      >
        爆款笔记<span className="text-brand">解析</span>
      </motion.h2>

      <div className="flex items-center gap-12 max-w-5xl w-full">
        {/* Left: Note screenshot */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-shrink-0 w-80"
        >
          <div className="card-glass p-3 overflow-hidden">
            <div className="aspect-[3/4] bg-gradient-to-b from-brand/20 to-dark-800 rounded-lg flex items-center justify-center relative overflow-hidden">
              <div className="text-center p-6">
                <div className="text-4xl mb-4">💬</div>
                <h3 className="text-xl font-bold mb-2">Ask me anything！！！</h3>
                <p className="text-xs text-gray-400">技术科普 × 互动玩法</p>
                <div className="mt-6 flex justify-center gap-4 text-xs text-gray-500">
                  <span>👁 40,796</span>
                  <span>❤ 263 涨粉</span>
                </div>
              </div>
              <div className="absolute top-2 right-2 px-2 py-1 bg-brand text-dark-900 text-xs font-bold rounded">
                TOP 1
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Data */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1"
        >
          <div className="space-y-6">
            <div className="flex items-baseline gap-3">
              <span className="text-5xl font-bold text-brand">40,796</span>
              <span className="text-gray-400">单篇曝光</span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-5xl font-bold text-brand">+263</span>
              <span className="text-gray-400">单篇涨粉</span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-5xl font-bold text-brand">51%</span>
              <span className="text-gray-400">总互动量贡献</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-10 p-5 border-l-2 border-brand bg-brand/5"
          >
            <p className="text-sm text-gray-300 leading-relaxed">
              强互动形式 + 技术话题在智驾圈层具备高穿透力，
              这一内容模型可复制至未来技术传播项目中
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
