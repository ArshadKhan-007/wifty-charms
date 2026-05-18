import { motion } from 'framer-motion';
import { Sparkles, Heart, Star, AtSign } from 'lucide-react';

const milestones = [
  { year: '2023', text: 'Wifty Charms was born in a tiny Darbhanga apartment ✨' },
  { year: '2024', text: 'Reached 1000+ happy customers across India 💕' },
  { year: '2025', text: 'Launched premium jewellery & phone charm collections 💎' },
  { year: '2026', text: 'Growing into India\'s most loved kawaii accessories brand 🌸' },
];

export default function AboutFounder() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-charm-pink-50 via-charm-lavender-50 to-charm-aqua-50 dark:from-charm-dark dark:to-charm-dark-card py-20 px-4">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-charm-pink-200/30 floating" />
        <div className="absolute bottom-10 right-10 w-24 h-24 rounded-full bg-charm-lavender-200/30 floating-slow" />
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-dancing text-3xl text-charm-pink-400 mb-3">the heart behind the charms</p>
          <h1 className="font-playfair font-black text-5xl md:text-6xl text-gray-800 dark:text-white">
            About the Founder
          </h1>
        </div>
      </div>

      {/* Founder Card */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="relative flex justify-center"
          >
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient-to-br from-charm-pink-300 to-charm-lavender-300 rounded-[40%_60%_60%_40%/40%_60%_40%_60%]" />
              <div className="absolute inset-4 bg-white dark:bg-charm-dark-card rounded-[35%_65%_55%_45%/45%_55%_45%_55%] flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-charm-pink-100 to-charm-lavender-100 dark:from-charm-dark-border dark:to-charm-dark flex flex-col items-center justify-center gap-3">
                  <div className="text-7xl floating">👑</div>
                  <p className="font-playfair font-black text-2xl text-gray-900 dark:text-white">Afsha Shamreen</p>
                  <p className="text-xs text-gray-700 font-semibold tracking-wider">FOUNDER & CEO</p>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-white dark:bg-charm-dark-card rounded-2xl px-4 py-2 shadow-xl floating">
                <div className="flex items-center gap-2">
                  <Star size={14} fill="#ff6b9d" className="text-charm-pink-400" />
                  <span className="text-xs font-bold text-gray-900 dark:text-white">Est. 2023</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="space-y-5"
          >
            <div>
              <p className="font-dancing text-2xl text-charm-pink-400 mb-1">Hello, I'm</p>
              <h2 className="font-playfair font-bold text-4xl text-gray-800 dark:text-white">Afsha Shamreen</h2>
            </div>
            <div className="space-y-4 text-gray-800 dark:text-gray-300 leading-relaxed">
              <p>
                I started Wifty Charms out of pure love — love for cute things, for craftsmanship, and for making
                everyday accessories feel magical. What began as gifting handmade keychains to my friends quickly
                turned into something much bigger. ✨
              </p>
              <p>
                I believe every girl deserves accessories that feel as unique as she is. That's why every piece in
                Wifty Charms is thoughtfully designed to be premium, kawaii, and affordable — without compromise.
              </p>
              <p>
                From our Rose Garden HQ in Darbhanga, Bihar, we pour love into every order — right down to the hand-tied
                ribbon on your packaging. 🎀
              </p>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:shadow-lg transition-all">
                <AtSign size={16} /> Follow Our Journey
              </a>
              <div className="flex items-center gap-1 text-sm text-gray-800">
                <Heart size={14} fill="#ff6b9d" className="text-charm-pink-400" />
                <span>Made with love</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {[
            { icon: '💎', title: 'Premium Quality', desc: 'Every piece is crafted with premium materials that last and sparkle.' },
            { icon: '🌸', title: 'Kawaii Aesthetic', desc: 'Cute, bubbly designs that make you smile every time you wear them.' },
            { icon: '💕', title: 'Customer Love', desc: 'Your happiness is our mission — every order is packed with care.' },
          ].map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-charm p-6 text-center"
            >
              <div className="text-4xl mb-4 floating">{v.icon}</div>
              <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-2">{v.title}</h3>
              <p className="text-sm text-gray-800 dark:text-gray-500 leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div>
          <div className="text-center mb-10">
            <p className="font-dancing text-2xl text-charm-pink-400">our journey</p>
            <h2 className="font-playfair font-bold text-3xl text-gray-800 dark:text-white">The Wifty Story ✨</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-charm-pink-300 to-charm-lavender-300" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex items-start gap-6 pl-0"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-charm-pink-400 to-charm-lavender-400 flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-lg z-10">
                    {m.year}
                  </div>
                  <div className="flex-1 card-charm p-4 mt-1">
                    <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">{m.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center bg-gradient-to-br from-charm-pink-50 to-charm-lavender-50 dark:from-charm-dark-card dark:to-charm-dark rounded-3xl p-12">
          <Sparkles size={40} className="mx-auto text-charm-pink-400 mb-4 floating" />
          <h2 className="font-playfair font-bold text-3xl text-gray-800 dark:text-white mb-3">
            Ready to Find Your Charm?
          </h2>
          <p className="text-gray-800 dark:text-gray-500 mb-6 max-w-md mx-auto">
            Explore our handcrafted collections and find something that speaks to your soul. 💕
          </p>
          <a href="/shop" className="btn-pink inline-block px-10 py-4 text-sm font-bold">
            Shop Now ✨
          </a>
        </div>
      </div>
    </motion.div>
  );
}
