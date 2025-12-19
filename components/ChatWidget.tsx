import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ChatWidgetProps {
  onProductClick?: (id: number) => void;
}

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'agent';
  timestamp: Date;
  productId?: number;
}

const ChatWidget: React.FC<ChatWidgetProps> = ({ onProductClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
        setMessages([{ id: 1, text: `${t('chat_welcome_intro')} ${t('chat_welcome_msg')}`, sender: 'agent', timestamp: new Date() }]);
        initialized.current = true;
    }
  }, [t]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    const userMsg: Message = { id: Date.now(), text: inputValue, sender: 'user', timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
        let replyKey = 'chat_reply_default';
        let productId: number | undefined = undefined;
        const lowerInput = userMsg.text.toLowerCase();

        // 1. Logistics/Shipping Detection (Local Reassurance)
        if (lowerInput.match(/(livraison|shipping|ship|exped|delivery|colissimo|logistique|運|送|物流|配送)/)) {
            replyKey = 'chat_reply_shipping';
        } 
        // 2. Returns Detection (Trust Reassurance)
        else if (lowerInput.match(/(return|retour|refund|rembourse|退貨|退款)/)) {
            replyKey = 'chat_reply_return_detailed';
        }
        // 3. Product Recommendations
        else if (lowerInput.match(/(tablet|pad|tablette|平板|繪圖)/)) {
            replyKey = 'chat_reply_recommend_tablet';
            productId = 5;
        } else if (lowerInput.match(/(headphone|casque|耳機|bruit|noise)/)) {
            replyKey = 'chat_reply_recommend_headphones';
            productId = 3;
        } else if (lowerInput.match(/(phone|smartphone|mobile|手機)/)) {
            productId = 2;
        }

        const agentMsg: Message = { id: Date.now() + 1, text: t(replyKey), sender: 'agent', timestamp: new Date(), productId };
        setMessages(prev => [...prev, agentMsg]);
        setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 font-sans">
        {isOpen && (
            <div className="bg-white w-[90vw] md:w-96 rounded-xl shadow-2xl overflow-hidden animate-scale-in origin-bottom-right mb-2 flex flex-col max-h-[60vh] md:max-h-[550px] border border-white/20 ring-1 ring-black/5">
                <div className="bg-frenchNavy p-4 flex justify-between items-center text-white relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-frenchNavy to-[#234b61]"></div>
                    <div className="flex items-center gap-4 relative z-10">
                        <div className="relative">
                            <img src="https://picsum.photos/id/64/100/100" alt="Antoine" className="w-12 h-12 rounded-full border-2 border-mutedGold object-cover shadow-md" />
                            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-frenchNavy rounded-full"></span>
                        </div>
                        <div><p className="font-serif text-lg text-white">Antoine</p><p className="text-[10px] text-mutedGold uppercase tracking-widest font-medium">Conseiller Local</p></div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="relative z-10 text-white/70 hover:text-white p-2 rounded-full transition-all"><X size={20} /></button>
                </div>
                <div className="flex-1 bg-softCream p-4 overflow-y-auto space-y-4">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                            <div className={`max-w-[85%] p-4 text-sm shadow-sm whitespace-pre-wrap leading-relaxed ${msg.sender === 'agent' ? 'bg-white text-frenchNavy rounded-2xl rounded-tl-none border border-gray-100' : 'bg-frenchNavy text-white rounded-2xl rounded-tr-none'}`}>
                                {msg.text}
                                {msg.productId && (
                                    <button onClick={() => onProductClick?.(msg.productId!)} className="mt-4 w-full flex items-center justify-center gap-2 bg-mutedGold text-white py-2.5 px-4 rounded-lg font-bold text-xs uppercase tracking-wider hover:bg-yellow-600 shadow-sm transition-colors">
                                        {t('chat_btn_view_product')} <ArrowRight size={14} />
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                    {isTyping && <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm w-16 h-10 flex items-center justify-center gap-1"><span className="w-1.5 h-1.5 bg-frenchNavy/40 rounded-full animate-bounce"></span><span className="w-1.5 h-1.5 bg-frenchNavy/40 rounded-full animate-bounce delay-75"></span></div>}
                    <div ref={messagesEndRef} />
                </div>
                <div className="p-4 bg-white border-t border-gray-100"><div className="flex items-center gap-2 bg-gray-50 px-4 py-3 rounded-full border border-gray-200"><input type="text" placeholder={t('chat_placeholder')} className="bg-transparent flex-1 text-sm outline-none text-frenchNavy" value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()} /><button onClick={handleSend} disabled={!inputValue.trim()} className={`${inputValue.trim() ? 'text-mutedGold' : 'text-gray-300'}`}><Send size={20} /></button></div></div>
            </div>
        )}
      <button onClick={() => setIsOpen(!isOpen)} className={`group relative flex items-center gap-3 bg-frenchNavy text-white rounded-full p-4 shadow-xl transition-all ${isOpen ? 'rotate-90 opacity-0' : 'opacity-100'}`}><span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap text-sm font-serif italic pl-0 group-hover:pl-2">{t('chat_trigger')}</span><MessageCircle size={28} /></button>
    </div>
  );
};

export default ChatWidget;