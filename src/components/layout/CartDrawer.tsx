import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, total } = useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full sm:w-96 bg-white dark:bg-charm-dark-card z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-charm-pink-100 dark:border-charm-dark-border">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-charm-pink-500" />
                <h2 className="font-bold text-lg dark:text-white">My Bag</h2>
                {items.length > 0 && (
                  <span className="bg-charm-pink-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {items.reduce((s, i) => s + i.quantity, 0)}
                  </span>
                )}
              </div>
              <button onClick={closeCart} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-charm-dark-border transition-colors">
                <X size={20} className="text-gray-800" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <AnimatePresence>
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center h-full gap-4 text-center"
                  >
                    <div className="text-6xl floating">🛍️</div>
                    <p className="font-bold text-gray-800 dark:text-gray-300">Your bag is empty!</p>
                    <p className="text-sm text-gray-700">Add some charms to brighten your day ✨</p>
                    <Link to="/shop" onClick={closeCart} className="btn-pink px-6 py-2.5 text-sm">
                      Shop Now
                    </Link>
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={`${item.product.id}-${item.selectedVariant.color}`}
                      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                      className="flex gap-3 p-3 rounded-2xl bg-charm-pink-50 dark:bg-charm-dark-border"
                    >
                      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                        <img
                          src={item.selectedVariant.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-gray-800 dark:text-white truncate">{item.product.name}</p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <div
                            className="w-3 h-3 rounded-full border border-gray-200"
                            style={{ backgroundColor: item.selectedVariant.colorHex }}
                          />
                          <span className="text-xs text-gray-800">{item.selectedVariant.color}</span>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-bold text-charm-pink-600">₹{item.product.price * item.quantity}</span>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => updateQty(item.product.id, item.selectedVariant.color, item.quantity - 1)}
                              className="w-6 h-6 rounded-full bg-white dark:bg-charm-dark-card flex items-center justify-center shadow-sm hover:bg-charm-pink-100 transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-6 text-center text-sm font-semibold dark:text-white">{item.quantity}</span>
                            <button
                              onClick={() => updateQty(item.product.id, item.selectedVariant.color, item.quantity + 1)}
                              className="w-6 h-6 rounded-full bg-charm-pink-500 text-white flex items-center justify-center shadow-sm hover:bg-charm-pink-600 transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id, item.selectedVariant.color)}
                        className="self-start p-1.5 rounded-full hover:bg-red-50 text-gray-700 hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-charm-pink-100 dark:border-charm-dark-border space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-800 dark:text-gray-300 font-medium">Subtotal</span>
                  <span className="font-bold text-xl text-charm-pink-600">₹{total()}</span>
                </div>
                {total() < 499 && (
                  <p className="text-xs text-center text-gray-700">
                    Add <span className="font-bold text-charm-mint-500">₹{499 - total()}</span> more for free shipping! 🚚
                  </p>
                )}
                <Link
                  to="/cart"
                  onClick={closeCart}
                  className="w-full btn-pink py-3 flex items-center justify-center gap-2 text-sm font-bold"
                >
                  View Cart & Checkout <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
