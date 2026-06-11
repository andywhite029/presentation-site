import { motion } from 'framer-motion';

const data = [
  { type: '技术科普', count: 8, exposure: 45000, engagement: 5.2 },
  { type: '活动事件', count: 5, exposure: 52000, engagement: 6.8 },
  { type: '互动玩法', count: 3, exposure: 28000, engagement: 8.1 },
  { type: '产品动态', count: 9, exposure: 25000, engagement: 3.4 },
];

const maxExposure = Math.max(...data.map((d) => d.exposure));
const maxEngagement = Math.max(...data.map((d) => d.engagement));

export default function Slide06_XHS_Analysis() {
  return (
    <div className="slide-content" style={{ background: '#0a0a0a' }}>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-12 text-center"
      >
        内容类型<span className="text-brand">效果矩阵</span>
      </motion.h2>

      <div className="max-w-5xl w-full">
        {/* Header */}
        <div className="grid grid-cols-5 gap-4 text-xs text-gray-500 mb-4 px-4">
          <div>内容类型</div>
          <div className="text-center">笔记数</div>
          <div className="text-center">总曝光</div>
          <div className="text-center">平均互动率</div>
          <div className="text-center">曝光占比</div>
        </div>

        {data.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
            className="grid grid-cols-5 gap-4 items-center py-4 px-4 border-b border-white/5 hover:bg-white/[0.02] transition-colors"
          >
            <div className="font-medium">{item.type}</div>
            <div className="text-center text-gray-400">{item.count} 篇</div>
            <div className="text-center">
              <span className="text-brand font-mono">{item.exposure.toLocaleString()}</span>
            </div>
            <div className="text-center">
              <span className={`font-mono ${item.engagement > 6 ? 'text-brand' : 'text-gray-400'}`}>
                {item.engagement}%
              </span>
            </div>
            <div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(item.exposure / maxExposure) * 100}%` }}
                transition={{ delay: 0.5 + i * 0.15, duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
                className="absolute top-0 left-0 h-full bg-brand/60 rounded-full"
              />
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-10 card-glass p-6 max-w-3xl"
      >
        <div className="flex items-start gap-3">
          <span className="text-brand text-xl">💡</span>
          <div>
            <p className="text-sm font-medium mb-1">核心洞察</p>
            <p className="text-sm text-gray-400">
              <span className="text-brand">"互动玩法 + 技术话题"</span> 组合在智驾圈层穿透力最强，
              北京车展事件内容贡献 40%+ 总曝光，事件营销能有效将线下流量转化为品牌私域资产
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
