import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Search, Truck, CheckCircle2, Clock, PackageCheck, AlertCircle, MapPin } from 'lucide-react';
import { Order } from '../types';

export const OrderTrackingModal: React.FC = () => {
  const { isOrderTrackingOpen, setIsOrderTrackingOpen, findOrderById, orders } = useStore();
  const [searchInput, setSearchInput] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(orders[0] || null);
  const [notFound, setNotFound] = useState(false);

  if (!isOrderTrackingOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setNotFound(false);
    if (!searchInput.trim()) return;

    const found = findOrderById(searchInput);
    if (found) {
      setSearchedOrder(found);
    } else {
      setNotFound(true);
    }
  };

  const steps = [
    { key: 'placed', label: 'Order Placed', desc: 'Received & verified by VIK studio' },
    { key: 'packed', label: 'Packed & Sealed', desc: 'Bengaluru fulfillment hub' },
    { key: 'shipped', label: 'In Transit', desc: 'Delhivery Air Express transit' },
    { key: 'delivered', label: 'Delivered', desc: 'Doorstep delivered' },
  ];

  const getStepStatus = (stepKey: string, currentStatus: Order['orderStatus']) => {
    const order = ['placed', 'processing', 'packed', 'shipped', 'delivered'];
    const currentIndex = order.indexOf(currentStatus);
    const stepIndex = order.indexOf(stepKey);

    if (currentIndex >= stepIndex) return 'completed';
    if (currentIndex === stepIndex - 1) return 'current';
    return 'upcoming';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-[#121217] border border-white/10 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-white" />
            <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-tight">
              Delhivery Air Express Tracking
            </h2>
          </div>
          <button
            onClick={() => setIsOrderTrackingOpen(false)}
            className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/5"
            aria-label="Close tracking"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-5 sm:p-8 flex-1 space-y-6">
          {/* Tracking Search Input */}
          <form onSubmit={handleSearch} className="space-y-2">
            <label className="block text-xs font-semibold uppercase text-zinc-400">
              Enter Order ID or Delhivery AWB Number
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="e.g. VIK-89240 or DL-AIR-892401"
                className="w-full bg-[#18181f] border border-white/10 rounded px-3 py-2.5 text-xs font-mono uppercase text-white placeholder-zinc-500 focus:outline-none focus:border-white/30"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-white text-black font-bold text-xs uppercase tracking-wider rounded hover:bg-zinc-200 transition-colors shrink-0"
              >
                Track
              </button>
            </div>
            {notFound && (
              <p className="text-xs text-rose-400 flex items-center gap-1.5 mt-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Order not found. Please verify the ID or check with our team on WhatsApp.</span>
              </p>
            )}
          </form>

          {/* Active Tracked Order Details */}
          {searchedOrder && (
            <div className="space-y-6 pt-4 border-t border-white/5">
              {/* Order Meta Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#181820] p-4 rounded-xl border border-white/5 text-xs font-mono">
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase">Order Reference</span>
                  <span className="text-white font-bold text-sm">{searchedOrder.id}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase">Courier Partner</span>
                  <span className="text-zinc-200">{searchedOrder.courierPartner}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase">Air Waybill (AWB)</span>
                  <span className="text-emerald-400 font-bold">{searchedOrder.trackingNumber}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase">Current State</span>
                  <span className="text-white uppercase font-bold bg-white/10 px-2 py-0.5 rounded">
                    {searchedOrder.orderStatus}
                  </span>
                </div>
              </div>

              {/* Visual Step Timeline */}
              <div className="space-y-4 py-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                  Shipment Progression
                </h4>

                <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-zinc-800">
                  {steps.map((st) => {
                    const status = getStepStatus(st.key, searchedOrder.orderStatus);
                    const isDone = status === 'completed';

                    return (
                      <div key={st.key} className="relative flex items-start gap-4">
                        <div
                          className={`absolute -left-6 top-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                            isDone
                              ? 'bg-emerald-500 border-emerald-400'
                              : 'bg-zinc-900 border-zinc-700'
                          }`}
                        >
                          {isDone && <CheckCircle2 className="w-3 h-3 text-black" />}
                        </div>

                        <div>
                          <div className={`text-xs font-bold uppercase ${isDone ? 'text-white' : 'text-zinc-500'}`}>
                            {st.label}
                          </div>
                          <div className="text-[11px] text-zinc-400 mt-0.5">{st.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Destination */}
              <div className="bg-[#16161c] p-4 rounded-xl text-xs space-y-2 border border-white/5">
                <div className="flex items-center gap-2 font-bold text-white uppercase">
                  <MapPin className="w-4 h-4 text-zinc-400" />
                  <span>Destination Address</span>
                </div>
                <div className="text-zinc-300">
                  {searchedOrder.customer.fullName} · {searchedOrder.customer.phone}
                </div>
                <div className="text-zinc-400">
                  {searchedOrder.customer.street}, {searchedOrder.customer.city}, {searchedOrder.customer.state} - {searchedOrder.customer.pinCode}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
