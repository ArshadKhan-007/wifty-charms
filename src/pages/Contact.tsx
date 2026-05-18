import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-charm-pink-50 to-charm-lavender-50 dark:from-charm-dark-card dark:to-charm-dark py-14 px-4 text-center">
        <p className="font-dancing text-2xl text-charm-pink-400 mb-2">we'd love to hear from you</p>
        <h1 className="font-playfair font-black text-5xl text-gray-800 dark:text-white">Get in Touch 💌</h1>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-2 gap-12">
        {/* Info */}
        <div className="space-y-8">
          <div>
            <h2 className="font-bold text-2xl text-gray-800 dark:text-white mb-4">Contact Info</h2>
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: 'hello@wiftycharms.in', color: 'text-charm-pink-500' },
                { icon: Phone, label: 'Phone', value: '+91 7541852649', color: 'text-charm-lavender-500' },
                { icon: MapPin, label: 'Location', value: 'Darbhanga, Bihar, India', color: 'text-charm-aqua-400' },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-charm-dark-card shadow-sm">
                  <div className={`w-10 h-10 rounded-xl bg-charm-pink-50 dark:bg-charm-dark-border flex items-center justify-center ${color}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-700">{label}</p>
                    <p className="font-semibold text-sm text-gray-800 dark:text-white">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-charm p-6 bg-gradient-to-br from-charm-pink-50 to-charm-lavender-50 dark:from-charm-dark-card dark:to-charm-dark">
            <p className="font-bold text-gray-800 dark:text-white mb-2">Business Hours 🕐</p>
            <div className="space-y-1.5 text-sm text-gray-800 dark:text-gray-500">
              <div className="flex justify-between"><span>Monday – Friday</span><span className="font-semibold">9 AM – 7 PM</span></div>
              <div className="flex justify-between"><span>Saturday</span><span className="font-semibold">10 AM – 5 PM</span></div>
              <div className="flex justify-between"><span>Sunday</span><span className="text-charm-pink-400 font-semibold">Closed 💕</span></div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="card-charm p-8">
          {submitted ? (
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center justify-center h-full gap-4 text-center py-10">
              <div className="w-16 h-16 rounded-full bg-charm-mint-100 flex items-center justify-center">
                <Check size={32} className="text-charm-mint-500" />
              </div>
              <h3 className="font-bold text-xl text-gray-800 dark:text-white">Message Sent! 💕</h3>
              <p className="text-gray-700 text-sm">We'll get back to you within 24 hours.</p>
              <button onClick={() => setSubmitted(false)} className="btn-pink px-6 py-2.5 text-sm">Send Another</button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-bold text-xl text-gray-800 dark:text-white mb-5">Send a Message</h2>
              {[
                { label: 'Your Name', key: 'name', type: 'text', placeholder: 'Afsha Shamreen' },
                { label: 'Email', key: 'email', type: 'email', placeholder: 'you@email.com' },
                { label: 'Subject', key: 'subject', type: 'text', placeholder: 'Order inquiry, feedback...' },
              ].map(({ label, key, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-bold text-gray-800 mb-1.5 uppercase tracking-wider">{label}</label>
                  <input
                    type={type}
                    required
                    placeholder={placeholder}
                    value={form[key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border-2 border-charm-pink-200 focus:border-charm-pink-400 focus:outline-none bg-white dark:bg-charm-dark-card dark:text-white text-sm transition-colors"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1.5 uppercase tracking-wider">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us how we can help..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-charm-pink-200 focus:border-charm-pink-400 focus:outline-none bg-white dark:bg-charm-dark-card dark:text-white text-sm resize-none transition-colors"
                />
              </div>
              <button type="submit" className="w-full btn-pink py-4 font-bold text-sm flex items-center justify-center gap-2">
                <Send size={16} /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </motion.div>
  );
}
