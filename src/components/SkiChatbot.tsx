import React, { useEffect, useRef, useState } from 'react';
import { Bot, MessageSquare, Send, Sparkles, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  linkTo?: string;
  linkLabel?: string;
}

const QUICK_REPLIES = [
  'Beginner Ski Packages',
  'Best Time to Ski',
  'Equipment Included?',
  'How to Reach Gulmarg',
  'Book / Contact',
];

export const SkiChatbot: React.FC = () => {
  const { settings, buildWhatsAppUrl } = useStore();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Hello! Welcome to Gulmarg Ski Himalaya. Ask me about Beginner Ski Packages (3, 5, or 7 days), snowboarding, equipment, or booking your trip.',
    },
  ]);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const generateReply = (query: string): Omit<ChatMessage, 'id' | 'sender'> => {
    const q = query.toLowerCase();

    if (q.includes('beginner') || q.includes('3 day') || q.includes('5 day') || q.includes('7 day') || q.includes('package')) {
      return {
        text: 'We offer 3-Day, 5-Day, and 7-Day Beginner Ski Packages, plus Intermediate, Advanced Apharwat Powder, and Snowboarding packages. All include a dedicated instructor, skis/board, boots, poles, helmet, and heated alpine stays.',
        linkTo: '/packages/beginner-ski-packages',
        linkLabel: 'Compare Beginner Packages',
      };
    }

    if (q.includes('snowboard')) {
      return {
        text: 'Our 3-Day Gulmarg Snowboarding Package covers stance, heel/toe edge control, and linked turns with full snowboard gear included.',
        linkTo: '/packages/snowboarding-packages',
        linkLabel: 'View Snowboarding Package',
      };
    }

    if (q.includes('time') || q.includes('season') || q.includes('when') || q.includes('weather')) {
      return {
        text: 'The Gulmarg winter ski season runs from late December through early April, with peak powder snow between January and March.',
      };
    }

    if (q.includes('equip') || q.includes('gear') || q.includes('rent') || q.includes('helmet') || q.includes('boot')) {
      return {
        text: 'Yes! Fitted skis or snowboards, boots, poles, and safety helmets are included in our packages, and we also offer standalone equipment rentals.',
        linkTo: '/ski-equipment-rental',
        linkLabel: 'View Equipment Rental',
      };
    }

    if (q.includes('reach') || q.includes('airport') || q.includes('srinagar') || q.includes('location') || q.includes('where')) {
      return {
        text: 'Gulmarg is about 55 km (~2 hours by road) from Srinagar International Airport (SXR). We can arrange private 4x4 winter transfers on request.',
        linkTo: '/about-gulmarg',
        linkLabel: 'About Gulmarg',
      };
    }

    if (q.includes('book') || q.includes('contact') || q.includes('price') || q.includes('cost') || q.includes('whatsapp') || q.includes('call')) {
      return {
        text: `You can submit your dates on our Booking page or reach us directly at ${settings.phone} (${settings.email}).`,
        linkTo: '/booking',
        linkLabel: 'Go to Booking Form',
      };
    }

    return {
      text: 'I can help with Beginner, Intermediate, Advanced, or Snowboarding packages, Gulmarg travel info, and bookings. Would you like to send a quick enquiry?',
      linkTo: '/booking',
      linkLabel: 'Send Booking Enquiry',
    };
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    const reply = generateReply(trimmed);
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <>
      {/* Floating Chat Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open Gulmarg Ski Concierge Chat"
        className="fixed bottom-24 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full bg-[#0B2545] text-white font-semibold text-sm shadow-xl border border-white/20 hover:bg-[#06162B] hover:scale-105 transition-all cursor-pointer"
      >
        {open ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5 text-[#A8DADC]" />}
        <span className="hidden sm:inline">{open ? 'Close Chat' : 'Ski Concierge'}</span>
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-40 right-6 z-50 w-[calc(100vw-3rem)] sm:w-96 max-h-[70vh] flex flex-col rounded-3xl overflow-hidden bg-[#0A192F]/95 backdrop-blur-xl border border-white/20 shadow-2xl text-white">
          {/* Header */}
          <div className="px-5 py-4 bg-[#0B2545] border-b border-white/15 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#A8DADC]/20 text-[#A8DADC] flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display font-bold text-sm leading-tight">
                  Gulmarg Ski Concierge
                </p>
                <p className="text-[11px] text-[#A8DADC] flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Online • Instant Help
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 cursor-pointer"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#A8DADC] text-[#0A192F] font-medium rounded-br-sm'
                      : 'bg-white/10 text-slate-100 border border-white/10 rounded-bl-sm'
                  }`}
                >
                  <p>{m.text}</p>
                  {m.linkTo && m.linkLabel && (
                    <Link
                      to={m.linkTo}
                      onClick={() => setOpen(false)}
                      className="inline-block mt-2 text-xs font-bold text-[#A8DADC] underline hover:text-white"
                    >
                      {m.linkLabel} →
                    </Link>
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-4 pb-2 flex flex-wrap gap-1.5">
            {QUICK_REPLIES.map((qr) => (
              <button
                key={qr}
                type="button"
                onClick={() => sendMessage(qr)}
                className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-[#A8DADC] hover:text-[#0A192F] text-[11px] font-medium text-slate-200 border border-white/15 transition-colors cursor-pointer"
              >
                {qr}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 border-t border-white/15 flex items-center gap-2 bg-[#06162B]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about packages, dates, gear..."
              className="flex-1 px-3.5 py-2 rounded-full bg-white/10 border border-white/15 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#A8DADC]"
            />
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 rounded-full bg-[#25D366] text-white text-[11px] font-semibold hover:bg-[#1ebe5d]"
              title="Chat on WhatsApp"
            >
              WA
            </a>
            <button
              type="submit"
              className="p-2 rounded-full bg-[#A8DADC] text-[#0A192F] hover:bg-white transition-colors cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
