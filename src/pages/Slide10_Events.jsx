import { motion } from 'framer-motion';

const events = [
  { name: '北京车展 KV', img: '/images/chezhan-kv.jpg', date: '2026.04', tag: '品牌活动' },
  { name: '车展现场', img: '/images/chezhan-1.jpg', date: '2026.04', tag: '展会' },
  { name: '车展现场', img: '/images/chezhan-2.jpg', date: '2026.04', tag: '展会' },
  { name: '车展现场', img: '/images/chezhan-3.jpg', date: '2026.04', tag: '展会' },
  { name: '车展现场', img: '/images/chezhan-4.jpg', date: '2026.04', tag: '展会' },
  { name: '车展现场', img: '/images/chezhan-5.jpg', date: '2026.04', tag: '展会' },
  { name: '凤凰财经播客', img: '/images/podcast.jpg', date: '2026.05', tag: '媒体合作' },
  { name: '五四青年节', img: '/images/youth-day.jpg', date: '2026.05', tag: '品牌内容' },
];

export default function Slide10_Events() {
  return (
    <div className="slide-content" style={{ background: '#0a0a0a' }}>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-8 text-center"
      >
        品牌活动<span className="text-brand">全景</span>
      </motion.h2>

      <div className="grid grid-cols-4 gap-4 max-w-5xl w-full">
        {events.map((evt, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.05 + i * 0.08, duration: 0.5 }}
            className={`relative overflow-hidden rounded-xl group cursor-pointer ${
              i === 0 ? 'col-span-2 row-span-2' : ''
            }`}
          >
            <img
              src={evt.img}
              alt={evt.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              style={{ aspectRatio: i === 0 ? '1/1' : '4/3' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-3 left-3">
                <span className="px-2 py-0.5 text-[10px] rounded bg-brand/20 text-brand border border-brand/30 mb-1 inline-block">
                  {evt.tag}
                </span>
                <p className="text-sm font-medium">{evt.name}</p>
                <p className="text-xs text-gray-400">{evt.date}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
