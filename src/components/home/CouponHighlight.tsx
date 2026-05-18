import { motion } from 'framer-motion';
import { mockCoupons } from '../../data/mockData';
import { useState } from 'react';
import { Copy, Check, Tag } from 'lucide-react';

export default function CouponHighlight() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  };

  const colors = [
    'from-charm-pink-100 to-charm-lavender-100 border-charm-pink-200',
    'from-charm-lavender-100 to-charm-aqua-100 border-charm-lavender-200',
    'from-charm-aqua-100 to-charm-mint-100 border-charm-aqua-200',
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <p className="font-dancing text-2xl text-charm-pink-400 mb-1">exclusive deals</p>
        <h2 className="font-playfair font-bold text-3xl md:text-4xl text-gray-800 dark:text-white">
          Coupon Corner <span className="text-charm-pink-400">🏷️</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {mockCoupons.slice(0, 3).map((coupon, i) => (
          <motion.div
            key={coupon.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`bg-gradient-to-br ${colors[i]} border-2 rounded-2xl p-5 flex flex-col gap-3`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Tag size={16} className="text-charm-pink-500" />
                <span className="font-bold text-xs text-gray-800 uppercase tracking-wider">
                  {coupon.type === 'percentage' ? `${coupon.value}% Off` : `₹${coupon.value} Off`}
                </span>
              </div>
              <span className="text-xs text-gray-700">Expires {coupon.expiresAt}</span>
            </div>
            <div className="flex items-center justify-between bg-white dark:bg-charm-dark-card rounded-xl px-4 py-3 border-2 border-dashed border-charm-pink-200">
              <span className="font-playfair font-bold text-xl text-charm-pink-600">{coupon.code}</span>
              <button onClick={() => handleCopy(coupon.code)} className="text-gray-700 hover:text-charm-pink-500 transition-colors">
                {copied === coupon.code ? <Check size={16} className="text-charm-mint-500" /> : <Copy size={16} />}
              </button>
            </div>
            <p className="text-xs text-gray-800">{coupon.description}</p>
            {coupon.minOrder > 0 && (
              <p className="text-xs text-charm-lavender-500 font-semibold">Min. order ₹{coupon.minOrder}</p>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
