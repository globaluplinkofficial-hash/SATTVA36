import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, RefreshCw } from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  content: string;
}

interface SommelierModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SommelierModal: React.FC<SommelierModalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content: `Namaste. I am Shabdik Zoce, founder of Sangri-La Tea Collective in Nepal. 

Whether you seek a delicate floral white tea grown at 2,400 meters in Ilam (Silver Mist), a roasted honey-noted Amber Oolong from Taplejung, or guidance on traditional gongfu steeping, ask me anything about our high-altitude single-origin lots.`
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const presets = [
    "Which tea matches my taste for sweet floral notes?",
    "How does 2,400m altitude alter tea aromatics?",
    "How to steep Silver Mist white tea in a Gaiwan?",
    "Recommend a gift selection for a tea master"
  ];

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: Message = { role: 'user', content: query };
    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/sommelier', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: updatedHistory.slice(0, -1)
        })
      });

      const data = await res.json();
      const replyText = data.reply || "The mountain mist obscures the peak briefly. How else may I guide your steep?";
      
      setMessages([...updatedHistory, { role: 'model', content: replyText }]);
    } catch (err) {
      console.error('Sommelier fetch error:', err);
      setMessages([
        ...updatedHistory,
        {
          role: 'model',
          content: "The high mountain line experienced a temporary disconnect. Please try asking your question again!"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#2d2d24]/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-[#fdfcf8] border border-[#5a5a40]/30 rounded-3xl shadow-2xl h-[85vh] flex flex-col justify-between overflow-hidden">
        
        <div className="p-6 bg-[#f5f3e9] border-b border-[#5a5a40]/15 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#5a5a40] text-[#fdfcf8] rounded-full">
              <Sparkles className="w-5 h-5 text-[#c5a059]" />
            </div>
            <div>
              <h3 className="font-serif text-2xl text-[#2d2d24] font-medium">Himalayan Tea Master</h3>
              <span className="text-[10px] uppercase tracking-widest text-[#5a5a40] block font-semibold">
                AI Sommelier · Shabdik Zoce
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#5a5a40] hover:text-[#2d2d24] hover:bg-[#fdfcf8] rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'model' && (
                <div className="w-8 h-8 rounded-full bg-[#5a5a40] text-[#c5a059] flex items-center justify-center shrink-0 mt-1">
                  <Sparkles className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[82%] p-4 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-[#5a5a40] text-[#fdfcf8] rounded-tr-none'
                    : 'bg-[#f5f3e9] text-[#2d2d24] border border-[#5a5a40]/15 rounded-tl-none font-sans'
                }`}
              >
                {msg.content}
              </div>

              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-[#c5a059] text-white flex items-center justify-center shrink-0 mt-1 font-bold text-xs">
                  U
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-[#5a5a40] p-3 bg-[#f5f3e9] rounded-2xl w-fit animate-pulse">
              <RefreshCw className="w-4 h-4 animate-spin text-[#c5a059]" />
              <span>Consulting high-altitude harvest notes...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 md:p-6 bg-[#f5f3e9] border-t border-[#5a5a40]/15 space-y-3">
          {messages.length < 4 && (
            <div className="flex flex-wrap gap-1.5 pb-2">
              {presets.map((preset) => (
                <button
                  key={preset}
                  onClick={() => handleSend(preset)}
                  className="px-3 py-1 bg-[#fdfcf8] border border-[#5a5a40]/20 rounded-full text-[10px] text-[#5a5a40] hover:border-[#c5a059] hover:text-[#2d2d24] transition-all"
                >
                  {preset}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about flavor notes, steeping temp, or altitude..."
              className="flex-1 px-4 py-3 text-xs bg-[#fdfcf8] border border-[#5a5a40]/25 rounded-full focus:outline-none focus:border-[#c5a059] text-[#2d2d24]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-3 bg-[#5a5a40] text-white rounded-full hover:bg-[#3a3a28] disabled:opacity-40 transition-all shadow-xs"
            >
              <Send className="w-4 h-4 text-[#c5a059]" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
