import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { mockCategories } from '../../data/mockData';

const blobColors = [
  'from-charm-pink-200 to-charm-pink-400',
  'from-charm-lavender-200 to-charm-lavender-400',
  'from-charm-aqua-200 to-charm-aqua-400',
  'from-charm-mint-200 to-charm-mint-400',
];

export default function CategoryGrid() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Section Title */}
      <div className="text-center mb-10">
        <p className="font-dancing text-2xl text-charm-pink-400 mb-1">shop by</p>
        <h2 className="font-playfair font-bold text-3xl md:text-4xl text-gray-800 dark:text-white">
          Collections
          <span className="text-charm-pink-400"> ✦</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {mockCategories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, type: 'spring', stiffness: 200 }}
          >
            <Link to={`/shop?category=${cat.slug}`} className="flex flex-col items-center gap-3 group">
              <div
                className={`category-blob w-36 h-36 md:w-44 md:h-44 bg-gradient-to-br ${blobColors[i]} flex flex-col items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow`}
              >
                <span className="text-4xl md:text-5xl">{cat.icon}</span>
                <span className="font-dancing font-bold text-lg md:text-xl text-white mt-1 drop-shadow">
                  {cat.name}
                </span>
              </div>
              <div className="text-center">
                <p className="font-semibold text-sm text-gray-900 dark:text-gray-200 group-hover:text-charm-pink-500 transition-colors">
                  {cat.name}
                </p>
                <p className="text-xs text-gray-700">{cat.productCount} items →</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
