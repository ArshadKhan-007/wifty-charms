import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Package, Tag, Users, ShoppingCart,
  TrendingUp, Plus, Edit, Trash2, ChevronDown, Sparkles, Bell
} from 'lucide-react';
import { mockProducts, mockOrders, mockCoupons } from '../../data/mockData';
import { useAuthStore } from '../../store/authStore';
import { Link } from 'react-router-dom';

type AdminTab = 'overview' | 'products' | 'orders' | 'coupons' | 'users';

const STATS = [
  { label: 'Total Revenue', value: '₹1,24,850', change: '+18%', icon: '💰', color: 'from-charm-pink-400 to-charm-pink-600' },
  { label: 'Orders Today', value: '34', change: '+7', icon: '📦', color: 'from-charm-lavender-400 to-charm-lavender-600' },
  { label: 'Total Products', value: '48', change: '+3', icon: '💎', color: 'from-charm-aqua-400 to-charm-aqua-600' },
  { label: 'Active Users', value: '1,208', change: '+12%', icon: '👥', color: 'from-charm-mint-400 to-charm-mint-600' },
];

const REVENUE = [
  { month: 'Jan', val: 45 }, { month: 'Feb', val: 62 }, { month: 'Mar', val: 58 },
  { month: 'Apr', val: 78 }, { month: 'May', val: 95 }, { month: 'Jun', val: 88 },
];

const NAV = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'coupons', label: 'Coupons', icon: Tag },
  { id: 'users', label: 'Users', icon: Users },
];

