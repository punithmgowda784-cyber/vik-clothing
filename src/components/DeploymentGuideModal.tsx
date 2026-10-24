import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Globe, Shield, CreditCard, Search, Share2, Smartphone, CheckSquare, ChevronRight } from 'lucide-react';

export const DeploymentGuideModal: React.FC = () => {
  const { isDeploymentGuideOpen, setIsDeploymentGuideOpen } = useStore();
  const [activeStep, setActiveStep] = useState<number>(0);

  if (!isDeploymentGuideOpen) return null;

  const steps = [
    {
      id: 'domain',
      title: '1. Custom Domain & HTTPS Setup',
      icon: Globe,
      content: (
        <div className="space-y-3">
          <p>
            To launch VIK CLOTHING under your official domain (e.g., <code className="bg-black px-1.5 py-0.5 rounded text-white">vikclothing.in</code> or <code className="bg-black px-1.5 py-0.5 rounded text-white">vikclothing.com</code>):
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-zinc-300 font-mono text-xs">
            <li>Purchase the domain from GoDaddy, Namecheap, or Google Domains/Squarespace.</li>
            <li>In your hosting dashboard (Cloud Run, Vercel, or VPS), go to <strong>Domains → Add Custom Domain</strong>.</li>
            <li>Add the DNS records at your registrar:
              <div className="bg-[#181820] p-3 rounded mt-1.5 text-zinc-300">
                Type: <strong>CNAME</strong> | Host: <strong>www</strong> | Value: <strong>cname.yourhost.com</strong><br />
                Type: <strong>A Record</strong> | Host: <strong>@</strong> | Value: <strong>IP Address</strong>
              </div>
            </li>
            <li>HTTPS / SSL certificates are automatically provisioned via Let's Encrypt at zero cost.</li>
          </ol>
        </div>
      ),
    },
    {
      id: 'razorpay',
      title: '2. Razorpay Live Payment Gateway (India)',
      icon: CreditCard,
      content: (
        <div className="space-y-3">
          <p>
            VIK CLOTHING is pre-configured for India's #1 gateway Razorpay (UPI, Google Pay, PhonePe, Paytm, RuPay, Visa, Mastercard, NetBanking).
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-zinc-300 font-mono text-xs">
            <li>Create an account at <a href="https://razorpay.com" target="_blank" rel="noreferrer" className="text-white underline">razorpay.com</a> and complete your business KYC.</li>
            <li>Navigate to <strong>Settings → API Keys → Generate Live Key</strong>.</li>
            <li>Store your keys securely in your environment variables:
              <div className="bg-[#181820] p-3 rounded mt-1.5 text-emerald-400">
                RAZORPAY_KEY_ID="rzp_live_xxxxxxxxxxxx"<br />
                RAZORPAY_KEY_SECRET="your_live_secret"
              </div>
            </li>
            <li>Never expose the secret key in frontend code; verify orders via webhook signatures on the backend.</li>
          </ol>
        </div>
      ),
    },
    {
      id: 'seo',
      title: '3. Google Search Console & Sitemap Indexing',
      icon: Search,
      content: (
        <div className="space-y-3">
          <p>
            Your website already contains valid <code className="bg-black px-1.5 py-0.5 rounded text-white">sitemap.xml</code> and <code className="bg-black px-1.5 py-0.5 rounded text-white">robots.txt</code>, plus Schema.org JSON-LD structured data.
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-zinc-300 font-mono text-xs">
            <li>Visit <a href="https://search.google.com/search-console" target="_blank" rel="noreferrer" className="text-white underline">search.google.com/search-console</a>.</li>
            <li>Add property: <strong>https://vikclothing.in</strong></li>
            <li>Verify domain ownership via DNS TXT record or HTML meta tag.</li>
            <li>Go to <strong>Sitemaps → Add new sitemap</strong>, enter <code className="text-white">sitemap.xml</code>, and submit.</li>
            <li>Target search terms: <em>VIK Clothing, VIK Streetwear India, Oversized T-shirts India, Heavyweight Hoodies Bengaluru</em>.</li>
          </ol>
        </div>
      ),
    },
    {
      id: 'pwa',
      title: '4. Mobile PWA & Android APK Generation',
      icon: Smartphone,
      content: (
        <div className="space-y-3">
          <p>
            VIK CLOTHING is a fully compliant Progressive Web App with standalone display, web manifest, and offline service worker.
          </p>
          <div className="bg-[#181820] p-3.5 rounded-xl border border-white/5 space-y-2 text-xs">
            <div className="font-bold text-white uppercase">How to convert to Google Play Store APK:</div>
            <p className="text-zinc-300">
              1. Open <a href="https://www.pwabuilder.com" target="_blank" rel="noreferrer" className="text-emerald-400 underline font-mono">pwabuilder.com</a> in your browser.<br />
              2. Enter your live website URL (e.g. <code className="text-white">https://vikclothing.in</code>).<br />
              3. Click <strong>Package for Android (TWA)</strong>.<br />
              4. Download the signed APK or AAB bundle for distribution directly or publishing to Google Play Store!
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'social',
      title: '5. Instagram Shopping & Meta Catalog Feed',
      icon: Share2,
      content: (
        <div className="space-y-3">
          <p>
            Streetwear thrives on Instagram and social commerce. Set up your official catalog tagging:
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-zinc-300 font-mono text-xs">
            <li>Create a Meta Business Suite account connected to your Instagram page: <strong>@vikclothing.in</strong>.</li>
            <li>Go to <strong>Commerce Manager → Add Catalog</strong>.</li>
            <li>Use the <strong>Export JSON/CSV</strong> feature from the VIK Admin Dashboard to upload your products.</li>
            <li>Enable product tagging on Instagram Reels, Stories, and Posts so followers can tap directly to buy!</li>
          </ol>
        </div>
      ),
    },
    {
      id: 'checklist',
      title: '6. Final Launch Testing Checklist',
      icon: CheckSquare,
      content: (
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2 text-emerald-400">
            <span>✓</span>
            <span className="text-zinc-200">Catalog persistence &amp; Admin product edit/remove verified.</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-400">
            <span>✓</span>
            <span className="text-zinc-200">Bag drawer &amp; promo coupons (VIKFIRST15, LEGACY20) calculated accurately.</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-400">
            <span>✓</span>
            <span className="text-zinc-200">Indian address format with 6-digit PIN code validated.</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-400">
            <span>✓</span>
            <span className="text-zinc-200">Delhivery Air Express tracking timeline simulator operational.</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-400">
            <span>✓</span>
            <span className="text-zinc-200">PWA install prompt, service worker, and web manifest active.</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-400">
            <span>✓</span>
            <span className="text-zinc-200">Direct WhatsApp support button connected with pre-filled enquiry.</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-3xl bg-[#121217] border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-white" />
            <h3 className="text-base font-bold text-white uppercase tracking-tight">
              Production Launch &amp; Setup Guide
            </h3>
          </div>
          <button
            onClick={() => setIsDeploymentGuideOpen(false)}
            className="text-zinc-400 hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Tabs Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <button
                key={st.id}
                onClick={() => setActiveStep(idx)}
                className={`p-3 rounded-lg border text-left transition-all ${
                  activeStep === idx
                    ? 'border-white bg-[#1a1a24] text-white'
                    : 'border-white/5 bg-[#14141a] text-zinc-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 mb-1.5" />
                <div className="text-xs font-bold line-clamp-1">{st.title}</div>
              </button>
            );
          })}
        </div>

        {/* Active Step Content */}
        <div className="overflow-y-auto bg-[#16161e] p-5 sm:p-6 rounded-xl border border-white/5 flex-1">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
            {steps[activeStep].title}
          </h4>
          <div className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
            {steps[activeStep].content}
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs">
          <button
            disabled={activeStep === 0}
            onClick={() => setActiveStep(activeStep - 1)}
            className="px-4 py-2 rounded bg-[#1e1e26] text-zinc-300 hover:text-white disabled:opacity-40 uppercase font-semibold"
          >
            Previous Step
          </button>

          <span className="font-mono text-zinc-500">
            Step {activeStep + 1} of {steps.length}
          </span>

          <button
            disabled={activeStep === steps.length - 1}
            onClick={() => setActiveStep(activeStep + 1)}
            className="px-4 py-2 rounded bg-white text-black font-bold uppercase hover:bg-zinc-200 disabled:opacity-40"
          >
            Next Step
          </button>
        </div>
      </div>
    </div>
  );
};
