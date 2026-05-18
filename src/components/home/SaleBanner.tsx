import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calc = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) return;
      setTimeLeft({
        hours: Math.floor(diff / 3_600_000) % 24,
        minutes: Math.floor(diff / 60_000) % 60,
        seconds: Math.floor(diff / 1_000) % 60,
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
}

// Initialize target outside component to avoid infinite re-renders
const saleTargetDate = new Date(Date.now() + 8 * 3_600_000 + 37 * 60_000 + 15_000);

export default function SaleBanner() {
  const { hours, minutes, seconds } = useCountdown(saleTargetDate);

  return (
    <section className="mx-4 sm:mx-6 lg:mx-8 my-12 rounded-3xl overflow-hidden relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-charm-pink-500 via-charm-lavender-500 to-charm-aqua-400" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.15)_0%,transparent_60%)]" />

      {/* Decorative circles */}
      <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10" />
      <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-white/10" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10 md:py-14 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left */}
        <div className="text-white text-center md:text-left">
          <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
            <Zap size={18} fill="white" className="text-yellow-300" />
            <span className="font-bold text-sm tracking-widest uppercase opacity-90">Flash Sale</span>
          </div>
          <h2 className="font-playfair font-black text-4xl md:text-5xl mb-2">Up to 50% Off!</h2>
          <p className="font-dancing text-xl opacity-90">On jewellery, bracelets & more ✨</p>
        </div>

        {/* Countdown */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-white/80 text-sm font-semibold">Ends in</p>
          <div className="flex gap-3">
            {[
              { value: hours, label: 'HRS' },
              { value: minutes, label: 'MIN' },
              { value: seconds, label: 'SEC' },
            ].map(({ value, label }, i) => (
              <div key={label} className="flex items-start gap-1">
                <div className="countdown-box dark:bg-charm-dark-card">
                  <motion.span
                    key={value}
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="block font-playfair font-bold text-2xl text-charm-pink-600 dark:text-charm-pink-400"
                  >
                    {String(value).padStart(2, '0')}
                  </motion.span>
                  <span className="block text-[9px] font-bold text-gray-700 tracking-widest">{label}</span>
                </div>
                {i < 2 && <span className="font-bold text-xl text-white mt-1">:</span>}
              </div>
            ))}
          </div>
          <Link to="/shop?filter=sale" className="mt-2 bg-white text-charm-pink-600 font-bold px-8 py-3 rounded-full text-sm hover:bg-charm-pink-50 transition-colors shadow-lg hover:shadow-xl">
            Grab Deals →
          </Link>
        </div>
      </div>
    </section>
  );
}
