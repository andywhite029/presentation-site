import { motion } from 'framer-motion';

export default function Slide01_Cover() {
  return (
    <div className="slide-content" style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #111 100%)' }}>
      <div className="flex items-center gap-16 w-full max-w-6xl">
        {/* Left: Photo */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex-shrink-0"
        >
          <div className="relative">
            <div
              className="w-72 h-72 rounded-full overflow-hidden border-2 border-brand/30 animate-pulse-glow"
              style={{ boxShadow: '0 0 60px rgba(21, 204, 138, 0.15)' }}
            >
              <img
                src="/images/photo.jpg"
                alt="史睿康"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* Right: Info */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex-1"
        >
          <div className="mb-6">
            <img
              src="/images/logo-white.jpg"
              alt="QCRAFT"
              className="h-10 opacity-60 mb-8"
            />
          </div>
          <h1 className="text-6xl font-bold mb-4 tracking-tight">
            史睿康
          </h1>
          <p className="text-2xl text-gray-400 mb-2">品牌市场部 · 品牌公关传播</p>
          <div className="h-px w-24 bg-brand/50 my-6" />
          <p className="text-xl text-brand font-medium tracking-wide">
            转正述职汇报
          </p>
          <p className="text-sm text-gray-500 mt-2">2026.06</p>
        </motion.div>
      </div>
    </div>
  );
}
