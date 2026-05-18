import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, Tag, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { mockCoupons } from '../data/mockData';

export default function Cart() {
  const { items, removeItem, updateQty, total, clearCart } = useCartStore();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<typeof mockCoupons[0] | null>(null);
  const [couponError, setCouponError] = useState('');
  const navigate = useNavigate();

  const subtotal = total();
  const shipping = subtotal >= 499 ? 0 : 49;
  const discount = appliedCoupon
    ? appliedCoupon.type === 'percentage'
      ? Math.min(Math.round(subtotal * appliedCoupon.value / 100), appliedCoupon.maxDiscount ?? Infinity)
      : appliedCoupon.value
    : 0;
  const finalTotal = subtotal + shipping - discount;

  const handleApplyCoupon = () => {
    const found = mockCoupons.find((c) => c.code === couponCode.toUpperCase());
    if (!found) { setCouponError('Invalid coupon code'); return; }
    if (subtotal < found.minOrder) { setCouponError(`Minimum order ₹${found.minOrder} required`); return; }
    setAppliedCoupon(found);
    setCouponError('');
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-7xl floating">🛍️</motion.div>
        <h2 className="font-playfair font-bold text-3xl text-gray-800 dark:text-white">Your bag is empty!</h2>
        <p className="text-gray-700">Add some charms to brighten your day ✨</p>
        <Link to="/shop" className="btn-pink px-8 py-3.5 text-sm font-bold">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-playfair font-bold text-3xl text-gray-800 dark:text-white mb-8">
        My Bag <span className="text-charm-pink-400">({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <motion.div
              key={`${item.product.id}-${item.selectedVariant.color}`}
              layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-charm-dark-card shadow-sm border border-charm-pink-50 dark:border-charm-dark-border"
            >
              <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                <img src={item.selectedVariant.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.product.slug}`} className="font-bold text-sm text-gray-800 dark:text-white hover:text-charm-pink-500 line-clamp-2">
                  {item.product.name}
                </Link>
                <div className="flex items-center gap-1.5 mt-1">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.selectedVariant.colorHex }} />
                  <span className="text-xs text-gray-700">{item.selectedVariant.color}</span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2 bg-charm-pink-50 dark:bg-charm-dark-border rounded-xl px-3 py-1.5">
                    <button onClick={() => updateQty(item.product.id, item.selectedVariant.color, item.quantity - 1)}>
                      <Minus size={14} className="text-gray-800" />
                    </button>
                    <span className="font-bold text-sm dark:text-white w-6 text-center">{item.quantity}</span>
                    <button onClick={() => updateQty(item.product.id, item.selectedVariant.color, item.quantity + 1)}>
                      <Plus size={14} className="text-charm-pink-500" />
                    </button>
                  </div>
                  <span className="font-bold text-lg text-charm-pink-600">₹{item.product.price * item.quantity}</span>
                  <button onClick={() => removeItem(item.product.id, item.selectedVariant.color)} className="text-gray-500 hover:text-red-400 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
          <button onClick={clearCart} className="text-xs text-gray-700 hover:text-red-400 transition-colors">
            Clear all items
          </button>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card-charm p-6 sticky top-24">
            <h2 className="font-bold text-lg text-gray-800 dark:text-white mb-5">Order Summary</h2>

            {/* Coupon */}
            <div className="mb-5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700" />
                  <input
                    placeholder="Coupon code"
                    value={couponCode}
                    onChange={(e) => { setCouponCode(e.target.value); setCouponError(''); }}
                    className="w-full pl-8 pr-3 py-2.5 rounded-xl border-2 border-charm-pink-200 focus:border-charm-pink-400 focus:outline-none text-sm bg-white dark:bg-charm-dark-card dark:text-white"
                  />
                </div>
                <button onClick={handleApplyCoupon} className="btn-pink px-4 py-2.5 text-xs">Apply</button>
              </div>
              {couponError && <p className="text-red-400 text-xs mt-1">{couponError}</p>}
              {appliedCoupon && (
                <div className="flex items-center justify-between mt-2 bg-charm-mint-50 border border-charm-mint-200 rounded-xl px-3 py-2">
                  <span className="text-xs font-bold text-charm-mint-600">🎉 {appliedCoupon.code} applied!</span>
                  <button onClick={() => { setAppliedCoupon(null); setCouponCode(''); }} className="text-xs text-gray-700 hover:text-red-400">Remove</button>
                </div>
              )}
            </div>

            {/* Summary Rows */}
            <div className="space-y-3 text-sm mb-5">
              <div className="flex justify-between text-gray-800 dark:text-gray-300">
                <span>Subtotal</span><span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-800 dark:text-gray-300">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-charm-mint-500 font-semibold' : ''}>{shipping === 0 ? 'FREE 🚚' : `₹${shipping}`}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-charm-mint-500 font-semibold">
                  <span>Coupon Discount</span><span>-₹{discount}</span>
                </div>
              )}
              <div className="border-t border-charm-pink-100 dark:border-charm-dark-border pt-3 flex justify-between font-bold text-lg text-gray-800 dark:text-white">
                <span>Total</span><span className="text-charm-pink-600">₹{finalTotal}</span>
              </div>
            </div>

            {subtotal < 499 && (
              <p className="text-xs text-center text-gray-700 mb-4">
                Add <span className="font-bold text-charm-mint-500">₹{499 - subtotal}</span> more for free shipping!
              </p>
            )}

            <button onClick={() => navigate('/checkout')} className="w-full btn-pink py-4 flex items-center justify-center gap-2 font-bold text-sm">
              Proceed to Checkout <ArrowRight size={16} />
            </button>
            <Link to="/shop" className="flex items-center justify-center gap-2 mt-3 text-xs text-gray-700 hover:text-charm-pink-500 transition-colors">
              <ShoppingBag size={14} /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
