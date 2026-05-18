import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Sun, Moon, Search, Menu, X, Sparkles, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useThemeStore } from '../../store/themeStore';
import { useAuthStore } from '../../store/authStore';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'New Arrivals', href: '/shop?filter=new' },
  { label: 'Sale 🔥', href: '/shop?filter=sale' },
  { label: 'About', href: '/about-founder' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const itemCount = useCartStore((s) => s.itemCount());
  const openCart = useCartStore((s) => s.openCart);
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const { theme, toggle } = useThemeStore();
  const { isLoggedIn, user, logout } = useAuthStore();

  const isDark = theme === 'dark';

  return (
    <>
      {/* Announcement Bar */}
      <div className="announcement-bar text-white text-xs font-semibold py-2 overflow-hidden">
        <div className="ticker-wrap">
          <div className="ticker-content">
            {Array(4).fill(null).map((_, i) => (
              <span key={i} className="mx-8">
                ✨ Free shipping on orders above ₹499 &nbsp;•&nbsp; 🎁 Gift wrapping available &nbsp;•&nbsp; 💕 New arrivals every week &nbsp;•&nbsp; 🌸 Use code WIFTY20 for 20% off &nbsp;•&nbsp;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 glass border-b border-white/30 ${isDark ? 'border-charm-dark-border' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: Search + Hamburger */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-full hover:bg-charm-pink-100 dark:hover:bg-charm-dark-card transition-colors"
                aria-label="Search"
              >
                <Search size={20} className="text-charm-pink-500" />
              </button>
              <button
                className="lg:hidden p-2 rounded-full hover:bg-charm-pink-100 transition-colors"
                onClick={() => setMenuOpen(true)}
                aria-label="Menu"
              >
                <Menu size={20} className="text-charm-pink-500" />
              </button>
            </div>

            {/* Center: Logo */}
            <Link to="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-1"
              >
                <Sparkles size={18} className="text-charm-pink-400" />
                <span className="font-playfair font-bold text-2xl bg-gradient-to-r from-charm-pink-500 via-charm-lavender-500 to-charm-aqua-400 bg-clip-text text-transparent leading-none">
                  Wifty Charms
                </span>
                <Sparkles size={18} className="text-charm-lavender-400" />
              </motion.div>
              <span className="text-[9px] font-quicksand tracking-[0.3em] text-charm-pink-400 uppercase mt-0.5">
                Premium Accessories
              </span>
            </Link>

            {/* Right: Icons */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={toggle}
                className="p-2 rounded-full hover:bg-charm-pink-100 dark:hover:bg-charm-dark-card transition-colors"
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait">
                  {isDark ? (
                    <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                      <Sun size={20} className="text-yellow-400" />
                    </motion.div>
                  ) : (
                    <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                      <Moon size={20} className="text-charm-lavender-500" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Wishlist */}
              <Link to="/wishlist" className="relative p-2 rounded-full hover:bg-charm-pink-100 dark:hover:bg-charm-dark-card transition-colors">
                <Heart size={20} className="text-charm-pink-400" />
                {wishlistCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-charm-pink-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={() => openCart()}
                className="relative p-2 rounded-full hover:bg-charm-pink-100 dark:hover:bg-charm-dark-card transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag size={20} className="text-charm-pink-400" />
                {itemCount > 0 && (
                  <motion.span
                    key={itemCount}
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-charm-pink-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </button>

              {/* User */}
              {isLoggedIn ? (
                <div className="hidden sm:flex items-center gap-1">
                  <Link to="/dashboard" className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-charm-pink-50 dark:bg-charm-dark-card hover:bg-charm-pink-100 transition-colors">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-charm-pink-400 to-charm-lavender-400 flex items-center justify-center text-white text-xs font-bold">
                      {user?.name?.charAt(0)}
                    </div>
                    <span className="text-xs font-semibold text-charm-pink-600 hidden md:block">{user?.name?.split(' ')[0]}</span>
                  </Link>
                  <button 
                    onClick={() => { logout(); navigate('/'); }} 
                    className="p-1.5 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-700 hover:text-red-500 transition-colors"
                    title="Logout"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              ) : (
                <Link to="/login" className="hidden sm:block btn-pink text-xs px-4 py-2">
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center justify-center gap-8 py-2.5 border-t border-charm-pink-100 dark:border-charm-dark-border">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`nav-link text-sm font-semibold transition-colors pb-0.5 ${
                location.pathname === link.href
                  ? 'text-charm-pink-500 active'
                  : 'text-gray-800 dark:text-gray-300 hover:text-charm-pink-500'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-charm-pink-100 dark:border-charm-dark-border overflow-hidden"
            >
              <div className="max-w-2xl mx-auto px-4 py-3">
                <div className="relative">
                  <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700" />
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search for jewellery, keychains, phone charms..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-charm-pink-200 focus:border-charm-pink-400 focus:outline-none bg-white dark:bg-charm-dark-card dark:text-white text-sm font-medium transition-colors"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50 lg:hidden"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-72 bg-white dark:bg-charm-dark-card z-50 flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between p-5 border-b border-charm-pink-100 dark:border-charm-dark-border">
                <span className="font-playfair font-bold text-xl bg-gradient-to-r from-charm-pink-500 to-charm-lavender-500 bg-clip-text text-transparent">
                  Wifty Charms
                </span>
                <button onClick={() => setMenuOpen(false)}>
                  <X size={22} className="text-gray-800" />
                </button>
              </div>
              <div className="flex flex-col p-5 gap-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl font-semibold text-sm transition-colors ${
                      location.pathname === link.href
                        ? 'bg-charm-pink-100 text-charm-pink-600'
                        : 'text-gray-800 dark:text-gray-300 hover:bg-charm-pink-50 hover:text-charm-pink-500'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="mt-auto p-5 border-t border-charm-pink-100 dark:border-charm-dark-border">
                {isLoggedIn ? (
                  <div className="flex items-center justify-between">
                    <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-charm-pink-400 to-charm-lavender-400 flex items-center justify-center text-white font-bold">
                        {user?.name?.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-sm">{user?.name}</p>
                        <p className="text-xs text-gray-800">{user?.email}</p>
                      </div>
                    </Link>
                    <button 
                      onClick={() => { logout(); setMenuOpen(false); navigate('/'); }} 
                      className="p-2.5 rounded-full bg-red-50 dark:bg-red-900/20 text-red-500 hover:bg-red-100 transition-colors"
                    >
                      <LogOut size={20} />
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-3">
                    <Link to="/login" onClick={() => setMenuOpen(false)} className="flex-1 btn-pink text-sm py-2.5 text-center">Login</Link>
                    <Link to="/signup" onClick={() => setMenuOpen(false)} className="flex-1 btn-outline-pink text-sm py-2.5 text-center">Sign Up</Link>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
