import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, UserProfile, ActiveTab } from '../types';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Bot,
  User,
  AlertTriangle,
  ArrowRight,
  RefreshCw,
  Compass,
  Lightbulb,
} from 'lucide-react';

interface AIAssistantBubbleProps {
  user: UserProfile;
  currentCost: number;
  activeTab: ActiveTab;
  onNavigate: (tab: ActiveTab) => void;
}

export const AIAssistantBubble: React.FC<AIAssistantBubbleProps> = ({
  user,
  currentCost,
  activeTab,
  onNavigate,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'assistant',
      text: `Namaste ${user.name}! I am **BuildBot**, your AI Indian Construction & Vastu advisor. I can help with floor plan sizing, Vastu dosha remedies, material comparisons (UltraTech vs ACC, Tata Steel vs JSW), and budget optimization. How can I assist your build today?`,
      timestamp: 'Just now',
      suggestions: [
        'How can I improve my Vastu score?',
        'Suggest cheaper alternative materials',
        'Compare Italian Marble vs Vitrified Tiles',
        'Check BBMP setback rules for 30x50 plot',
      ],
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Check if cost exceeded budget limit
  const isOverBudget = currentCost > user.budgetLimit;

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputText;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 9000);

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: textToSend,
          projectContext: {
            userName: user.name,
            city: user.city,
            currentCost,
            budgetLimit: user.budgetLimit,
            activeTab,
            isOverBudget,
          },
        }),
      });

      clearTimeout(timeoutId);

      let replyText = '';
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        replyText = data.reply;
      }

      if (!replyText) {
        replyText = `For your home in ${user.city}:
- **Vastu Compliance**: North-East (Ishan) for Pooja / Water, South-East (Agneya) for Kitchen, South-West for Master Bedroom.
- **Budget Tracking**: Currently at ₹${(currentCost / 100000).toFixed(2)}L against your target ₹${(user.budgetLimit / 100000).toFixed(0)}L.
- **Material Efficiency**: Tata Tiscon 550D TMT rebars & UltraTech PPC cement are optimal for long-term durability.`;
      }

      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        budgetAlert: isOverBudget,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.warn('AIAssistant fetch caught error, using local fallback:', err);
      // Fallback message
      const fallbackMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: 'assistant',
        text: `For your home in ${user.city}, here is the recommended architectural best practice:
- **Vastu Alignment**: Keep the North-East light and open; place heavy structural loads in the South-West.
- **Budgeting**: You are currently tracking at ₹${(currentCost / 100000).toFixed(2)}L against your target ₹${(user.budgetLimit / 100000).toFixed(0)}L limit.
- **Finishes**: Opt for high-grade 800×1600mm Vitrified tiles to save ~₹90,000 compared to Italian marble while maintaining a mirror-finish luxury look.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-5 z-40">
      {/* Expanded Chat Window */}
      {isOpen ? (
        <div className="w-[340px] sm:w-[380px] h-[520px] bg-[#FFF9EF] border border-[#D5C3B9] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="p-4 bg-[#502C12] text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#FFE088] text-[#502C12] flex items-center justify-center font-bold">
                <Bot size={20} />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-bold text-sm">BuildBot AI Assistant</h3>
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
                <p className="text-[11px] text-[#F4BA96]">Indian Architecture & Vastu Expert</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Budget Exceed Guardrail Warning */}
          {isOverBudget && (
            <div className="px-3.5 py-2 bg-[#FFDAD6] border-b border-[#BA1A1A]/30 flex items-center gap-2 text-xs text-[#93000a]">
              <AlertTriangle size={16} className="shrink-0 text-[#BA1A1A]" />
              <div className="flex-1 text-[11px] leading-tight">
                <strong>Budget Guardrail Alert:</strong> Estimated cost (₹{(currentCost / 100000).toFixed(1)}L) exceeds limit (₹{(user.budgetLimit / 100000).toFixed(0)}L).
              </div>
            </div>
          )}

          {/* Message List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'assistant' && (
                  <div className="w-7 h-7 rounded-full bg-[#EDE0D0] text-[#502C12] flex items-center justify-center shrink-0 mt-1">
                    <Sparkles size={14} className="text-[#C5A059]" />
                  </div>
                )}

                <div
                  className={`max-w-[82%] p-3 rounded-2xl text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#502C12] text-white rounded-tr-xs'
                      : 'bg-white border border-[#E7E2D9] text-[#1D1B16] rounded-tl-xs shadow-xs'
                  }`}
                >
                  <div className="whitespace-pre-line">{m.text}</div>
                  <div
                    className={`text-[9px] mt-1 text-right ${
                      m.sender === 'user' ? 'text-white/60' : 'text-[#83746C]'
                    }`}
                  >
                    {m.timestamp}
                  </div>

                  {/* Suggestion Chips */}
                  {m.suggestions && (
                    <div className="mt-2.5 pt-2 border-t border-[#F5EFE6] flex flex-wrap gap-1.5">
                      {m.suggestions.map((s, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSendMessage(s)}
                          className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#F5EFE6] text-[#502C12] hover:bg-[#EDE0D0] transition-colors border border-[#D5C3B9]/50"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {m.sender === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-[#502C12] text-white flex items-center justify-center shrink-0 mt-1">
                    <User size={14} />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2 items-center text-xs text-[#83746C] p-2 bg-white/70 rounded-xl w-fit">
                <RefreshCw size={14} className="animate-spin text-[#6B4226]" />
                <span>BuildBot analyzing Vastu & cost data...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-[#F5EFE6] border-t border-[#E7E2D9] flex items-center gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about Vastu, pricing, materials..."
              className="flex-1 px-3.5 py-2 bg-white border border-[#D5C3B9] rounded-full text-xs text-[#1D1B16] placeholder-[#83746C] focus:outline-none focus:ring-2 focus:ring-[#805533]"
            />
            <button
              type="submit"
              disabled={isLoading || !inputText.trim()}
              className="w-8 h-8 rounded-full bg-[#502C12] hover:bg-[#6B4226] disabled:opacity-50 text-white flex items-center justify-center transition-colors shrink-0"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      ) : (
        /* Collapsed Floating Bubble */
        <button
          id="btn-floating-ai-assistant"
          onClick={() => setIsOpen(true)}
          className="relative group p-3.5 rounded-full bg-[#502C12] hover:bg-[#6B4226] text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2 border-2 border-[#FFE088]"
        >
          <Bot size={24} className="text-[#FFE088]" />
          <span className="text-xs font-bold hidden sm:inline pr-1">Ask AI</span>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#C5A059] border-2 border-white animate-ping" />
        </button>
      )}
    </div>
  );
};
