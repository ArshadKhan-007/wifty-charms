import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-charm-pink-50 via-charm-lavender-50 to-charm-aqua-50 dark:from-charm-dark dark:to-charm-dark-card px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md"
      >
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          className="text-8xl mb-6"
        >
          🔮
        </motion.div>
        <h1 className="font-playfair font-black text-8xl bg-gradient-to-r from-charm-pink-400 to-charm-lavender-400 bg-clip-text text-transparent mb-4">
          404
        </h1>
        <h2 className="font-playfair font-bold text-2xl text-gray-800 dark:text-white mb-3">
          Oops! Page Not Found ✨
        </h2>
        <p className="text-gray-800 dark:text-gray-500 mb-8 leading-relaxed">
          Looks like this page got lost in our sparkly world. Let's take you back to the magic!
        </p>
        <div className="flex gap-3 justify-center">
          <Link to="/" className="btn-pink px-8 py-3.5 flex items-center gap-2 text-sm">
            <Sparkles size={16} /> Go Home
          </Link>
          <Link to="/shop" className="btn-outline-pink px-8 py-3.5 text-sm">Browse Shop</Link>
        </div>
      </motion.div>
    </div>
  );
}
