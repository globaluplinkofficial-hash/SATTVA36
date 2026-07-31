import React, { useState } from 'react';
import { Mail, Phone, MapPin, ArrowRight, Check } from 'lucide-react';

interface FooterProps {
  onOpenHostingGuide?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenHostingGuide }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <footer className="bg-[#2d2d24] text-[#fdfcf8] pt-20 pb-12 border-t border-[#c5a059]/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#fdfcf8]/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#c5a059]" />
              <span className="font-serif text-3xl font-medium tracking-tight text-[#fdfcf8]">
                SATTVA
              </span>
            </div>

            <p className="text-xs text-[#fdfcf8]/70 leading-relaxed max-w-sm">
              Single-origin teas cultivated at the extreme altitudes of the Nepali Himalaya. An atmospheric ascent through mist, leaf, and ritual.
            </p>

            <div className="pt-2 text-xs text-[#c5a059] font-medium space-y-1">
              <p>Kathmandu · Ilam · Taplejung · Dhankuta</p>
              <p className="text-[10px] text-[#fdfcf8]/50 uppercase tracking-widest">Single Estate · Dawn Harvest</p>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[10px] uppercase tracking-[0.25em] text-[#c5a059] font-bold">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-[#fdfcf8]/70">
              <li><a href="#ascent" className="hover:text-[#c5a059] transition-colors">The Ascent</a></li>
              <li><a href="#harvest" className="hover:text-[#c5a059] transition-colors">The Harvest Collection</a></li>
              <li><a href="#ritual" className="hover:text-[#c5a059] transition-colors">The Three Rituals</a></li>
              <li><a href="#provenance" className="hover:text-[#c5a059] transition-colors">Terroir & Estates</a></li>
              <li><a href="#about" className="hover:text-[#c5a059] transition-colors">About the Founder</a></li>
              <li><a href="#basecamp" className="hover:text-[#c5a059] transition-colors">Basecamp Live Stream</a></li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] text-[#c5a059] font-bold">
              Seasonal Harvest Dispatch
            </h4>
            <p className="text-xs text-[#fdfcf8]/70">
              Receive limited spring first-flush release alerts, estate climate notes, and direct reserve lot offerings.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email..."
                  required
                  className="flex-1 px-4 py-2.5 text-xs bg-[#fdfcf8]/10 border border-[#fdfcf8]/20 rounded-full text-[#fdfcf8] focus:outline-none focus:border-[#c5a059]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#c5a059] text-white rounded-full text-xs font-semibold hover:bg-[#b08b45] transition-all shrink-0"
                >
                  {subscribed ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
              {subscribed && (
                <p className="text-[10px] text-emerald-400">
                  ✓ You are subscribed to the Himalayan Harvest Dispatch.
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#fdfcf8]/50 gap-4">
          <p>© 2026 SATTVA. Hand-crafted in Nepal by Shabdik Zoce.</p>
          <div className="flex items-center gap-6">
            {onOpenHostingGuide && (
              <button
                onClick={onOpenHostingGuide}
                className="text-[#c5a059] font-bold hover:underline flex items-center gap-1"
              >
                <span>🌐 100% Free Hosting Guide</span>
              </button>
            )}
            <a href="#ascent" className="hover:text-[#c5a059]">Privacy Policy</a>
            <a href="#ascent" className="hover:text-[#c5a059]">Shipping & Descent</a>
            <a href="#ascent" className="hover:text-[#c5a059]">Direct Wholesale</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
