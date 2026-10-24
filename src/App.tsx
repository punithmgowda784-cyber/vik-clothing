import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ShopSection } from './components/ShopSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AdminDashboard } from './components/AdminDashboard';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { SizeChartModal } from './components/SizeChartModal';
import { PoliciesModal } from './components/PoliciesModal';
import { DeploymentGuideModal } from './components/DeploymentGuideModal';
import { ToastContainer } from './components/ToastContainer';
import { MessageSquare, SlidersHorizontal, Sparkles } from 'lucide-react';

const MainLayout: React.FC = () => {
  const { setIsAdminOpen, setIsDeploymentGuideOpen } = useStore();

  const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(
    'Hi Vedanth & Ruthvik, I am exploring VIK CLOTHING and have a question regarding drops!'
  )}`;

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col font-sans selection:bg-white selection:text-black">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Page Flow */}
      <main className="flex-1">
        <Hero />
        <ShopSection />
        <AboutSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Drawers & Overlays */}
      <ProductDetailModal />
      <CartDrawer />
      <CheckoutModal />
      <AdminDashboard />
      <OrderTrackingModal />
      <SizeChartModal />
      <PoliciesModal />
      <DeploymentGuideModal />

      {/* Toast Notification Container */}
      <ToastContainer />

      {/* Floating Action Quick Buttons */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
        {/* Quick Admin Access Floating Pill */}
        <button
          onClick={() => setIsAdminOpen(true)}
          className="hidden sm:flex items-center gap-2 px-3 py-2 bg-[#121217]/90 backdrop-blur-md border border-white/15 text-zinc-300 hover:text-white rounded-full text-xs font-semibold shadow-xl transition-all hover:scale-105 active:scale-95"
          title="Manage products, edit stock, view orders"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
          <span>Admin Portal</span>
        </button>

        {/* WhatsApp Direct Float */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-emerald-500 hover:bg-emerald-400 text-black rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 border-2 border-black"
          aria-label="Direct WhatsApp Enquiry"
          title="Chat directly on WhatsApp with Vedanth & Ruthvik"
        >
          <MessageSquare className="w-5 h-5 fill-current" />
        </a>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainLayout />
    </StoreProvider>
  );
}
