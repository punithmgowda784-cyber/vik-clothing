import React from 'react';
import { useStore } from '../context/StoreContext';
import { X, ShieldCheck, Truck, RefreshCw, FileText } from 'lucide-react';

export const PoliciesModal: React.FC = () => {
  const { isPoliciesOpen, setIsPoliciesOpen } = useStore();

  if (!isPoliciesOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-2xl bg-[#121217] border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-white" />
            <h3 className="text-base font-bold text-white uppercase tracking-tight">
              {isPoliciesOpen === 'shipping' && 'Shipping & Pan-India Delivery Policy'}
              {isPoliciesOpen === 'returns' && '7-Day Doorstep Returns & Exchanges'}
              {isPoliciesOpen === 'privacy' && 'Privacy & Data Protection Policy'}
              {isPoliciesOpen === 'terms' && 'Terms of Service & Brand Agreement'}
            </h3>
          </div>
          <button
            onClick={() => setIsPoliciesOpen(null)}
            className="text-zinc-400 hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Policy Content */}
        <div className="overflow-y-auto text-xs sm:text-sm text-zinc-300 leading-relaxed space-y-4 pr-1 font-normal">
          {isPoliciesOpen === 'shipping' && (
            <>
              <p>
                At VIK CLOTHING, every drop is handled with utmost precision. All garments are inspected at our Bengaluru studio, packed in 100% recyclable tamper-proof packaging, and dispatched within 24 hours.
              </p>
              <h4 className="font-bold text-white uppercase text-xs pt-2">Delivery Timelines:</h4>
              <ul className="list-disc pl-5 space-y-1.5 text-zinc-400 font-mono text-xs">
                <li>Metro Cities (Bengaluru, Mumbai, Delhi-NCR, Hyderabad, Chennai): 2 to 3 Business Days via Delhivery Air Express.</li>
                <li>Tier 2 &amp; Tier 3 Cities: 3 to 5 Business Days.</li>
                <li>Remote / North-East regions: 5 to 7 Business Days.</li>
              </ul>
              <h4 className="font-bold text-white uppercase text-xs pt-2">Free Delivery:</h4>
              <p>
                Orders above ₹1,499 qualify for automatic Free Express Delivery across all serviceable Indian PIN codes.
              </p>
            </>
          )}

          {isPoliciesOpen === 'returns' && (
            <>
              <p>
                We want you to wear VIK CLOTHING with absolute pride. If the sizing is not optimal or if there is any craftsmanship defect, we provide a hassle-free 7-day doorstep size exchange.
              </p>
              <h4 className="font-bold text-white uppercase text-xs pt-2">Conditions for Exchange:</h4>
              <ul className="list-disc pl-5 space-y-1.5 text-zinc-400">
                <li>Item must be unwashed, unworn, and with original VIK tags attached.</li>
                <li>Exchange request must be initiated within 7 days of delivery.</li>
                <li>Our courier partner will arrange doorstep reverse pickup free of cost.</li>
              </ul>
              <p className="pt-2">
                To initiate an exchange, click the WhatsApp button on the website or email <strong className="text-white">support@vikclothing.in</strong> with your Order ID.
              </p>
            </>
          )}

          {isPoliciesOpen === 'privacy' && (
            <>
              <p>
                VIK CLOTHING (Vedanth &amp; Ruthvik) is committed to protecting your personal data. We never sell or rent customer phone numbers, addresses, or emails to third parties.
              </p>
              <p>
                Customer shipping details are shared strictly with verified courier partners (e.g. Delhivery) solely for delivering packages and dispatching SMS/WhatsApp tracking notifications.
              </p>
              <p>
                Payment data is encrypted and handled exclusively by PCI-DSS compliant providers such as Razorpay. No card numbers or bank credentials are ever stored on our servers.
              </p>
            </>
          )}

          {isPoliciesOpen === 'terms' && (
            <>
              <p>
                By placing an order on VIK CLOTHING, you acknowledge that all visual designs, logos, typography, and silhouettes are the original intellectual property of Vedanth and Ruthvik.
              </p>
              <p>
                Unauthorized reproduction, reselling, or commercial imitation of VIK brand assets is strictly prohibited under Indian Trademark and Copyright laws.
              </p>
              <p>
                Orders may be cancelled if fraudulent or abusive activity is detected. Cash on Delivery orders require phone/SMS confirmation before dispatch.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
