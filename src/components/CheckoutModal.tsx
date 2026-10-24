import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, CheckCircle2, ShieldCheck, Truck, CreditCard, Banknote, ArrowRight, Printer, AlertTriangle } from 'lucide-react';

export const CheckoutModal: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    discountAmount,
    shippingFee,
    cartTotal,
    appliedPromo,
    isCheckoutOpen,
    setIsCheckoutOpen,
    createOrder,
    lastPlacedOrder,
    setLastPlacedOrder,
    setIsOrderTrackingOpen,
  } = useStore();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [apartment, setApartment] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Karnataka');
  const [pinCode, setPinCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod'>('razorpay');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOrderSuccess, setIsOrderSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isCheckoutOpen) return null;

  const codFee = paymentMethod === 'cod' ? 49 : 0;
  const finalPayable = cartTotal + codFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || !email.trim() || !phone.trim() || !street.trim() || !city.trim() || !pinCode.trim()) {
      setErrorMsg('Please complete all required shipping fields.');
      return;
    }

    if (pinCode.trim().length !== 6 || !/^\d{6}$/.test(pinCode.trim())) {
      setErrorMsg('Please enter a valid 6-digit Indian PIN Code.');
      return;
    }

    setIsSubmitting(true);

    // Simulate payment verification / order processing
    setTimeout(() => {
      const order = createOrder({
        customer: {
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          street: street.trim(),
          apartment: apartment.trim(),
          city: city.trim(),
          state: state.trim(),
          pinCode: pinCode.trim(),
        },
        items: [...cart],
        subtotal: cartSubtotal,
        discount: discountAmount,
        shippingFee: shippingFee + codFee,
        total: finalPayable,
        paymentMethod,
        paymentStatus: paymentMethod === 'razorpay' ? 'paid' : 'pending_cod',
        orderStatus: 'placed',
      });

      setIsSubmitting(false);
      setIsOrderSuccess(true);
    }, 1200);
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setIsOrderSuccess(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl bg-[#121217] border border-white/10 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-zinc-300" />
            <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-tight">
              {isOrderSuccess ? 'Order Confirmed' : 'Express Checkout · Pan India'}
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/5"
            aria-label="Close checkout"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-5 sm:p-8 flex-1">
          {isOrderSuccess && lastPlacedOrder ? (
            /* Order Success View */
            <div className="text-center py-6 sm:py-8 space-y-6">
              <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tight">
                  Thank you, {lastPlacedOrder.customer.fullName}!
                </h3>
                <p className="text-sm text-zinc-400 mt-1">
                  Your VIK CLOTHING drop is confirmed. A receipt and Delhivery tracking details have been recorded.
                </p>
              </div>

              {/* Order Reference Box */}
              <div className="bg-[#181820] border border-white/10 rounded-xl p-5 max-w-md mx-auto text-left space-y-3 font-mono text-xs">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-zinc-400">Order ID</span>
                  <span className="text-white font-bold">{lastPlacedOrder.id}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-zinc-400">Delhivery Air AWB</span>
                  <span className="text-emerald-400 font-bold">{lastPlacedOrder.trackingNumber}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-zinc-400">Payment</span>
                  <span className="text-white uppercase font-bold">
                    {lastPlacedOrder.paymentMethod === 'razorpay' ? 'Paid via Razorpay UPI / Card' : 'Cash on Delivery (Pending)'}
                  </span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-zinc-400">Delivery Address</span>
                  <span className="text-zinc-200 text-right">
                    {lastPlacedOrder.customer.street}, {lastPlacedOrder.customer.city}, {lastPlacedOrder.customer.pinCode}
                  </span>
                </div>
                <div className="flex justify-between pt-1 text-sm font-bold">
                  <span className="text-zinc-300">Total Paid</span>
                  <span className="text-white">₹{lastPlacedOrder.total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                <button
                  onClick={() => {
                    handleClose();
                    setIsOrderTrackingOpen(true);
                  }}
                  className="px-6 py-3 bg-white text-black font-bold text-xs uppercase tracking-wider rounded-md hover:bg-zinc-200 transition-colors flex items-center gap-2"
                >
                  <Truck className="w-4 h-4" />
                  <span>Track Live Delivery Progress</span>
                </button>

                <button
                  onClick={() => window.print()}
                  className="px-5 py-3 bg-[#1e1e26] text-white font-medium text-xs uppercase tracking-wider rounded-md border border-white/10 hover:border-white/30 transition-colors flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Receipt</span>
                </button>
              </div>
            </div>
          ) : (
            /* Checkout Form */
            <form onSubmit={handlePlaceOrder} className="space-y-6">
              {errorMsg && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs rounded-md flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* 1. Customer Information */}
              <div>
                <h3 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest mb-3">
                  01. Customer Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Vedanth Sharma"
                      className="w-full bg-[#18181f] border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white/30"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vedanth@example.com"
                      className="w-full bg-[#18181f] border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white/30"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                      Phone Number (For Delhivery SMS / WhatsApp alerts) *
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3 text-xs font-mono bg-[#202028] border border-r-0 border-white/10 text-zinc-400 rounded-l">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="98765 43210"
                        className="w-full bg-[#18181f] border border-white/10 rounded-r px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white/30 font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Shipping Address */}
              <div className="pt-4 border-t border-white/5">
                <h3 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest mb-3">
                  02. Shipping Address (Pan India Delivery)
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                      Street Address &amp; House / Flat No. *
                    </label>
                    <input
                      type="text"
                      required
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="e.g. 42, 100ft Road, Indiranagar"
                      className="w-full bg-[#18181f] border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white/30"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Bengaluru"
                        className="w-full bg-[#18181f] border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white/30"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                        State *
                      </label>
                      <input
                        type="text"
                        required
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        placeholder="Karnataka"
                        className="w-full bg-[#18181f] border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white/30"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                        6-Digit PIN Code *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value)}
                        placeholder="560038"
                        className="w-full bg-[#18181f] border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white/30 font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Payment Method */}
              <div className="pt-4 border-t border-white/5">
                <h3 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest mb-3">
                  03. Payment Method
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  {/* Razorpay Option */}
                  <label
                    className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'razorpay'
                        ? 'border-white bg-[#181822]'
                        : 'border-white/10 bg-[#141418] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'razorpay'}
                      onChange={() => setPaymentMethod('razorpay')}
                      className="mt-0.5"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-emerald-400" />
                        <span className="text-xs font-bold text-white uppercase">
                          Razorpay (UPI / Cards / NetBanking)
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1 leading-snug">
                        Instant payment via Google Pay, PhonePe, Paytm, Credit/Debit cards. Server-side verification simulated in test mode.
                      </p>
                    </div>
                  </label>

                  {/* Cash on Delivery Option */}
                  <label
                    className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-white bg-[#181822]'
                        : 'border-white/10 bg-[#141418] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="mt-0.5"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <Banknote className="w-4 h-4 text-amber-400" />
                        <span className="text-xs font-bold text-white uppercase">
                          Cash on Delivery (COD)
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1 leading-snug">
                        Pay cash or UPI directly to courier upon delivery (+₹49 handling fee).
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Summary and Confirmation Button */}
              <div className="pt-4 border-t border-white/5 space-y-3">
                <div className="bg-[#16161c] p-4 rounded-xl space-y-2 text-xs font-mono">
                  <div className="flex justify-between text-zinc-400">
                    <span>Items ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
                    <span className="text-white">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Discount ({appliedPromo?.code})</span>
                      <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-400">
                    <span>Shipping Fee</span>
                    <span className="text-white">
                      {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                    </span>
                  </div>
                  {paymentMethod === 'cod' && (
                    <div className="flex justify-between text-zinc-400">
                      <span>COD Handling Fee</span>
                      <span className="text-white">₹49</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-white/10 flex justify-between text-sm font-bold text-white">
                    <span>Final Amount Payable</span>
                    <span className="tabular-nums">₹{finalPayable.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || cart.length === 0}
                  className="w-full py-4 bg-white hover:bg-zinc-200 text-black font-black text-xs uppercase tracking-widest rounded-md transition-all flex items-center justify-center gap-2 disabled:bg-zinc-800 disabled:text-zinc-600 shadow-xl"
                >
                  {isSubmitting ? (
                    <span>Processing Order...</span>
                  ) : (
                    <>
                      <span>Confirm &amp; Place Order (₹{finalPayable.toLocaleString('en-IN')})</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
