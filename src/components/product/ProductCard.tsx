import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useState } from 'react';

interface Props {
  product: Product;
  showVariants?: boolean;
}

export default function ProductCard({ product, showVariants = true }: Props) {
  const [hovered, setHovered] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [addedToCart, setAddedToCart] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const { toggle, has } = useWishlistStore();
  const isWishlisted = has(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, selectedVariant);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1500);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggle(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="card-charm group relative flex flex-col overflow-hidden"
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {product.badge && (
          <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-white shadow-sm text-gray-900">
            {product.badge}
          </span>
        )}
        {product.discount > 0 && (
          <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-charm-pink-500 text-white">
            -{product.discount}%
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <motion.button
        whileTap={{ scale: 0.8 }}
        onClick={handleWishlist}
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center"
      >
        <Heart
          size={14}
          className={isWishlisted ? 'text-charm-pink-500' : 'text-gray-700'}
          fill={isWishlisted ? '#ff6b9d' : 'none'}
        />
      </motion.button>

      {/* Product Image */}
      <Link to={`/product/${product.slug}`}>
        <div className="product-img-wrap aspect-square">
          <img
            src={hovered && selectedVariant.images[1] ? selectedVariant.images[1] : selectedVariant.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </Link>

      {/* Quick View on hover */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="absolute bottom-[130px] left-0 right-0 flex justify-center pointer-events-none"
      >
        <Link
          to={`/product/${product.slug}`}
          className="pointer-events-auto flex items-center gap-1.5 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-gray-900 shadow-lg"
        >
          <Eye size={12} /> Quick View
        </Link>
      </motion.div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        {/* Category */}
        <span className="text-[10px] font-semibold text-charm-lavender-500 uppercase tracking-wider">
          {product.category}
        </span>

        {/* Name */}
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-bold text-sm text-gray-800 dark:text-white leading-snug hover:text-charm-pink-500 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={11}
                className={i < Math.round(product.rating) ? 'text-charm-pink-400' : 'text-gray-400'}
                fill={i < Math.round(product.rating) ? '#ff6b9d' : '#e5e7eb'}
              />
            ))}
          </div>
          <span className="text-[10px] text-gray-700">({product.reviewCount})</span>
        </div>

        {/* Variant Selector */}
        {showVariants && product.variants.length > 1 && (
          <div className="flex items-center gap-1.5">
            {product.variants.map((v) => (
              <button
                key={v.color}
                title={v.color}
                onClick={() => setSelectedVariant(v)}
                className={`w-5 h-5 rounded-full border-2 transition-transform ${
                  selectedVariant.color === v.color
                    ? 'border-charm-pink-500 scale-110'
                    : 'border-gray-200 hover:scale-105'
                }`}
                style={{ backgroundColor: v.colorHex }}
              />
            ))}
          </div>
        )}

        {/* Price + Cart */}
        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="font-bold text-lg text-charm-pink-600">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-gray-700 line-through ml-1.5">₹{product.originalPrice}</span>
            )}
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleAddToCart}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              addedToCart
                ? 'bg-charm-mint-400 text-white'
                : 'btn-pink'
            }`}
          >
            <ShoppingBag size={13} />
            {addedToCart ? 'Added! ✓' : 'Add'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
