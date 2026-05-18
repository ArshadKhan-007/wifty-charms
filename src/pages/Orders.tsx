import { motion } from 'framer-motion';
import { Package, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockOrders } from '../data/mockData';
import type { OrderStatus } from '../types';

const STATUS_COLORS: Record<OrderStatus, string> = {
  placed: 'bg-blue-100 text-blue-600',
  confirmed: 'bg-charm-lavender-100 text-charm-lavender-600',
  shipped: 'bg-charm-aqua-100 text-charm-aqua-600',
  delivered: 'bg-charm-mint-100 text-charm-mint-600',
  cancelled: 'bg-red-100 text-red-500',
};

const STATUS_ICONS: Record<OrderStatus, string> = {
  placed: '📋', confirmed: '✅', shipped: '🚚', delivered: '🎉', cancelled: '❌',
};

export default function Orders() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <p className="font-dancing text-xl text-charm-pink-400">track & manage</p>
        <h1 className="font-playfair font-bold text-3xl text-gray-800 dark:text-white">My Orders 📦</h1>
      </div>

      {mockOrders.length === 0 ? (
        <div className="flex flex-col items-center gap-4 min-h-[50vh] justify-center">
          <Package size={60} className="text-charm-pink-200" />
          <p className="font-bold text-gray-800">No orders yet!</p>
          <Link to="/shop" className="btn-pink px-6 py-2.5 text-sm">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {mockOrders.map((order) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="card-charm p-5"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="font-bold text-sm text-gray-800 dark:text-white">{order.id}</p>
                  <p className="text-xs text-gray-700">Placed on {new Date(order.placedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${STATUS_COLORS[order.status]}`}>
                  {STATUS_ICONS[order.status]} {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>

              <div className="flex gap-3 mb-4">
                {order.items.slice(0, 3).map((item) => (
                  <div key={item.product.id} className="w-16 h-16 rounded-xl overflow-hidden">
                    <img src={item.variant.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                ))}
                {order.items.length > 3 && (
                  <div className="w-16 h-16 rounded-xl bg-charm-pink-50 dark:bg-charm-dark-border flex items-center justify-center text-xs font-bold text-gray-800">
                    +{order.items.length - 3}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-700">{order.items.length} item{order.items.length > 1 ? 's' : ''} · {order.paymentMethod}</p>
                  <p className="font-bold text-charm-pink-600 text-lg">₹{order.total}</p>
                </div>
                <div className="flex gap-2">
                  {order.trackingId && (
                    <span className="text-xs bg-charm-aqua-100 text-charm-aqua-600 px-3 py-1.5 rounded-full font-semibold">
                      Track 🚚
                    </span>
                  )}
                  <ChevronRight size={16} className="text-gray-500 self-center" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
