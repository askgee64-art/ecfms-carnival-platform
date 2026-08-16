"use client";
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Bot, User, RefreshCw, MessageSquare, Compass, BookOpen, Utensils, ShieldCheck } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'nneka';
  text: string;
  timestamp: string;
}

interface NnekaAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NnekaAssistantModal: React.FC<NnekaAssistantModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'nneka',
      text: 'Nnoo! I am Nneka, your AI Cultural Concierge for the Ndi Igbo Worldwide Cultural Carnival 2026. Ask me anything about our 3-day Coal City schedule, sacred masquerades, Igbo proverbs (Ilu Igbo), traditional cuisine, or travel guidance!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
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

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || loading) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query }),
      });

      const data = await res.json();
      const nnekaMsg: Message = {
        id: `nneka-${Date.now()}`,
        sender: 'nneka',
        text: data.data.text || 'Nnoo! Thank you for inquiring about Igbo heritage.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, nnekaMsg]);
    } catch (err) {
      const fallbackMsg: Message = {
        id: `err-${Date.now()}`,
        sender: 'nneka',
        text: 'Nnoo! Welcome. The Ndi Igbo Worldwide Cultural Carnival takes place December 28–30, 2026 in Enugu, Nigeria. Feel free to explore our 3-day schedule or register your delegate pass!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    { label: <><i className="fa-solid fa-calendar-days mr-2"></i> 3-Day Carnival Schedule</>, query: 'What is the day-by-day event schedule for the carnival in Enugu?' },
    { label: <><i className="fa-solid fa-masks-theater mr-2"></i> Tell Me About Ijele</>, query: 'Explain the history and symbolism of the Ijele Masquerade.' },
    { label: <><i className="fa-solid fa-bowl-food mr-2"></i> What Foods Will Be Served?</>, query: 'What traditional Igbo dishes like Abacha and Nkwobi will be featured?' },
    { label: <><i className="fa-solid fa-lightbulb mr-2"></i> Teach Me An Igbo Proverb</>, query: 'Share a classic Igbo proverb (Ilu Igbo) with its meaning and English translation.' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
      <div className="relative w-full max-w-2xl h-[85vh] flex flex-col rounded-3xl border border-[#E8B923]/50 bg-stone-950 text-white shadow-2xl overflow-hidden">
        
        {/* HEADER */}
        <div className="flex items-center justify-between border-b border-amber-500/20 bg-gradient-to-r from-amber-950/80 via-stone-900 to-black p-4 sm:p-5">
          <div className="flex items-center space-x-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#E8B923] to-amber-500 text-black shadow-lg">
              <Sparkles className="h-6 w-6" />
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-stone-950" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-serif font-extrabold text-base sm:text-lg text-amber-100">Nneka AI</h3>
                <span className="rounded-full bg-[#E8B923]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E8B923] border border-[#E8B923]/40">
                  Igbo Cultural Guide
                </span>
              </div>
              <p className="text-xs text-stone-400">Powered by Gemini AI • Full-Stack Concierge</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-full bg-stone-900 p-2 text-stone-400 hover:bg-stone-800 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* MESSAGES SCROLL AREA */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 custom-scrollbar bg-gradient-to-b from-stone-950 via-stone-900/40 to-black">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
              >
                {!isUser ? (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8B923]/20 border border-[#E8B923]/40 text-[#E8B923]">
                    <Bot className="h-4 w-4" />
                  </div>
                ) : (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-600 text-black font-bold text-xs">
                    <User className="h-4 w-4" />
                  </div>
                )}

                <div
                  className={`max-w-[82%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-tr-none shadow-md'
                      : 'bg-stone-900/90 border border-amber-500/20 text-stone-200 rounded-tl-none shadow-lg'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                  <span className="mt-1.5 block text-[10px] opacity-60 text-right">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center space-x-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8B923]/20 border border-[#E8B923]/40 text-[#E8B923]">
                <RefreshCw className="h-4 w-4 animate-spin" />
              </div>
              <div className="rounded-2xl bg-stone-900/90 border border-amber-500/20 p-3 text-xs text-amber-300 italic">
                Nneka is consulting ancestral wisdom and festival archives...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* QUICK SUGGESTION CHIPS */}
        <div className="px-4 py-2 border-t border-white/5 bg-stone-950 flex items-center space-x-2 overflow-x-auto no-scrollbar">
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(qp.query)}
              disabled={loading}
              className="shrink-0 rounded-full border border-amber-500/30 bg-amber-950/40 px-3 py-1 text-[11px] font-medium text-amber-200 hover:bg-[#E8B923] hover:text-black hover:border-[#E8B923] transition-all disabled:opacity-50"
            >
              {qp.label}
            </button>
          ))}
        </div>

        {/* INPUT FORM */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-4 border-t border-amber-500/20 bg-stone-950 flex items-center space-x-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Nneka about schedule, proverbs, masquerades..."
            disabled={loading}
            className="flex-1 rounded-2xl border border-white/10 bg-stone-900 px-4 py-3 text-xs sm:text-sm text-white placeholder-stone-500 focus:border-[#E8B923] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-r from-[#E8B923] to-amber-500 text-black shadow-lg hover:scale-105 active:scale-95 transition-transform disabled:opacity-40"
          >
            <Send className="h-5 w-5" />
          </button>
        </form>

      </div>
    </div>
  );
};
