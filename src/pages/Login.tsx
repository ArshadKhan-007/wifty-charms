import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Smartphone, Mail, ArrowRight, Sparkles } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

type Mode = 'email' | 'mobile' | 'otp';

export default function Login() {
  const [mode, setMode] = useState<Mode>('email');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const { login, loginWithOTP } = useAuthStore();
  const navigate = useNavigate();

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await login(email, password);
    setLoading(false);
    navigate('/dashboard');
  };

  const handleSendOTP = () => { setOtpSent(true); };

  const handleOTPLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await loginWithOTP(mobile, otp.join(''));
    setLoading(false);
    navigate('/dashboard');
  };

  const handleOTPInput = (val: string, i: number) => {
    const next = [...otp];
    next[i] = val.slice(-1);
    setOtp(next);
    if (val && i < 5) {
      const el = document.getElementById(`otp-${i + 1}`);
      el?.focus();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-charm-pink-50 via-charm-lavender-50 to-charm-aqua-50 dark:from-charm-dark dark:to-charm-dark-card">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="card-charm p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sparkles size={20} className="text-charm-pink-400" />
              <span className="font-playfair font-bold text-2xl bg-gradient-to-r from-charm-pink-500 to-charm-lavender-500 bg-clip-text text-transparent">
                Wifty Charms
              </span>
            </div>
            <p className="font-dancing text-xl text-charm-pink-400">Welcome back! ✨</p>
          </div>

          {/* Mode Tabs */}
          <div className="flex gap-1 p-1 bg-charm-pink-50 dark:bg-charm-dark-border rounded-2xl mb-6">
            {(['email', 'mobile', 'otp'] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold capitalize transition-all ${mode === m ? 'bg-white dark:bg-charm-dark-card shadow-sm text-charm-pink-500' : 'text-gray-700'}`}
              >
                {m === 'email' ? '📧 Email' : m === 'mobile' ? '📱 Mobile' : '🔢 OTP'}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Email Login */}
            {mode === 'email' && (
              <motion.form key="email" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                onSubmit={handleEmailLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1.5 uppercase tracking-wider">Email</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700" />
                    <input type="email" required placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3.5 rounded-2xl border-2 border-charm-pink-200 focus:border-charm-pink-400 focus:outline-none bg-white dark:bg-charm-dark-card dark:text-white text-sm transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1.5 uppercase tracking-wider">Password</label>
                  <div className="relative">
                    <input type={showPw ? 'text' : 'password'} required placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-2xl border-2 border-charm-pink-200 focus:border-charm-pink-400 focus:outline-none bg-white dark:bg-charm-dark-card dark:text-white text-sm transition-colors pr-12" />
                    <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-700">
                      {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <button type="submit" disabled={loading}
                  className="w-full btn-pink py-4 font-bold text-sm flex items-center justify-center gap-2">
                  {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <>Login <ArrowRight size={16} /></>}
                </button>
              </motion.form>
            )}

            {/* Mobile Login */}
            {mode === 'mobile' && (
              <motion.form key="mobile" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                onSubmit={handleEmailLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1.5 uppercase tracking-wider">Mobile Number</label>
                  <div className="relative">
                    <Smartphone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700" />
                    <input type="tel" required placeholder="+91 7541852649" value={mobile} onChange={(e) => setMobile(e.target.value)}
                      className="w-full pl-10 pr-4 py-3.5 rounded-2xl border-2 border-charm-pink-200 focus:border-charm-pink-400 focus:outline-none bg-white dark:bg-charm-dark-card dark:text-white text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1.5 uppercase tracking-wider">Password</label>
                  <input type="password" required placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-2xl border-2 border-charm-pink-200 focus:border-charm-pink-400 focus:outline-none bg-white dark:bg-charm-dark-card dark:text-white text-sm" />
                </div>
                <button type="submit" disabled={loading} className="w-full btn-pink py-4 font-bold text-sm">
                  {loading ? 'Logging in...' : 'Login →'}
                </button>
              </motion.form>
            )}

            {/* OTP Login */}
            {mode === 'otp' && (
              <motion.form key="otp" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                onSubmit={handleOTPLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1.5 uppercase tracking-wider">Mobile Number</label>
                  <div className="flex gap-2">
                    <input type="tel" placeholder="+91 7541852649" value={mobile} onChange={(e) => setMobile(e.target.value)}
                      className="flex-1 px-4 py-3.5 rounded-2xl border-2 border-charm-pink-200 focus:border-charm-pink-400 focus:outline-none bg-white dark:bg-charm-dark-card dark:text-white text-sm" />
                    <button type="button" onClick={handleSendOTP} className="btn-pink px-4 py-3.5 text-xs">
                      {otpSent ? 'Resend' : 'Send OTP'}
                    </button>
                  </div>
                </div>
                {otpSent && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <label className="block text-xs font-bold text-gray-800 mb-1.5 uppercase tracking-wider">Enter OTP</label>
                    <div className="flex gap-2 justify-center">
                      {otp.map((digit, i) => (
                        <input key={i} id={`otp-${i}`} type="text" maxLength={1} value={digit}
                          onChange={(e) => handleOTPInput(e.target.value, i)}
                          className="w-12 h-12 text-center text-xl font-bold rounded-2xl border-2 border-charm-pink-200 focus:border-charm-pink-400 focus:outline-none dark:bg-charm-dark-card dark:text-white transition-colors" />
                      ))}
                    </div>
                  </motion.div>
                )}
                <button type="submit" disabled={loading || !otpSent} className="w-full btn-pink py-4 font-bold text-sm disabled:opacity-50">
                  {loading ? 'Verifying...' : 'Verify & Login →'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Divider */}
          <div className="relative flex items-center gap-4 my-5">
            <div className="flex-1 border-t border-charm-pink-100 dark:border-charm-dark-border" />
            <span className="text-xs text-gray-700">OR</span>
            <div className="flex-1 border-t border-charm-pink-100 dark:border-charm-dark-border" />
          </div>

          {/* Google Button */}
          <button
            type="button"
            onClick={async () => { setLoading(true); await login('google', 'google'); setLoading(false); navigate('/dashboard'); }}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl border-2 border-gray-200 dark:border-charm-dark-border hover:border-charm-pink-200 hover:bg-charm-pink-50 dark:hover:bg-charm-dark-border transition-all text-sm font-semibold text-gray-800 dark:text-gray-300 disabled:opacity-50"
          >
            <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
            Continue with Google
          </button>

          <p className="text-center text-xs text-gray-700 mt-6">
            Don't have an account?{' '}
            <Link to="/signup" className="font-bold text-charm-pink-500 hover:underline">Sign up free</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
