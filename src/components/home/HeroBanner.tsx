import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { heroSlides } from '../../data/mockData';

// Decorative SVG flower
const FlowerSVG = ({ size = 40, color = '#FFB5C8', style = {} }: { size?: number; color?: string; style?: React.CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={style} className="flower-decoration">
    {[0, 60, 120, 180, 240, 300].map((deg, i) => (
      <ellipse key={i} cx="50" cy="22" rx="12" ry="20" fill={color} opacity="0.85"
        transform={`rotate(${deg} 50 50)`} />
    ))}
    <circle cx="50" cy="50" r="14" fill="white" />
    <circle cx="50" cy="50" r="8" fill={color} />
  </svg>
);

const StarSVG = ({ size = 24, color = '#FFD700', style = {} }: { size?: number; color?: string; style?: React.CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={style} className="flower-decoration">
    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" fill={color} />
  </svg>
);

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % heroSlides.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + heroSlides.length) % heroSlides.length);
  };

  useEffect(() => {
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next]);

  const slide = heroSlides[current];

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
  };

  return (
    <div className="relative overflow-hidden rounded-none md:rounded-3xl mx-0 md:mx-6 my-4 min-h-[420px] md:min-h-[500px]">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: 'tween', duration: 0.5, ease: 'easeInOut' }}
          className={`absolute inset-0 flex items-center`}
          style={{
            background: current === 0
              ? 'linear-gradient(135deg, #FFE4EF 0%, #F5E6FF 50%, #E6F5FF 100%)'
              : current === 1
              ? 'linear-gradient(135deg, #F5E6FF 0%, #FFE4EF 50%, #E6FFE4 100%)'
              : 'linear-gradient(135deg, #E6F5FF 0%, #E6FFE4 50%, #F5E6FF 100%)',
          }}
        >
          {/* Decorative elements */}
          <FlowerSVG size={80} color="#FFB5C8" style={{ position: 'absolute', top: '10%', left: '5%' }} />
          <FlowerSVG size={50} color="#D4B5FF" style={{ position: 'absolute', bottom: '15%', left: '12%' }} />
          <FlowerSVG size={60} color="#B5ECFF" style={{ position: 'absolute', top: '20%', right: '8%' }} />
          <FlowerSVG size={40} color="#B5FFD9" style={{ position: 'absolute', bottom: '10%', right: '20%' }} />
          <StarSVG size={30} color="#FFD700" style={{ position: 'absolute', top: '30%', left: '30%' }} />
          <StarSVG size={20} color="#FF8FB5" style={{ position: 'absolute', bottom: '35%', right: '35%' }} />

          <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid md:grid-cols-2 gap-8 items-center">
            {/* Text Content */}
            <div className="z-10 order-2 md:order-1">
              <motion.span
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="inline-block font-dancing text-xl text-charm-pink-500 mb-2"
              >
                {slide.tagline}
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="font-playfair font-black text-5xl md:text-6xl lg:text-7xl text-gray-800 leading-tight whitespace-pre-line"
              >
                {slide.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="font-dancing text-2xl text-gray-800 mt-2 mb-6"
              >
                {slide.subtitle}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                className="flex gap-3"
              >
                <Link to={slide.link} className="btn-pink px-8 py-3.5 text-sm font-bold">
                  {slide.cta} →
                </Link>
                <Link to="/shop" className="btn-outline-pink px-6 py-3.5 text-sm font-bold">
                  All Collections
                </Link>
              </motion.div>
            </div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.5 }}
              className="order-1 md:order-2 relative flex justify-center"
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <div className="blob-shape absolute inset-0 bg-white/60 blur-sm" />
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="relative z-10 w-full h-full object-cover rounded-[40%] shadow-2xl"
                />
                <div className="floating absolute -top-4 -right-4 z-20">
                  <div className="bg-white rounded-2xl px-3 py-2 shadow-xl">
                    <div className="text-[10px] text-gray-800">New drop ✨</div>
                    <div className="text-sm font-bold text-charm-pink-600">Just arrived!</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Nav Buttons */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white transition-colors"
      >
        <ChevronLeft size={20} className="text-gray-900" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white transition-colors"
      >
        <ChevronRight size={20} className="text-gray-900" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
            className={`h-2 rounded-full transition-all ${i === current ? 'w-8 bg-charm-pink-500' : 'w-2 bg-charm-pink-300'}`}
          />
        ))}
      </div>
    </div>
  );
}
