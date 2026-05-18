import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, ChevronDown, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import { mockProducts, mockCategories } from '../data/mockData';

const SORT_OPTIONS = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Top Rated', value: 'rating' },
  { label: 'Newest', value: 'new' },
];

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [activeFilter, setActiveFilter] = useState(searchParams.get('filter') || '');

  useEffect(() => {
    const filter = searchParams.get('filter');
    const category = searchParams.get('category');
    if (filter !== null) setActiveFilter(filter);
    if (category !== null) setSelectedCategory(category);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...mockProducts];
    if (search) list = list.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
    if (selectedCategory) list = list.filter((p) => p.categorySlug === selectedCategory);
    if (activeFilter === 'sale') list = list.filter((p) => p.isOnSale);
    if (activeFilter === 'new') list = list.filter((p) => p.isNewArrival);
    if (activeFilter === 'bestseller') list = list.filter((p) => p.isBestSeller);
    if (activeFilter === 'trending') list = list.filter((p) => p.isTrending);
    list = list.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (sort === 'new') list.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
    return list;
  }, [search, selectedCategory, activeFilter, priceRange, sort]);

  const filterTabs = [
    { label: 'All', value: '' },
    { label: '🔥 Trending', value: 'trending' },
    { label: '🆕 New', value: 'new' },
    { label: '⭐ Best Sellers', value: 'bestseller' },
    { label: '💫 Sale', value: 'sale' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-charm-pink-50 via-charm-lavender-50 to-charm-aqua-50 dark:from-charm-dark-card dark:to-charm-dark py-10 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-dancing text-2xl text-charm-pink-400">discover your charm</p>
          <h1 className="font-playfair font-black text-4xl md:text-5xl text-gray-800 dark:text-white mt-1">
            Shop All Collections
          </h1>
          <p className="text-gray-800 mt-2 text-sm">{filtered.length} products found</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Search + Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-charm-pink-200 focus:border-charm-pink-400 focus:outline-none bg-white dark:bg-charm-dark-card dark:text-white text-sm transition-colors"
            />
          </div>
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl border-2 border-charm-pink-200 hover:border-charm-pink-400 bg-white dark:bg-charm-dark-card text-sm font-semibold transition-colors"
          >
            <SlidersHorizontal size={16} className="text-charm-pink-500" /> Filters
          </button>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none pl-4 pr-10 py-3 rounded-2xl border-2 border-charm-pink-200 focus:border-charm-pink-400 focus:outline-none bg-white dark:bg-charm-dark-card dark:text-white text-sm font-semibold cursor-pointer"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none" />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveFilter(tab.value)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                activeFilter === tab.value
                  ? 'bg-charm-pink-500 text-white shadow-md'
                  : 'bg-white dark:bg-charm-dark-card text-gray-800 dark:text-gray-300 border border-charm-pink-200 hover:border-charm-pink-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Sidebar Filters Drawer */}
        {filtersOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            className="mb-6 p-5 rounded-2xl bg-white dark:bg-charm-dark-card border border-charm-pink-100 dark:border-charm-dark-border overflow-hidden"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800 dark:text-white">Filters</h3>
              <button onClick={() => setFiltersOpen(false)}><X size={18} className="text-gray-700" /></button>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Category */}
              <div>
                <p className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-3">Category</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory('')}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${!selectedCategory ? 'bg-charm-pink-500 text-white' : 'bg-charm-pink-50 text-gray-800 hover:bg-charm-pink-100'}`}
                  >All</button>
                  {mockCategories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setSelectedCategory(c.slug)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${selectedCategory === c.slug ? 'bg-charm-pink-500 text-white' : 'bg-charm-pink-50 text-gray-800 hover:bg-charm-pink-100'}`}
                    >{c.icon} {c.name}</button>
                  ))}
                </div>
              </div>
              {/* Price Range */}
              <div>
                <p className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-3">
                  Price: ₹{priceRange[0]} – ₹{priceRange[1]}
                </p>
                <input
                  type="range" min={0} max={1000} step={50}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                  className="w-full"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="font-bold text-gray-800">No products found</p>
            <p className="text-sm text-gray-700 mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
