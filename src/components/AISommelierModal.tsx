import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Sparkles, Mountain, RefreshCw } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AISommelierModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AISommelierModal: React.FC<AISommelierModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        'Namaste! I am the Sangri-La Mountain Sommelier. Ask me anything about high-altitude tea steeping, flavor profiles (white, oolong, black), estate elevations, or custom tea pairings for your mood.',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    const newMessages: Message[] = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const response = await fetch('/api/sommelier', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          history: newMessages.slice(1, -1),
        }),
      });

      const data = await response.json();
      if (data.reply) {
        setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content:
              'The mountain mist is thick right now. Silver Mist (2,400m) white tea and Amber Oolong (2,100m) are our finest single-origin recommendations.',
          },
        ]);
      }
    } catch (error) {
      console.error('Sommelier chat error:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'I am momentarily meditating at 2,400m altitude. Please try asking again in a moment.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const samplePrompts = [
    'Which tea is best for evening meditation?',
    'What makes 2,400m altitude white tea special?',
    'How do I steep Amber Oolong in a gaiwan?',
    'Recommend a tea with roasted walnut & honey notes.',
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2d2d24]/70 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#fdfcf8] rounded-3xl border border-[#5a5a40]/20 max-w-xl w-full h-[600px] shadow-2xl relative flex flex-col overflow-hidden"
        >
          <div className="p-5 border-b border-[#5a5a40]/15 bg-[#f5f3e9] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#5a5a40] text-[#c5a059] flex items-center justify-center shadow-xs">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="font-serif text-2xl text-[#2d2d24] font-medium leading-none">
                  Mountain Sommelier AI
                </h3>
                <span className="text-[10px] uppercase tracking-widest text-[#c5a059] font-bold">
                  High-Altitude Leaf Specialist
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-[#5a5a40] hover:text-[#2d2d24] hover:bg-[#2d2d24]/5 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#fdfcf8]">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-full bg-[#5a5a40] text-[#c5a059] flex items-center justify-center shrink-0 mt-1">
                    <Mountain className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[80%] rounded-2xl p-4 text-xs leading-relaxed font-sans ${
                    msg.role === 'user'
                      ? 'bg-[#5a5a40] text-[#fdfcf8] rounded-br-none'
                      : 'bg-[#f5f3e9] text-[#2d2d24] border border-[#5a5a40]/15 rounded-bl-none shadow-xs'
                  }`}
                >
                  {msg.content}
                </div>

                {msg.role === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-[#c5a059] text-[#2d2d24] flex items-center justify-center shrink-0 mt-1 font-semibold text-xs">
                    You
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="w-7 h-7 rounded-full bg-[#5a5a40] text-[#c5a059] flex items-center justify-center shrink-0">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                </div>
                <div className="bg-[#f5f3e9] p-3 rounded-2xl text-xs text-[#5a5a40] italic">
                  Consulting the altitude archives...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length < 3 && (
            <div className="px-5 py-2 bg-[#f5f3e9]/60 border-t border-[#5a5a40]/10 flex flex-wrap gap-1.5">
              {samplePrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => setInput(prompt)}
                  className="text-[10px] bg-[#fdfcf8] border border-[#5a5a40]/20 rounded-full px-2.5 py-1 text-[#5a5a40] hover:border-[#c5a059] transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSend}
            className="p-4 bg-[#f5f3e9] border-t border-[#5a5a40]/15 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask about teas, steeping temps, origins..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-[#fdfcf8] border border-[#5a5a40]/20 rounded-full px-4 py-2.5 text-xs text-[#2d2d24] focus:outline-none focus:border-[#c5a059]"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-2.5 rounded-full bg-[#5a5a40] text-[#fdfcf8] hover:bg-[#3a3a28] disabled:opacity-50 transition-colors shadow-xs"
            >
              <Send className="w-4 h-4 text-[#c5a059]" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
