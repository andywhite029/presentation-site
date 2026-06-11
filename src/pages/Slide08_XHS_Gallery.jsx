import { motion } from 'framer-motion';

const notes = [
  { title: '轻舟无人物流车，替代传统运力', img: '/images/xhs-1.jpg', exposure: '21,000', type: '技术科普' },
  { title: '新上车型50款，轻舟在路上', img: '/images/xhs-2.jpg', exposure: '15,000', type: '产品动态' },
  { title: '我在轻舟智航工作，这个公司怎么样', img: '/images/xhs-3.jpg', exposure: '5,800', type: '互动玩法' },
];

export default function Slide08_XHS_Gallery() {
  return (
    <div className="slide-content" style={{ background: '#0a0a0a' }}>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-12 text-center"
      >
        精选笔记<span className="text-brand">画廊</span>
      </motion.h2>

      <div className="flex gap-8 max-w-5xl w-full items-center justify-center">
        {notes.map((note, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.15, duration: 0.7 }}
            className="flex-1 max-w-xs"
          >
            <div className="card-glass overflow-hidden group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={note.img}
                  alt={note.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 text-[10px] rounded bg-brand/10 text-brand border border-brand/20">
                    {note.type}
                  </span>
                  <span className="text-xs text-gray-500">👁 {note.exposure}</span>
                </div>
                <p className="text-sm text-gray-300 line-clamp-2">{note.title}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
