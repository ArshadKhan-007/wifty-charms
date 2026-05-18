import { motion } from 'framer-motion';
import { Copy, Check, Tag } from 'lucide-react';
import { useState } from 'react';
import { mockCoupons } from '../data/mockData';

export default function Coupons() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  };

  const bgColors = [
    'from-charm-pink-50 to-charm-lavender-50 border-charm-pink-200',
    'from-charm-lavender-50 to-charm-aqua-50 border-charm-lavender-200',
    'from-charm-aqua-50 to-charm-mint-50 border-charm-aqua-200',
    'from-charm-mint-50 to-charm-pink-50 border-charm-mint-200',
    'from-charm-pink-50 to-charm-aqua-50 border-charm-pink-200',
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <p className="font-dancing text-xl text-charm-pink-400">save more</p>
        <h1 className="font-playfair font-bold text-3xl text-gray-800 dark:text-white">My Coupons 🏷️</h1>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {mockCoupons.map((coupon, i) => {
          const isExpired = new Date(coupon.expiresAt) < new Date();
          return (
            <motion.div
              key={coupon.id}
              initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`relative bg-gradient-to-br ${bgColors[i % bgColors.length]} border-2 rounded-3xl overflow-hidden ${isExpired ? 'opacity-60' : ''}`}
            >
              {/* Notch effect */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-charm-cream dark:bg-charm-dark" />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-6 h-6 rounded-full bg-charm-cream dark:bg-charm-dark" />

              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Tag size={16} className="text-charm-pink-500" />
                    <span className="font-bold text-sm text-gray-900 dark:text-white">
                      {coupon.type === 'percentage' ? `${coupon.value}% OFF` : `₹${coupon.value} OFF`}
                    </span>
                  </div>
                  {isExpired ? (
                    <span className="text-xs bg-red-100 text-red-400 px-2 py-0.5 rounded-full font-semibold">Expired</span>
                  ) : (
                    <span className="text-xs bg-charm-mint-100 text-charm-mint-600 px-2 py-0.5 rounded-full font-semibold">Active ✨</span>
                  )}
                </div>

                <p className="text-xs text-gray-800 mb-3">{coupon.description}</p>

                <div className="flex items-center justify-between bg-white/70 dark:bg-charm-dark-card/70 rounded-2xl px-4 py-3 border-2 border-dashed border-charm-pink-300">
                  <span className="font-playfair font-black text-2xl text-charm-pink-600 tracking-wider">{coupon.code}</span>
                  <button
                    onClick={() => handleCopy(coupon.code)}
                    disabled={isExpired}
                    className="flex items-center gap-1.5 text-xs font-bold text-charm-pink-500 hover:text-charm-pink-700 transition-colors disabled:opacity-50"
                  >
                    {copied === coupon.code ? <><Check size={14} className="text-charm-mint-500" /> Copied!</> : <><Copy size={14} /> Copy</>}
                  </button>
                </div>

                <div className="flex items-center justify-between mt-3 text-xs text-gray-700">
                  <span>Min. ₹{coupon.minOrder}</span>
                  {coupon.maxDiscount && <span>Max. ₹{coupon.maxDiscount}</span>}
                  <span>Expires {coupon.expiresAt}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
