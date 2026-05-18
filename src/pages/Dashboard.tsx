import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { User, Package, Heart, MapPin, Tag, Settings, LogOut, ChevronRight } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';

const MENU = [
  { icon: User, label: 'My Profile', href: '/dashboard', sub: 'Manage your info' },
  { icon: Package, label: 'My Orders', href: '/orders', sub: 'Track & view orders' },
  { icon: Heart, label: 'Wishlist', href: '/wishlist', sub: 'Your saved items' },
  { icon: MapPin, label: 'Addresses', href: '/dashboard', sub: 'Saved addresses' },
  { icon: Tag, label: 'My Coupons', href: '/coupons', sub: 'Available discounts' },
  { icon: Settings, label: 'Settings', href: '/dashboard', sub: 'Account & preferences' },
];

export default function Dashboard() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="font-bold text-gray-800">Please login to view your dashboard</p>
        <Link to="/login" className="btn-pink px-6 py-2.5 text-sm">Login</Link>
      </div>
    );
  }

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Card */}
      <div className="card-charm p-6 mb-6 bg-gradient-to-r from-charm-pink-50 to-charm-lavender-50 dark:from-charm-dark-card dark:to-charm-dark">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-charm-pink-400 to-charm-lavender-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
            {user.name.charAt(0)}
          </div>
          <div>
            <h1 className="font-playfair font-bold text-2xl text-gray-800 dark:text-white">{user.name}</h1>
            <p className="text-sm text-gray-800 dark:text-gray-500">{user.email}</p>
            <p className="text-sm text-gray-800 dark:text-gray-500">{user.mobile}</p>
            <p className="text-xs text-charm-pink-400 mt-1">Member since {new Date(user.joinedAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Orders', value: '3', icon: '📦' },
          { label: 'Wishlist', value: '4', icon: '💕' },
          { label: 'Coupons', value: '5', icon: '🏷️' },
        ].map((stat) => (
          <div key={stat.label} className="card-charm p-5 text-center">
            <div className="text-3xl mb-1">{stat.icon}</div>
            <div className="font-playfair font-bold text-2xl text-charm-pink-600">{stat.value}</div>
            <div className="text-xs text-gray-700">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Menu */}
      <div className="card-charm overflow-hidden">
        {MENU.map(({ icon: Icon, label, href, sub }, i) => (
          <Link
            key={label}
            to={href}
            className={`flex items-center gap-4 p-5 hover:bg-charm-pink-50 dark:hover:bg-charm-dark-border transition-colors ${i < MENU.length - 1 ? 'border-b border-charm-pink-50 dark:border-charm-dark-border' : ''}`}
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-charm-pink-100 to-charm-lavender-100 dark:from-charm-dark-border dark:to-charm-dark flex items-center justify-center">
              <Icon size={18} className="text-charm-pink-500" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm text-gray-800 dark:text-white">{label}</p>
              <p className="text-xs text-gray-700">{sub}</p>
            </div>
            <ChevronRight size={16} className="text-gray-500" />
          </Link>
        ))}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-4 p-5 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors text-left"
        >
          <div className="w-10 h-10 rounded-2xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
            <LogOut size={18} className="text-red-400" />
          </div>
          <div>
            <p className="font-semibold text-sm text-red-400">Logout</p>
            <p className="text-xs text-gray-700">Sign out from your account</p>
          </div>
        </button>
      </div>
    </motion.div>
  );
}
