import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Check } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section className="relative overflow-hidden py-16 px-4">
      <div className="absolute inset-0 bg-gradient-to-br from-charm-lavender-100 via-charm-pink-50 to-charm-aqua-100 dark:from-charm-dark-card dark:to-charm-dark" />
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-charm-pink-200/30 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-charm-lavender-200/30 translate-y-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <p className="font-dancing text-3xl text-charm-pink-500 mb-2">Don't Forget to</p>
        <h2 className="font-playfair font-black text-5xl md:text-6xl bg-gradient-to-r from-charm-lavender-500 to-charm-pink-500 bg-clip-text text-transparent mb-4">
          Subscribe
        </h2>
        <p className="text-gray-800 dark:text-gray-500 text-sm mb-8">
          Be the first to know about new collections, exclusive offers, and sparkly drops! ✨
        </p>

        {submitted ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="flex items-center justify-center gap-3 bg-charm-mint-100 border border-charm-mint-300 rounded-2xl px-8 py-5"
          >
            <Check size={20} className="text-charm-mint-500" />
            <span className="font-bold text-charm-mint-600">You're subscribed! Welcome to the Wifty family 💕</span>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
            <div className="flex-1 relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700" />
              <input
                type="email"
                required
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3.5 rounded-2xl border-2 border-charm-pink-200 focus:border-charm-pink-400 focus:outline-none bg-white dark:bg-charm-dark-card dark:text-white text-sm transition-colors"
              />
            </div>
            <button type="submit" className="btn-pink px-5 py-3.5 flex items-center gap-2 text-sm">
              Join <ArrowRight size={16} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
