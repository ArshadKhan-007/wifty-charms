import { motion } from 'framer-motion';
import HeroBanner from '../components/home/HeroBanner';
import CategoryGrid from '../components/home/CategoryGrid';
import SaleBanner from '../components/home/SaleBanner';
import Testimonials from '../components/home/Testimonials';
import Newsletter from '../components/home/Newsletter';
import CouponHighlight from '../components/home/CouponHighlight';
import ProductCard from '../components/product/ProductCard';
import { mockProducts } from '../data/mockData';
import { ArrowRight, Sparkles, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const TrustBadges = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {[
        { icon: '🚚', title: 'Free Shipping', sub: 'On orders above ₹499' },
        { icon: '↩️', title: 'Easy Returns', sub: '7-day replacement policy' },
        { icon: '🔒', title: 'Secure Payment', sub: 'UPI & encrypted checkout' },
        { icon: '✨', title: 'Premium Quality', sub: 'Handcrafted with love' },
      ].map((b) => (
        <div key={b.title} className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-charm-dark-card shadow-sm">
          <span className="text-2xl">{b.icon}</span>
          <div>
            <p className="font-bold text-xs text-gray-800 dark:text-white">{b.title}</p>
            <p className="text-[10px] text-gray-700">{b.sub}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ProductSection = ({
  title, tagline, products, link,
}: { title: string; tagline: string; products: typeof mockProducts; link: string }) => (
  <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <div className="flex items-end justify-between mb-8">
      <div>
        <p className="font-dancing text-xl text-charm-pink-400 mb-1">{tagline}</p>
        <h2 className="font-playfair font-bold text-3xl md:text-4xl text-gray-800 dark:text-white">
          {title} <span className="text-charm-pink-400">✦</span>
        </h2>
      </div>
      <Link to={link} className="flex items-center gap-2 text-sm font-bold text-charm-pink-500 hover:gap-3 transition-all">
        View All <ArrowRight size={16} />
      </Link>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  </section>
);

const ComingSoon = () => (
  <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <div className="rounded-3xl overflow-hidden relative bg-gradient-to-r from-charm-lavender-100 to-charm-pink-100 dark:from-charm-dark-card dark:to-charm-dark p-10 text-center">
      <Sparkles size={40} className="mx-auto text-charm-lavender-400 mb-4 floating" />
      <p className="font-dancing text-2xl text-charm-lavender-500 mb-2">something magical is coming</p>
      <h2 className="font-playfair font-black text-4xl text-gray-800 dark:text-white mb-4">Coming Soon ✨</h2>
      <p className="text-gray-800 dark:text-gray-500 max-w-md mx-auto text-sm mb-6">
        We're crafting a brand-new collection of premium kawaii accessories. Subscribe to be the first to know!
      </p>
      <Link to="/shop" className="btn-lavender inline-flex items-center gap-2 px-8 py-3 text-sm">
        <ShoppingBag size={16} /> Explore Current Collection
      </Link>
    </div>
  </section>
);

export default function Home() {
  const trending = mockProducts.filter((p) => p.isTrending).slice(0, 4);
  const newArrivals = mockProducts.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = mockProducts.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <HeroBanner />
      <TrustBadges />
      <CategoryGrid />
      <ProductSection
        title="Trending Now"
        tagline="what's hot"
        products={trending}
        link="/shop?filter=trending"
      />
      <SaleBanner />
      <ProductSection
        title="New Arrivals"
        tagline="just dropped"
        products={newArrivals}
        link="/shop?filter=new"
      />
      <CouponHighlight />
      <ProductSection
        title="Best Sellers"
        tagline="most loved"
        products={bestSellers}
        link="/shop?filter=bestseller"
      />
      <Testimonials />
      <ComingSoon />
      <Newsletter />
    </motion.div>
  );
}
