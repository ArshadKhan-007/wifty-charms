import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Sparkles } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signup } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await signup(name, email, mobile, password);
    setLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-charm-lavender-50 via-charm-pink-50 to-charm-aqua-50 dark:from-charm-dark dark:to-charm-dark-card">
      <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} className="w-full max-w-md">
        <div className="card-charm p-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sparkles size={20} className="text-charm-pink-400" />
              <span className="font-playfair font-bold text-2xl bg-gradient-to-r from-charm-pink-500 to-charm-lavender-500 bg-clip-text text-transparent">
                Wifty Charms
              </span>
            </div>
            <p className="font-dancing text-xl text-charm-pink-400">Join the charm family! 💕</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { label: 'Full Name', placeholder: 'Your Name', value: name, set: setName, type: 'text' },
              { label: 'Email', placeholder: 'you@email.com', value: email, set: setEmail, type: 'email' },
              { label: 'Mobile Number', placeholder: '+91 7541852649', value: mobile, set: setMobile, type: 'tel' },
            ].map(({ label, placeholder, value, set, type }) => (
              <div key={label}>
                <label className="block text-xs font-bold text-gray-800 mb-1.5 uppercase tracking-wider">{label}</label>
                <input
                  type={type}
                  required
                  placeholder={placeholder}
                  value={value}
                  onChange={(e) => set(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-2xl border-2 border-charm-pink-200 focus:border-charm-pink-400 focus:outline-none bg-white dark:bg-charm-dark-card dark:text-white text-sm transition-colors"
                />
              </div>
            ))}
            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1.5 uppercase tracking-wider">Password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  required
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3.5 pr-12 rounded-2xl border-2 border-charm-pink-200 focus:border-charm-pink-400 focus:outline-none bg-white dark:bg-charm-dark-card dark:text-white text-sm"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-700">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <p className="text-xs text-gray-700">
              By signing up, you agree to our{' '}
              <span className="text-charm-pink-500 cursor-pointer hover:underline">Terms</span> &{' '}
              <span className="text-charm-pink-500 cursor-pointer hover:underline">Privacy Policy</span>
            </p>

            <button type="submit" disabled={loading} className="w-full btn-pink py-4 font-bold text-sm flex items-center justify-center gap-2">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Create Account ✨'}
            </button>
          </form>

          <p className="text-center text-xs text-gray-700 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-charm-pink-500 hover:underline">Login</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
