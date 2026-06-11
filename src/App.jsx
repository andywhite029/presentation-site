import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Slide01_Cover,
  Slide02_Positioning,
  Slide03_Timeline,
  Slide04_Skills,
  Slide05_XHS_Overview,
  Slide06_XHS_Analysis,
  Slide07_XHS_Viral,
  Slide08_XHS_Gallery,
  Slide09_Website,
  Slide10_Events,
  Slide11_Team,
  Slide12_Value,
  Slide13_Future,
} from './pages';

const slides = [
  Slide01_Cover,
  Slide02_Positioning,
  Slide03_Timeline,
  Slide04_Skills,
  Slide05_XHS_Overview,
  Slide06_XHS_Analysis,
  Slide07_XHS_Viral,
  Slide08_XHS_Gallery,
  Slide09_Website,
  Slide10_Events,
  Slide11_Team,
  Slide12_Value,
  Slide13_Future,
];

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 0,
  }),
};

function App() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback(
    (newDirection) => {
      const next = current + newDirection;
      if (next >= 0 && next < slides.length) {
        setDirection(newDirection);
        setCurrent(next);
      }
    },
    [current]
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        paginate(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        paginate(-1);
      }
    };

    const handleWheel = (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        if (e.deltaX > 50) {
          paginate(1);
        } else if (e.deltaX < -50) {
          paginate(-1);
        }
      } else {
        if (e.deltaY > 50) {
          paginate(1);
        } else if (e.deltaY < -50) {
          paginate(-1);
        }
      }
    };

    let wheelTimeout;
    const throttledWheel = (e) => {
      if (wheelTimeout) return;
      wheelTimeout = setTimeout(() => {
        wheelTimeout = null;
      }, 800);
      handleWheel(e);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('wheel', throttledWheel, { passive: true });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('wheel', throttledWheel);
    };
  }, [paginate]);

  const CurrentSlide = slides[current];
  const progress = ((current + 1) / slides.length) * 100;

  return (
    <div className="slide-container">
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: 'tween', duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
            opacity: { duration: 0.4 },
          }}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            top: 0,
            left: 0,
          }}
        >
          <CurrentSlide />
        </motion.div>
      </AnimatePresence>

      {/* Progress bar */}
      <div className="progress-bar" style={{ width: `${progress}%` }} />

      {/* Page indicator */}
      <div className="page-indicator">
        {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </div>

      {/* Navigation hints */}
      <div className="nav-hint">
        <span>← → 方向键翻页</span>
        <span>·</span>
        <span>滚轮滑动</span>
      </div>

      {/* Click zones */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '15%',
          height: '100%',
          zIndex: 50,
          cursor: current > 0 ? 'w-resize' : 'default',
        }}
        onClick={() => paginate(-1)}
      />
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          width: '15%',
          height: '100%',
          zIndex: 50,
          cursor: current < slides.length - 1 ? 'e-resize' : 'default',
        }}
        onClick={() => paginate(1)}
      />
    </div>
  );
}

export default App;
