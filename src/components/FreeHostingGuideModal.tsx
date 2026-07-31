import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Server, Rocket, Check, Copy, ExternalLink, X, ShieldCheck, Sparkles, Terminal, Code2 } from 'lucide-react';

interface FreeHostingGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FreeHostingGuideModal: React.FC<FreeHostingGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copiedTab, setCopiedTab] = useState<string | null>(null);
  const [selectedHost, setSelectedHost] = useState<'vercel' | 'netlify' | 'github' | 'cloudflare'>('vercel');

  const copyCode = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTab(label);
    setTimeout(() => setCopiedTab(null), 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a1a18]/80 backdrop-blur-md">
        
        {/* Backdrop click */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0"
          onClick={onClose}
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl liquid-glass-card rounded-3xl p-6 sm:p-8 border border-white shadow-2xl z-10 overflow-hidden max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-black/10 shrink-0">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-[#138e3a]/15 text-[#138e3a]">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-xl font-bold text-[#1a1a18]">
                    100% Free Hosting & Deployment Guide
                  </h3>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#138e3a] bg-[#138e3a]/10 px-2 py-0.5 rounded-full border border-[#138e3a]/20">
                    Free Tier
                  </span>
                </div>
                <p className="text-xs text-[#4a4a35] mt-0.5">
                  Deploy <strong className="font-medium text-[#1a1a18]">SATTVA</strong> online with custom domains & global CDN for zero cost.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-[#4a4a35] hover:text-[#1a1a18] hover:bg-black/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Hosting Provider Selector */}
          <div className="py-4 border-b border-black/5 flex items-center gap-2 overflow-x-auto scrollbar-none shrink-0">
            {[
              { id: 'vercel', name: 'Vercel', badge: 'Recommended · 1-Click', color: '#1a1a18' },
              { id: 'netlify', name: 'Netlify', badge: 'Fast Setup', color: '#00c7b7' },
              { id: 'github', name: 'GitHub Pages', badge: '100% Open Source', color: '#6e5494' },
              { id: 'cloudflare', name: 'Cloudflare Pages', badge: 'Global Edge', color: '#f38020' },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedHost(p.id as any)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all flex flex-col items-start border shrink-0 ${
                  selectedHost === p.id
                    ? 'bg-[#4a4a35] text-white border-[#4a4a35] shadow-xs'
                    : 'bg-white/80 text-[#1a1a18] border-black/10 hover:border-[#d4af37]'
                }`}
              >
                <span>{p.name}</span>
                <span className={`text-[9px] font-medium tracking-wide ${selectedHost === p.id ? 'text-[#d4af37]' : 'text-[#4a4a35]'}`}>
                  {p.badge}
                </span>
              </button>
            ))}
          </div>

          {/* Guide Instructions Body */}
          <div className="py-4 space-y-6 overflow-y-auto flex-1 pr-1">
            
            {/* VERCEL STEPS */}
            {selectedHost === 'vercel' && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-2xl bg-white/80 border border-black/5 text-xs text-[#1a1a18] space-y-2">
                  <div className="font-bold flex items-center justify-between text-[#138e3a]">
                    <span>✓ Vercel Free Hobby Tier Benefits:</span>
                    <span>$0 / month forever</span>
                  </div>
                  <p className="text-[#4a4a35]">
                    Unlimited bandwidth, automatic SSL, global edge network, and zero configuration for Vite React apps.
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#d4af37] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">1</span>
                    <div>
                      <p className="font-bold text-[#1a1a18]">Push project to GitHub repository</p>
                      <p className="text-[#4a4a35] text-[11px]">
                        Create a free GitHub repository and push your project files.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#d4af37] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">2</span>
                    <div>
                      <p className="font-bold text-[#1a1a18]">Import into Vercel</p>
                      <p className="text-[#4a4a35] text-[11px]">
                        Go to <a href="https://vercel.com/new" target="_blank" rel="noreferrer" className="text-[#0284c7] underline">vercel.com/new</a>, select your GitHub repo, and click <strong className="text-[#1a1a18]">Deploy</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#d4af37] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">3</span>
                    <div>
                      <p className="font-bold text-[#1a1a18]">Framework Auto-Detection</p>
                      <p className="text-[#4a4a35] text-[11px]">
                        Vercel automatically sets Build Command: <code className="bg-black/5 px-1 py-0.5 rounded font-mono">npm run build</code> and Output Directory: <code className="bg-black/5 px-1 py-0.5 rounded font-mono">dist</code>.
                      </p>
                    </div>
                  </div>
                </div>

                {/* vercel.json snippet */}
                <div className="p-3.5 rounded-2xl bg-[#1a1a18] text-white space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-[#d4af37] font-mono">
                    <span className="flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5" /> vercel.json (Optional SPA Routing)
                    </span>
                    <button
                      onClick={() => copyCode(`{\n  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]\n}`, 'vercel')}
                      className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-white font-sans text-[10px] font-bold flex items-center gap-1"
                    >
                      {copiedTab === 'vercel' ? <Check className="w-3 h-3 text-[#138e3a]" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedTab === 'vercel' ? 'Copied!' : 'Copy Config'}</span>
                    </button>
                  </div>
                  <pre className="text-[11px] font-mono text-white/80 overflow-x-auto p-2 bg-black/40 rounded-xl">
{`{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}`}
                  </pre>
                </div>
              </div>
            )}

            {/* NETLIFY STEPS */}
            {selectedHost === 'netlify' && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-2xl bg-white/80 border border-black/5 text-xs text-[#1a1a18] space-y-2">
                  <div className="font-bold flex items-center justify-between text-[#00c7b7]">
                    <span>✓ Netlify Free Tier Benefits:</span>
                    <span>$0 / month forever</span>
                  </div>
                  <p className="text-[#4a4a35]">
                    100 GB/month bandwidth, instant deploys, continuous integration, and free custom SSL domain binding.
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#d4af37] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">1</span>
                    <div>
                      <p className="font-bold text-[#1a1a18]">Connect GitHub or Drag & Drop dist folder</p>
                      <p className="text-[#4a4a35] text-[11px]">
                        Run <code className="bg-black/5 px-1 py-0.5 rounded font-mono">npm run build</code> and drag the generated <code className="bg-black/5 px-1 py-0.5 rounded font-mono">dist</code> folder into <a href="https://app.netlify.com/drop" target="_blank" rel="noreferrer" className="text-[#0284c7] underline">netlify.com/drop</a> for instant zero-account deployment.
                      </p>
                    </div>
                  </div>
                </div>

                {/* netlify.toml snippet */}
                <div className="p-3.5 rounded-2xl bg-[#1a1a18] text-white space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-[#d4af37] font-mono">
                    <span className="flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5" /> netlify.toml
                    </span>
                    <button
                      onClick={() => copyCode(`[build]\n  command = "npm run build"\n  publish = "dist"\n\n[[redirects]]\n  from = "/*"\n  to = "/index.html"\n  status = 200`, 'netlify')}
                      className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-white font-sans text-[10px] font-bold flex items-center gap-1"
                    >
                      {copiedTab === 'netlify' ? <Check className="w-3 h-3 text-[#138e3a]" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedTab === 'netlify' ? 'Copied!' : 'Copy Config'}</span>
                    </button>
                  </div>
                  <pre className="text-[11px] font-mono text-white/80 overflow-x-auto p-2 bg-black/40 rounded-xl">
{`[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200`}
                  </pre>
                </div>
              </div>
            )}

            {/* GITHUB PAGES STEPS */}
            {selectedHost === 'github' && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-2xl bg-white/80 border border-black/5 text-xs text-[#1a1a18] space-y-2">
                  <div className="font-bold flex items-center justify-between text-[#6e5494]">
                    <span>✓ GitHub Pages Benefits:</span>
                    <span>100% Free Hosting</span>
                  </div>
                  <p className="text-[#4a4a35]">
                    Hosted directly from your GitHub repository under your custom username.github.io domain.
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#d4af37] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">1</span>
                    <div>
                      <p className="font-bold text-[#1a1a18]">Install gh-pages deployment package</p>
                      <p className="text-[#4a4a35] text-[11px]">
                        Run <code className="bg-black/5 px-1 py-0.5 rounded font-mono">npm install gh-pages --save-dev</code>
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#d4af37] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">2</span>
                    <div>
                      <p className="font-bold text-[#1a1a18]">Add deploy script in package.json</p>
                      <p className="text-[#4a4a35] text-[11px]">
                        Add <code className="bg-black/5 px-1 py-0.5 rounded font-mono">"deploy": "gh-pages -d dist"</code> under your scripts object.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CLOUDFLARE PAGES STEPS */}
            {selectedHost === 'cloudflare' && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-2xl bg-white/80 border border-black/5 text-xs text-[#1a1a18] space-y-2">
                  <div className="font-bold flex items-center justify-between text-[#f38020]">
                    <span>✓ Cloudflare Pages Benefits:</span>
                    <span>Unlimited Requests & Bandwidth</span>
                  </div>
                  <p className="text-[#4a4a35]">
                    Blazing-fast global edge distribution with built-in DDoS protection.
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#d4af37] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">1</span>
                    <div>
                      <p className="font-bold text-[#1a1a18]">Connect Cloudflare Pages to GitHub</p>
                      <p className="text-[#4a4a35] text-[11px]">
                        Log into <a href="https://dash.cloudflare.com/" target="_blank" rel="noreferrer" className="text-[#0284c7] underline">dash.cloudflare.com</a>, go to Pages, and connect your repo with build command <code className="bg-black/5 px-1 py-0.5 rounded font-mono">npm run build</code> and build directory <code className="bg-black/5 px-1 py-0.5 rounded font-mono">dist</code>.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Modal Footer Actions */}
          <div className="pt-4 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
            <div className="text-[11px] text-[#4a4a35] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#138e3a]" />
              <span>Includes free SSL, custom domain support & continuous deployment.</span>
            </div>

            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-[#4a4a35] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#2c2c20] transition-all shadow-md"
            >
              Close Guide
            </button>
          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
};
