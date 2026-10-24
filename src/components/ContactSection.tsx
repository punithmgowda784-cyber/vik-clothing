import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';

const FAQS = [
  {
    q: 'How does VIK oversized sizing fit compared to standard tees?',
    a: 'All VIK T-shirts and hoodies are tailored with a signature drop-shoulder relaxed boxy fit. Order your normal chest size for an authentic streetwear drape. If you prefer a regular tailored fit, we recommend ordering one size smaller.',
  },
  {
    q: 'How fast is delivery across India?',
    a: 'Orders placed before 2 PM IST are dispatched the same day from our Bengaluru studio. Delhivery Air Express takes 2–3 days for metro cities (Bengaluru, Mumbai, Delhi-NCR, Hyderabad) and 3–5 days for the rest of India.',
  },
  {
    q: 'What is your return & exchange policy?',
    a: 'We offer hassle-free 7-day doorstep size exchanges. If your tee or hoodie does not fit as desired, initiate an exchange request with one click or via WhatsApp and our courier partner will pick it up from your doorstep.',
  },
  {
    q: 'How should I wash my 260 GSM and 400 GSM pieces?',
    a: 'To preserve the dense cotton fibers and high-density screen print, wash inside out in cold water on a gentle cycle. Hang dry in shade. Never iron directly onto the chest graphics.',
  },
];

export const ContactSection: React.FC = () => {
  const { submitInquiry, setIsPoliciesOpen } = useStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Product Enquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    submitInquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || '+91 -',
      subject: subject.trim(),
      message: message.trim(),
    });

    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(
    'Hi Vedanth & Ruthvik, I am reaching out from VIK CLOTHING website regarding a product drop enquiry!'
  )}`;

  return (
    <section id="contact" className="py-20 bg-[#09090b] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs font-semibold tracking-[0.25em] text-zinc-400 uppercase">
            DIRECT ACCESS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-tight mt-1">
            Connect With The Founders
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-2">
            Have a question about fit, custom drops, or tracking? Talk directly to our Bengaluru team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct WhatsApp & FAQ (6 cols) */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* WhatsApp Quick Action Card */}
            <div className="bg-gradient-to-br from-[#121814] to-[#0d120f] border border-emerald-500/20 rounded-2xl p-6 sm:p-7 relative overflow-hidden">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp VIP Support</span>
                  </div>
                  <h3 className="text-xl font-bold text-white uppercase mt-2">
                    Instant Chat with Vedanth &amp; Ruthvik
                  </h3>
                  <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                    Need instant sizing assistance, real fabric pictures, or Delhivery tracking updates? Tap to launch a direct chat.
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-wider rounded-md transition-all shadow-lg active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Open WhatsApp Direct (+91 98765 43210)</span>
                </a>
              </div>
            </div>

            {/* Studio Contact Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="bg-[#121217] border border-white/5 p-4 rounded-xl space-y-1">
                <span className="text-zinc-400 text-[10px] uppercase block">Official Email</span>
                <a href="mailto:support@vikclothing.in" className="text-white hover:underline font-bold block">
                  support@vikclothing.in
                </a>
                <span className="text-zinc-400 text-[11px]">Replies within 2 hours</span>
              </div>

              <div className="bg-[#121217] border border-white/5 p-4 rounded-xl space-y-1">
                <span className="text-zinc-400 text-[10px] uppercase block">Flagship Studio</span>
                <span className="text-white font-bold block">Indiranagar 100ft Road</span>
                <span className="text-zinc-400 text-[11px]">Bengaluru, Karnataka 560038</span>
              </div>
            </div>

            {/* Quick Accordion FAQs */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                Frequently Asked Questions
              </h4>
              <div className="divide-y divide-white/5 border border-white/5 rounded-xl bg-[#121217] overflow-hidden">
                {FAQS.map((faq, idx) => (
                  <div key={idx} className="p-4">
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full flex items-center justify-between text-left text-xs font-semibold text-white uppercase tracking-tight"
                    >
                      <span>{faq.q}</span>
                      {openFaq === idx ? (
                        <ChevronUp className="w-4 h-4 text-zinc-400 shrink-0 ml-2" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-zinc-400 shrink-0 ml-2" />
                      )}
                    </button>
                    {openFaq === idx && (
                      <p className="mt-2 text-xs text-zinc-400 leading-relaxed font-normal">
                        {faq.a}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Contact Inquiry Form (6 cols) */}
          <div className="lg:col-span-6 bg-[#121217] border border-white/10 rounded-2xl p-6 sm:p-8">
            <h3 className="text-lg font-bold text-white uppercase tracking-tight mb-1">
              Send a Message to VIK Studio
            </h3>
            <p className="text-xs text-zinc-400 mb-6">
              Inquiries are dispatched directly to the founders' desk and recorded in our live admin console.
            </p>

            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="text-base font-bold text-white uppercase">Message Dispatched!</h4>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                  Thank you. Vedanth or Ruthvik will get back to you via email or phone within 2 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aryan Nair"
                    className="w-full bg-[#181820] border border-white/10 rounded px-3 py-2 text-white placeholder-zinc-500 focus:outline-none focus:border-white/30"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aryan@example.com"
                      className="w-full bg-[#181820] border border-white/10 rounded px-3 py-2 text-white placeholder-zinc-500 focus:outline-none focus:border-white/30"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 00000"
                      className="w-full bg-[#181820] border border-white/10 rounded px-3 py-2 text-white placeholder-zinc-500 focus:outline-none focus:border-white/30 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                    Inquiry Subject
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-[#181820] border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-white/30"
                  >
                    <option value="Product Sizing & Fit Enquiry">Product Sizing &amp; Fit Enquiry</option>
                    <option value="Order Tracking & Delhivery Status">Order Tracking &amp; Delhivery Status</option>
                    <option value="Collab & Influencer Drops">Collab &amp; Influencer Drops</option>
                    <option value="Wholesale & Bulk College Fest Orders">Wholesale &amp; Bulk Orders</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                    Message Details *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your sizing doubt or query..."
                    className="w-full bg-[#181820] border border-white/10 rounded px-3 py-2 text-white placeholder-zinc-500 focus:outline-none focus:border-white/30 leading-relaxed font-normal"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-white hover:bg-zinc-200 text-black font-bold uppercase tracking-widest text-xs rounded transition-all flex items-center justify-center gap-2 active:scale-98 shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message Directly</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
