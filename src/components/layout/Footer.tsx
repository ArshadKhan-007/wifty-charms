import { Link } from 'react-router-dom';
import { AtSign, MessageCircle, PlayCircle, Mail, Phone, MapPin, Sparkles, Heart } from 'lucide-react';

const footerLinks = {
  Shop: [
    { label: 'New Arrivals', href: '/shop?filter=new' },
    { label: 'Best Sellers', href: '/shop?filter=bestseller' },
    { label: 'Sale', href: '/shop?filter=sale' },
    { label: 'Gift Ideas', href: '/shop?filter=gift' },
    { label: 'All Collections', href: '/shop' },
  ],
  Help: [
    { label: 'Track Order', href: '/orders' },
    { label: 'Returns & Exchange', href: '/contact' },
    { label: 'Size Guide', href: '/contact' },
    { label: 'FAQ', href: '/contact' },
    { label: 'Contact Us', href: '/contact' },
  ],
  Company: [
    { label: 'About Founder', href: '/about-founder' },
    { label: 'Our Story', href: '/about-founder' },
    { label: 'Privacy Policy', href: '/contact' },
    { label: 'Terms of Service', href: '/contact' },
    { label: 'Admin', href: '/admin' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-charm-pink-50 via-charm-lavender-50 to-charm-aqua-50 dark:from-charm-dark dark:via-charm-dark-card dark:to-charm-dark border-t border-charm-pink-100 dark:border-charm-dark-border mt-16">
      {/* Wavy top */}
      <div className="relative -top-px overflow-hidden leading-none">
        <svg viewBox="0 0 1440 60" className="w-full fill-charm-cream dark:fill-charm-dark">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12">
        {/* Top: Brand + Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Sparkles size={18} className="text-charm-pink-400" />
              <span className="font-playfair font-bold text-2xl bg-gradient-to-r from-charm-pink-500 to-charm-lavender-500 bg-clip-text text-transparent">
                Wifty Charms
              </span>
            </Link>
            <p className="text-sm text-gray-800 dark:text-gray-500 leading-relaxed mb-4">
              Premium kawaii jewellery & accessories for girls who love to shine. ✨ Handcrafted with love from Darbhanga, Bihar.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: AtSign, href: '#', color: 'hover:text-pink-500' },
                { icon: MessageCircle, href: '#', color: 'hover:text-sky-400' },
                { icon: PlayCircle, href: '#', color: 'hover:text-red-500' },
              ].map(({ icon: Icon, href, color }) => (
                <a
                  key={href + color}
                  href={href}
                  className={`w-9 h-9 rounded-full bg-white dark:bg-charm-dark-card flex items-center justify-center shadow-sm text-gray-700 ${color} transition-colors`}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-bold text-sm text-gray-800 dark:text-white mb-4">{heading}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-gray-800 dark:text-gray-500 hover:text-charm-pink-500 dark:hover:text-charm-pink-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Row */}
        <div className="flex flex-wrap gap-6 mb-10 p-5 rounded-2xl bg-white/60 dark:bg-charm-dark-card/60">
          {[
            { icon: Mail, text: 'hello@wiftycharms.in' },
            { icon: Phone, text: '+91 7541852649' },
            { icon: MapPin, text: 'Darbhanga, Bihar' },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-sm text-gray-800 dark:text-gray-300">
              <div className="w-7 h-7 rounded-full bg-charm-pink-100 dark:bg-charm-dark-border flex items-center justify-center">
                <Icon size={14} className="text-charm-pink-500" />
              </div>
              {text}
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-charm-pink-100 dark:border-charm-dark-border">
          <p className="text-xs text-gray-700">
            © 2026 Wifty Charms. All rights reserved. Made with{' '}
            <Heart size={10} className="inline text-charm-pink-400" fill="currentColor" /> in Darbhanga, Bihar.
          </p>
          <div className="flex items-center gap-4">
            {['UPI', 'GPay', 'PhonePe', 'PayTM'].map((method) => (
              <span
                key={method}
                className="text-xs font-bold text-gray-800 dark:text-gray-500 bg-white dark:bg-charm-dark-card px-2.5 py-1 rounded-lg shadow-sm"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
