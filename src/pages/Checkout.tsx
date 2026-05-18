import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, ChevronRight, CheckCircle, XCircle, Copy } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

type Step = 'address' | 'payment' | 'success' | 'failed';

const MOCK_ADDRESS = {
  name: 'Afsha Shamreen',
  line1: '42, Rose Garden Apartments, MG Road',
  city: 'Darbhanga',
  state: 'Bihar',
  pincode: '846004',
  mobile: '+91 7541852649',
};

export default function Checkout() {
  const [step, setStep] = useState<Step>('address');
  const [upiId, setUpiId] = useState('');
  const [paying, setPaying] = useState(false);
  const { items, total, clearCart } = useCartStore();
  const navigate = useNavigate();

  const subtotal = total();
  const shipping = subtotal >= 499 ? 0 : 49;
  const finalTotal = subtotal + shipping;

  const handlePayment = async () => {
    if (!upiId.includes('@')) return;
    setPaying(true);
    await new Promise((r) => setTimeout(r, 2500));
    setPaying(false);
    const success = Math.random() > 0.15;
    if (success) { clearCart(); setStep('success'); }
    else setStep('failed');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[70vh]">
      <AnimatePresence mode="wait">
        {/* SUCCESS */}
        {step === 'success' && (
          <motion.div key="success" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center justify-center gap-6 py-20 text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}>
              <CheckCircle size={80} className="text-charm-mint-500" />
            </motion.div>
            <div>
              <h1 className="font-playfair font-black text-4xl text-gray-800 dark:text-white mb-2">Order Placed! 🎉</h1>
              <p className="text-gray-800">Your order has been placed successfully.</p>
              <p className="font-bold text-charm-mint-600 mt-1">Order ID: ORD-{Math.random().toString(36).slice(2, 8).toUpperCase()}</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => navigate('/orders')} className="btn-pink px-6 py-3 text-sm">View Orders</button>
              <button onClick={() => navigate('/')} className="btn-outline-pink px-6 py-3 text-sm">Continue Shopping</button>
            </div>
          </motion.div>
        )}

        {/* FAILED */}
        {step === 'failed' && (
          <motion.div key="failed" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center justify-center gap-6 py-20 text-center">
            <XCircle size={80} className="text-red-400" />
            <div>
              <h1 className="font-playfair font-bold text-4xl text-gray-800 dark:text-white mb-2">Payment Failed 😔</h1>
              <p className="text-gray-800">Something went wrong. Please try again.</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep('payment')} className="btn-pink px-6 py-3 text-sm">Retry Payment</button>
              <button onClick={() => navigate('/cart')} className="btn-outline-pink px-6 py-3 text-sm">Back to Cart</button>
            </div>
          </motion.div>
        )}

        {/* ADDRESS + PAYMENT STEPS */}
        {(step === 'address' || step === 'payment') && (
          <motion.div key="checkout" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Step Indicator */}
              <div className="flex items-center gap-3">
                {(['address', 'payment'] as const).map((s, i) => (
                  <div key={s} className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-all ${step === s || (s === 'address' && step === 'payment') ? 'bg-charm-pink-500 text-white' : 'bg-gray-100 text-gray-700'}`}>
                      {i + 1}
                    </div>
                    <span className={`text-sm font-semibold capitalize ${step === s ? 'text-charm-pink-500' : 'text-gray-700'}`}>{s}</span>
                    {i < 1 && <ChevronRight size={16} className="text-gray-500" />}
                  </div>
                ))}
              </div>

              {/* Address Step */}
              {step === 'address' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                  <h2 className="font-bold text-xl text-gray-800 dark:text-white">Delivery Address</h2>
                  <div className="p-5 rounded-2xl border-2 border-charm-pink-400 bg-charm-pink-50 dark:bg-charm-dark-card flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-charm-pink-500 flex items-center justify-center flex-shrink-0">
                      <MapPin size={18} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-800 dark:text-white">{MOCK_ADDRESS.name}</p>
                      <p className="text-sm text-gray-800 dark:text-gray-300 mt-0.5">{MOCK_ADDRESS.line1}</p>
                      <p className="text-sm text-gray-800 dark:text-gray-300">{MOCK_ADDRESS.city}, {MOCK_ADDRESS.state} - {MOCK_ADDRESS.pincode}</p>
                      <p className="text-sm text-gray-800 mt-0.5">{MOCK_ADDRESS.mobile}</p>
                    </div>
                    <span className="bg-charm-pink-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">Default</span>
                  </div>
                  <button className="text-sm text-charm-pink-500 font-semibold hover:underline">+ Add new address</button>
                  <button onClick={() => setStep('payment')} className="w-full btn-pink py-4 font-bold text-sm">
                    Continue to Payment <ChevronRight size={16} className="inline" />
                  </button>
                </motion.div>
              )}

              {/* Payment Step */}
              {step === 'payment' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
                  <h2 className="font-bold text-xl text-gray-800 dark:text-white">Pay via UPI</h2>

                  {/* QR Code Mock */}
                  <div className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white dark:bg-charm-dark-card border-2 border-charm-pink-100 dark:border-charm-dark-border">
                    <p className="text-sm text-gray-800">Scan QR with any UPI app</p>
                    <div className="w-48 h-48 rounded-2xl overflow-hidden border-4 border-charm-pink-200 flex items-center justify-center bg-charm-pink-50 relative">
                      {/* Mock QR */}
                      <div className="grid grid-cols-8 gap-0.5 p-3">
                        {Array.from({ length: 64 }).map((_, i) => (
                          <div key={i} className={`w-4 h-4 rounded-[1px] ${Math.random() > 0.5 ? 'bg-gray-800 dark:bg-white' : 'bg-white dark:bg-gray-800'}`} />
                        ))}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white dark:bg-charm-dark-card p-1 rounded-lg">
                          <span className="text-lg">💎</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-charm-pink-50 dark:bg-charm-dark-border px-4 py-2 rounded-xl">
                      <span className="text-sm font-bold text-gray-900 dark:text-white">wiftycharms@ybl</span>
                      <button onClick={() => navigator.clipboard.writeText('wiftycharms@ybl')}>
                        <Copy size={14} className="text-gray-700" />
                      </button>
                    </div>
                  </div>

                  <div className="relative flex items-center gap-4">
                    <div className="flex-1 border-t border-charm-pink-100 dark:border-charm-dark-border" />
                    <span className="text-xs text-gray-700 font-medium">OR ENTER UPI ID</span>
                    <div className="flex-1 border-t border-charm-pink-100 dark:border-charm-dark-border" />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-gray-200 mb-2">Your UPI ID</label>
                    <input
                      type="text"
                      placeholder="yourname@upi"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl border-2 border-charm-pink-200 focus:border-charm-pink-400 focus:outline-none bg-white dark:bg-charm-dark-card dark:text-white text-sm"
                    />
                    {upiId && !upiId.includes('@') && (
                      <p className="text-red-400 text-xs mt-1">Enter a valid UPI ID (e.g. name@upi)</p>
                    )}
                  </div>

                  {paying ? (
                    <div className="w-full py-4 rounded-2xl bg-charm-pink-100 dark:bg-charm-dark-card flex items-center justify-center gap-3">
                      <div className="w-5 h-5 border-2 border-charm-pink-500 border-t-transparent rounded-full animate-spin" />
                      <span className="font-bold text-charm-pink-600">Processing Payment...</span>
                    </div>
                  ) : (
                    <button
                      onClick={handlePayment}
                      disabled={!upiId.includes('@')}
                      className="w-full btn-pink py-4 font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Pay ₹{finalTotal} ⚡
                    </button>
                  )}
                </motion.div>
              )}
            </div>

            {/* Summary Sidebar */}
            <div className="card-charm p-5 h-fit sticky top-24">
              <h3 className="font-bold text-gray-800 dark:text-white mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden">
                      <img src={item.selectedVariant.images[0]} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">{item.product.name}</p>
                      <p className="text-xs text-gray-700">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-xs font-bold text-charm-pink-600">₹{item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-charm-pink-100 dark:border-charm-dark-border pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-gray-800"><span>Subtotal</span><span>₹{subtotal}</span></div>
                <div className="flex justify-between text-gray-800"><span>Shipping</span><span className={shipping === 0 ? 'text-charm-mint-500' : ''}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div>
                <div className="flex justify-between font-bold text-gray-800 dark:text-white text-base pt-1">
                  <span>Total</span><span className="text-charm-pink-600">₹{finalTotal}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
