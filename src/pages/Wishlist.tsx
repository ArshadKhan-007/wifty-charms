import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import { useWishlistStore } from '../store/wishlistStore';

export default function Wishlist() {
  const { items, clear } = useWishlistStore();
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="font-dancing text-xl text-charm-pink-400">my favourites</p>
          <h1 className="font-playfair font-bold text-3xl text-gray-800 dark:text-white">Wishlist 💕</h1>
        </div>
        {items.length > 0 && (
          <button onClick={clear} className="text-sm text-gray-700 hover:text-red-400 transition-colors">Clear all</button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
          <div className="text-7xl floating"><Heart className="w-20 h-20 text-charm-pink-200" /></div>
          <p className="font-bold text-gray-800 text-lg">No items in wishlist yet!</p>
          <p className="text-gray-700 text-sm">Save products you love here ✨</p>
          <Link to="/shop" className="btn-pink px-8 py-3 text-sm">Browse Collections</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </motion.div>
  );
}
