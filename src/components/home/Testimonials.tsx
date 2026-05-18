import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { mockTestimonials } from '../../data/mockData';

export default function Testimonials() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <p className="font-dancing text-2xl text-charm-pink-400 mb-1">what they say</p>
        <h2 className="font-playfair font-bold text-3xl md:text-4xl text-gray-800 dark:text-white">
          Happy Charm Girls <span className="text-charm-pink-400">💕</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {mockTestimonials.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="card-charm p-6 flex flex-col gap-4"
          >
            <Quote size={24} className="text-charm-pink-200" fill="currentColor" />
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} size={14} className={s < t.rating ? 'text-charm-pink-400' : 'text-gray-400'} fill={s < t.rating ? '#ff6b9d' : '#e5e7eb'} />
              ))}
            </div>
            <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed flex-1">"{t.text}"</p>
            <div className="flex items-center gap-3">
              <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full border-2 border-charm-pink-200" />
              <div>
                <p className="font-bold text-sm text-gray-800 dark:text-white">{t.name}</p>
                <p className="text-xs text-charm-pink-400">Verified · {t.product}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
