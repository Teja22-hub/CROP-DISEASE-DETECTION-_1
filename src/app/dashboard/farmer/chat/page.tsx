'use client';

import React, { useState } from 'react';
import { Bot, Send, Mic, Volume2, Sparkles, User, HelpCircle, CheckCircle2 } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
}

export default function ChatAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'bot',
      text: 'Namaste! I am AgriBot, your AI Crop Care Assistant. Ask me about disease diagnoses, fertilizer schedules, organic farming, government schemes (PM-KISAN, Fasal Bima Yojana), or pest management.',
      timestamp: '10:00 AM'
    }
  ]);

  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);

  const quickQuestions = [
    'How to treat Tomato Late Blight organically?',
    'What is the best fertilizer for Paddy during booting stage?',
    'How to apply for PM Fasal Bima Yojana crop insurance?',
    'Organic neem spray preparation recipe'
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');

    // AI Bot Automated Response Logic
    setTimeout(() => {
      let replyText = 'Thank you for asking! For optimal results in your region, ensure balanced NPK fertilization, maintain good drainage, and inspect lower foliage daily for water-soaked spots.';

      if (query.toLowerCase().includes('late blight') || query.toLowerCase().includes('tomato')) {
        replyText = 'For Tomato Late Blight: 1) Spray Copper Octanoate or Bordeaux mixture (1%) every 5-7 days. 2) Remove infected leaves immediately. 3) Avoid overhead sprinkler irrigation to keep foliage dry.';
      } else if (query.toLowerCase().includes('paddy') || query.toLowerCase().includes('rice') || query.toLowerCase().includes('fertilizer')) {
        replyText = 'During Paddy booting stage: Apply Azospirillum bio-fertilizers @ 2kg/acre with vermicompost. Supplement with foliar sprays of Potassium Sulfate (1%) to boost panicle weight.';
      } else if (query.toLowerCase().includes('fasal bima') || query.toLowerCase().includes('scheme')) {
        replyText = 'Under PM Fasal Bima Yojana (PMFBY), premium rates are 2% for Kharif crops and 1.5% for Rabi crops. Register at your nearest Common Service Center (CSC) or agricultural office with your land records & Aadhaar.';
      } else if (query.toLowerCase().includes('neem') || query.toLowerCase().includes('organic')) {
        replyText = 'Organic Neem Spray Recipe: Mix 50ml cold-pressed Neem Oil (10,000 ppm Azadirachtin) + 10ml liquid bio-soap in 10 Liters of water. Spray thoroughly on leaf undersides in early morning or evening.';
      }

      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 1000);
  };

  const handleVoiceInput = () => {
    setIsListening(true);
    setTimeout(() => {
      setInput('How to prepare organic neem pesticide spray?');
      setIsListening(false);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-700 flex items-center justify-center text-white shadow-lg shadow-purple-600/30">
          <Bot className="w-7 h-7" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <span>AgriBot AI Voice Assistant</span>
            <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-bold">
              AI 4.2
            </span>
          </h1>
          <p className="text-xs text-slate-400">Ask questions via text or voice in English, Hindi, or Telugu</p>
        </div>
      </div>

      {/* Quick Suggestion Chips */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Suggested Questions:</span>
        <div className="flex flex-wrap gap-2">
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-purple-500 text-xs text-slate-300 hover:text-white transition-all text-left"
            >
              💡 {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="glass-card p-6 rounded-3xl border border-slate-800 h-[500px] flex flex-col justify-between space-y-4">
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'bot' && (
                <div className="w-8 h-8 rounded-xl bg-purple-600 flex items-center justify-center text-white shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[80%] p-4 rounded-2xl text-xs leading-relaxed space-y-1 ${
                  m.sender === 'user'
                    ? 'bg-agri-600 text-white rounded-tr-none'
                    : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                }`}
              >
                <p>{m.text}</p>
                <span className="block text-[9px] text-slate-400 text-right">{m.timestamp}</span>
              </div>

              {m.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-agri-500 flex items-center justify-center text-white shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input Controls */}
        <div className="pt-3 border-t border-slate-800 flex items-center gap-2">
          <button
            onClick={handleVoiceInput}
            className={`p-3 rounded-xl border transition-all ${
              isListening
                ? 'bg-red-500 text-white animate-bounce'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
            title="Voice Input Microphone"
          >
            <Mic className="w-4 h-4" />
          </button>

          <input
            type="text"
            placeholder={isListening ? 'Listening to voice...' : 'Ask AgriBot about crop care, blights, fertilizers...'}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 py-3 px-4 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
          />

          <button
            onClick={() => handleSend()}
            disabled={!input.trim()}
            className="p-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white shadow-lg transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
