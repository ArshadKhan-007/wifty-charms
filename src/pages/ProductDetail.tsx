import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingBag, Truck, RefreshCw, Star, ChevronLeft, ChevronRight, Minus, Plus, Share2
} from 'lucide-react';
import { mockProducts } from '../data/mockData';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import ProductCard from '../components/product/ProductCard';
import type { ProductVariant } from '../types';

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = mockProducts.find((p) => p.slug === slug);

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product?.variants[0]!);
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [tab, setTab] = useState<'desc' | 'shipping' | 'reviews'>('desc');

  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { toggle, has } = useWishlistStore();

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="text-5xl">😔</div>
        <p className="font-bold text-gray-800">Product not found</p>
        <button onClick={() => navigate('/shop')} className="btn-pink px-6 py-2.5 text-sm">Back to Shop</button>
      </div>
    );
  }

  const related = mockProducts.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4);
  const images = selectedVariant.images;
  const isWishlisted = has(product.id);
  const deliveryDate = new Date(Date.now() + product.shippingDays * 86400000).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });

  const handleAddToCart = () => {
    addItem(product, selectedVariant, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
    openCart();
  };

  const handleBuyNow = () => {
    addItem(product, selectedVariant, qty);
    navigate('/checkout');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-gray-700 mb-6">
        <button onClick={() => navigate('/')} className="hover:text-charm-pink-500">Home</button>
        <span>/</span>
        <button onClick={() => navigate('/shop')} className="hover:text-charm-pink-500">Shop</button>
        <span>/</span>
        <span className="text-gray-800 dark:text-gray-300">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 mb-16">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="relative rounded-3xl overflow-hidden aspect-square bg-charm-pink-50 dark:bg-charm-dark-card">
            <AnimatePresence mode="wait">
              <motion.img
                key={`${selectedVariant.color}-${activeImg}`}
                initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                src={images[activeImg]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            {images.length > 1 && (
              <>
                <button onClick={() => setActiveImg((a) => (a - 1 + images.length) % images.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 flex items-center justify-center shadow">
                  <ChevronLeft size={18} />
                </button>
                <button onClick={() => setActiveImg((a) => (a + 1) % images.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 flex items-center justify-center shadow">
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>
          <div className="flex gap-3">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all ${activeImg === i ? 'border-charm-pink-500' : 'border-transparent'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-5">
          <div>
            <span className="text-xs font-bold text-charm-lavender-500 uppercase tracking-wider">{product.category}</span>
            <h1 className="font-playfair font-bold text-3xl text-gray-800 dark:text-white mt-1">{product.name}</h1>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill={i < Math.round(product.rating) ? '#ff6b9d' : '#e5e7eb'} className={i < Math.round(product.rating) ? 'text-charm-pink-400' : 'text-gray-400'} />
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-800 dark:text-gray-300">{product.rating} ({product.reviewCount} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="font-playfair font-black text-4xl text-charm-pink-600">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-gray-700 line-through text-lg">₹{product.originalPrice}</span>
                <span className="bg-charm-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full">-{product.discount}%</span>
              </>
            )}
          </div>

          {/* Variants */}
          <div>
            <p className="text-sm font-bold text-gray-900 dark:text-gray-200 mb-2">
              Color: <span className="text-charm-pink-500">{selectedVariant.color}</span>
            </p>
            <div className="flex gap-3">
              {product.variants.map((v) => (
                <motion.button
                  key={v.color}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => { setSelectedVariant(v); setActiveImg(0); }}
                  title={v.color}
                  className={`w-10 h-10 rounded-full border-4 transition-all ${selectedVariant.color === v.color ? 'border-charm-pink-500 scale-110' : 'border-gray-200 hover:border-charm-pink-300'}`}
                  style={{ backgroundColor: v.colorHex }}
                />
              ))}
            </div>
          </div>

          {/* Qty */}
          <div className="flex items-center gap-4">
            <p className="text-sm font-bold text-gray-900 dark:text-gray-200">Qty:</p>
            <div className="flex items-center gap-3 bg-charm-pink-50 dark:bg-charm-dark-card rounded-2xl px-4 py-2">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="text-gray-800 hover:text-charm-pink-500"><Minus size={16} /></button>
              <span className="font-bold text-lg w-8 text-center dark:text-white">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="text-gray-800 hover:text-charm-pink-500"><Plus size={16} /></button>
            </div>
            <span className="text-xs text-gray-700">{selectedVariant.stock} in stock</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-3">
            <motion.button whileTap={{ scale: 0.97 }} onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-sm transition-all ${added ? 'bg-charm-mint-400 text-white' : 'btn-pink'}`}>
              <ShoppingBag size={18} /> {added ? 'Added to Bag ✓' : 'Add to Bag'}
            </motion.button>
            <motion.button whileTap={{ scale: 0.97 }} onClick={handleBuyNow}
              className="flex-1 btn-lavender flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-sm">
              Buy Now ⚡
            </motion.button>
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => toggle(product)}
              className={`w-14 rounded-2xl border-2 flex items-center justify-center transition-all ${isWishlisted ? 'border-charm-pink-500 bg-charm-pink-50' : 'border-gray-200 hover:border-charm-pink-300'}`}>
              <Heart size={20} fill={isWishlisted ? '#ff6b9d' : 'none'} className={isWishlisted ? 'text-charm-pink-500' : 'text-gray-700'} />
            </motion.button>
          </div>

          {/* Shipping Info */}
          <div className="space-y-3 p-4 rounded-2xl bg-charm-pink-50 dark:bg-charm-dark-card">
            <div className="flex items-center gap-3 text-sm">
              <Truck size={18} className="text-charm-mint-500" />
              <span className="text-gray-800 dark:text-gray-300">
                Estimated delivery: <strong className="text-gray-800 dark:text-white">{deliveryDate}</strong>
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <RefreshCw size={18} className="text-charm-lavender-500" />
              <span className="text-gray-800 dark:text-gray-300">
                {product.replacementDays}-day easy replacement policy
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Share2 size={18} className="text-charm-aqua-400" />
              <span className="text-gray-800 dark:text-gray-300">Ships from Darbhanga, Bihar within 24 hours</span>
            </div>
          </div>

          {/* Tabs */}
          <div>
            <div className="flex gap-4 border-b border-charm-pink-100 dark:border-charm-dark-border mb-4">
              {(['desc', 'shipping', 'reviews'] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)}
                  className={`pb-2 text-sm font-semibold capitalize border-b-2 -mb-px transition-colors ${tab === t ? 'border-charm-pink-500 text-charm-pink-500' : 'border-transparent text-gray-700'}`}>
                  {t === 'desc' ? 'Description' : t === 'shipping' ? 'Shipping' : 'Reviews'}
                </button>
              ))}
            </div>
            <div className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">
              {tab === 'desc' && <p>{product.description}</p>}
              {tab === 'shipping' && (
                <div className="space-y-2">
                  <p>• Standard delivery in {product.shippingDays} business days</p>
                  <p>• Free shipping on orders above ₹499</p>
                  <p>• Tracking available after dispatch</p>
                  <p>• Ships in premium kawaii gift packaging 🎀</p>
                </div>
              )}
              {tab === 'reviews' && (
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="p-3 rounded-xl bg-charm-pink-50 dark:bg-charm-dark-card">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, s) => <Star key={s} size={11} fill="#ff6b9d" className="text-charm-pink-400" />)}</div>
                        <span className="text-xs font-bold text-gray-900 dark:text-white">Verified Purchase</span>
                      </div>
                      <p className="text-xs text-gray-800">Amazing quality! Exactly as shown. Will order again 💕</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section>
          <div className="text-center mb-8">
            <p className="font-dancing text-xl text-charm-pink-400">you might also love</p>
            <h2 className="font-playfair font-bold text-2xl text-gray-800 dark:text-white">Related Products ✦</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </motion.div>
  );
}