export default function AdminDashboard() {
  const [tab, setTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, isLoggedIn } = useAuthStore();

  if (!isLoggedIn || user?.name !== 'Afsha Shamreen') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-charm-dark p-6 text-center">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
          <span className="text-4xl">🔒</span>
        </div>
        <h1 className="font-playfair font-black text-3xl text-gray-800 dark:text-white mb-2">Access Denied</h1>
        <p className="text-gray-800 dark:text-gray-500 max-w-md mb-8">
          Sorry, but you don't have administrative privileges to view this dashboard. Only Afsha Shamreen can access this area.
        </p>
        <Link to="/" className="btn-pink px-8 py-3 font-bold text-sm">
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-charm-dark font-quicksand">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-60' : 'w-16'} admin-sidebar flex-shrink-0 flex flex-col transition-all duration-300`}>
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-charm-pink-400" />
            {sidebarOpen && <span className="font-playfair font-bold text-white text-lg">Wifty Admin</span>}
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {NAV.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id as AdminTab)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all ${
                tab === id
                  ? 'bg-charm-pink-500 text-white shadow-lg'
                  : 'text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon size={18} className="flex-shrink-0" />
              {sidebarOpen && <span>{label}</span>}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center gap-2 py-2 text-white/40 hover:text-white text-xs transition-colors"
          >
            <ChevronDown size={14} className={`transition-transform ${sidebarOpen ? 'rotate-90' : '-rotate-90'}`} />
            {sidebarOpen && 'Collapse'}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white dark:bg-charm-dark-card border-b border-gray-100 dark:border-charm-dark-border px-6 py-4 flex items-center justify-between">
          <h1 className="font-bold text-lg text-gray-800 dark:text-white capitalize">{tab}</h1>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-charm-dark-border transition-colors">
              <Bell size={18} className="text-gray-800" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-charm-pink-500 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-charm-pink-400 to-charm-lavender-400 flex items-center justify-center text-white text-xs font-bold">A</div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            {/* OVERVIEW */}
            {tab === 'overview' && (
              <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                {/* Stat Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {STATS.map((stat) => (
                    <div key={stat.label} className="bg-white dark:bg-charm-dark-card rounded-2xl p-5 shadow-sm">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-2xl">{stat.icon}</span>
                        <span className="text-xs font-bold text-charm-mint-500 bg-charm-mint-50 dark:bg-charm-mint-500/10 px-2 py-1 rounded-full">{stat.change}</span>
                      </div>
                      <p className="font-playfair font-bold text-2xl text-gray-800 dark:text-white">{stat.value}</p>
                      <p className="text-xs text-gray-700 mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Revenue Chart (CSS-based) */}
                <div className="bg-white dark:bg-charm-dark-card rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="font-bold text-gray-800 dark:text-white">Revenue Overview</p>
                      <p className="text-xs text-gray-700">Monthly performance 2026</p>
                    </div>
                    <div className="flex items-center gap-1 text-charm-mint-500 text-sm font-semibold">
                      <TrendingUp size={16} /> +23% vs last year
                    </div>
                  </div>
                  <div className="flex items-end gap-3 h-40">
                    {REVENUE.map((r) => (
                      <div key={r.month} className="flex-1 flex flex-col items-center gap-2">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${r.val}%` }}
                          transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
                          className="w-full bg-gradient-to-t from-charm-pink-400 to-charm-lavender-400 rounded-xl"
                          style={{ height: `${r.val}%` }}
                        />
                        <span className="text-[10px] text-gray-700 font-semibold">{r.month}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Orders */}
                <div className="bg-white dark:bg-charm-dark-card rounded-2xl p-6 shadow-sm">
                  <p className="font-bold text-gray-800 dark:text-white mb-4">Recent Orders</p>
                  <div className="space-y-3">
                    {mockOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-charm-dark-border">
                        <div>
                          <p className="font-semibold text-sm text-gray-800 dark:text-white">{order.id}</p>
                          <p className="text-xs text-gray-700">{order.placedAt}</p>
                        </div>
                        <span className="font-bold text-charm-pink-600">₹{order.total}</span>
                        <span className={`text-xs font-bold px-2 py-1 rounded-full capitalize ${
                          order.status === 'delivered' ? 'bg-charm-mint-100 text-charm-mint-600' :
                          order.status === 'shipped' ? 'bg-charm-aqua-100 text-charm-aqua-600' :
                          'bg-charm-lavender-100 text-charm-lavender-600'
                        }`}>{order.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* PRODUCTS */}
            {tab === 'products' && (
              <motion.div key="products" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-800 dark:text-gray-500">{mockProducts.length} products</p>
                  <button className="btn-pink px-4 py-2.5 text-xs flex items-center gap-2">
                    <Plus size={14} /> Add Product
                  </button>
                </div>
                <div className="bg-white dark:bg-charm-dark-card rounded-2xl shadow-sm overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-charm-dark-border">
                      <tr>
                        {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map((h) => (
                          <th key={h} className="text-left text-xs font-bold text-gray-800 uppercase tracking-wider px-4 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 dark:divide-charm-dark-border">
                      {mockProducts.slice(0, 8).map((p) => (
                        <tr key={p.id} className="hover:bg-gray-50 dark:hover:bg-charm-dark-border transition-colors">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                                <img src={p.variants[0].images[0]} alt={p.name} className="w-full h-full object-cover" />
                              </div>
                              <span className="font-semibold text-sm text-gray-800 dark:text-white line-clamp-1">{p.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-xs text-gray-800">{p.category}</td>
                          <td className="px-4 py-3 font-bold text-charm-pink-600 text-sm">₹{p.price}</td>
                          <td className="px-4 py-3 text-xs text-gray-800">{p.variants.reduce((s, v) => s + v.stock, 0)}</td>
                          <td className="px-4 py-3">
                            <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${p.isOnSale ? 'bg-charm-pink-100 text-charm-pink-600' : 'bg-gray-100 text-gray-800'}`}>
                              {p.isOnSale ? 'On Sale' : 'Regular'}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <button className="p-1.5 rounded-lg hover:bg-charm-lavender-100 text-charm-lavender-500 transition-colors"><Edit size={14} /></button>
                              <button className="p-1.5 rounded-lg hover:bg-red-100 text-red-400 transition-colors"><Trash2 size={14} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* ORDERS */}
            {tab === 'orders' && (
              <motion.div key="orders" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                {mockOrders.map((order) => (
                  <div key={order.id} className="bg-white dark:bg-charm-dark-card rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-bold text-gray-800 dark:text-white">{order.id}</p>
                        <p className="text-xs text-gray-700">{order.placedAt} · {order.paymentMethod}</p>
                      </div>
                      <span className={`text-xs font-bold px-3 py-1.5 rounded-full capitalize ${
                        order.status === 'delivered' ? 'bg-charm-mint-100 text-charm-mint-600' :
                        order.status === 'shipped' ? 'bg-charm-aqua-100 text-charm-aqua-600' :
                        'bg-charm-lavender-100 text-charm-lavender-600'
                      }`}>{order.status}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-800">{order.items.length} items</span>
                      <span className="font-bold text-charm-pink-600 text-lg">₹{order.total}</span>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* COUPONS */}
            {tab === 'coupons' && (
              <motion.div key="coupons" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                <div className="flex justify-end">
                  <button className="btn-pink px-4 py-2.5 text-xs flex items-center gap-2"><Plus size={14} /> Create Coupon</button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {mockCoupons.map((c) => (
                    <div key={c.id} className="bg-white dark:bg-charm-dark-card rounded-2xl p-5 shadow-sm border border-charm-pink-100 dark:border-charm-dark-border">
                      <div className="flex justify-between items-start mb-3">
                        <span className="font-playfair font-bold text-xl text-charm-pink-600">{c.code}</span>
                        <div className="flex gap-2">
                          <button className="p-1.5 rounded-lg hover:bg-charm-lavender-100 text-charm-lavender-500"><Edit size={14} /></button>
                          <button className="p-1.5 rounded-lg hover:bg-red-100 text-red-400"><Trash2 size={14} /></button>
                        </div>
                      </div>
                      <p className="text-sm text-gray-800 mb-2">{c.description}</p>
                      <div className="flex gap-4 text-xs text-gray-700">
                        <span>Min ₹{c.minOrder}</span>
                        <span>Expires {c.expiresAt}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* USERS */}
            {tab === 'users' && (
              <motion.div key="users" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="bg-white dark:bg-charm-dark-card rounded-2xl p-6 shadow-sm">
                  <p className="font-bold text-gray-800 dark:text-white mb-4">User Management</p>
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-charm-dark-border transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-charm-pink-300 to-charm-lavender-300 flex items-center justify-center text-white font-bold text-sm">
                          {['A', 'P', 'Z', 'R', 'S', 'K'][i]}
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-gray-800 dark:text-white">
                            {['Afsha Shamreen', 'Priya Sharma', 'Zara Khan', 'Riya Mehta', 'Sneha Raj', 'Kavya Iyer'][i]}
                          </p>
                          <p className="text-xs text-gray-700">
                            {['afsha', 'priya', 'zara', 'riya', 'sneha', 'kavya'][i]}@email.com
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-charm-mint-500 font-semibold">{[3, 5, 2, 8, 1, 4][i]} orders</span>
                        <span className="text-xs bg-charm-mint-100 text-charm-mint-600 px-2 py-1 rounded-full font-semibold">Active</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
