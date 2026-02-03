import React, { useState, useEffect, useRef } from 'react';

const ChatInterface = ({ lang, onClose, receiverName }) => {
    const isEn = lang === 'en';
    const [messages, setMessages] = useState([
        { id: 1, sender: 'them', text: isEn ? `Hi! I'm ${receiverName}. I'll be your Tasker.` : `嗨！我是 ${receiverName}。我將負責您的服務。`, time: '10:30 AM' }
    ]);
    const [input, setInput] = useState('');
    const [showAlert, setShowAlert] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const forbiddenWords = ['cash', 'money', 'etransfer', 'e-transfer', 'phone', 'call me', 'private', '私下', '現金', '轉帳', '電話', '加我'];

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        // Artificial Intelligence Sentinel (Simulation)
        const lowerInput = input.toLowerCase();
        const foundForbidden = forbiddenWords.some(word => lowerInput.includes(word));

        if (foundForbidden) {
            setShowAlert(true);
            return;
        }

        const newMessage = { id: Date.now(), sender: 'me', text: input, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
        setMessages([...messages, newMessage]);
        setInput('');

        // Simulate reply
        setTimeout(() => {
            const replies = isEn
                ? ["Great! See you then.", "I'll bring my equipment.", "Understood."]
                : ["好的！到時候見。", "我會帶我的工具。", "了解。"];
            const randomReply = replies[Math.floor(Math.random() * replies.length)];
            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'them', text: randomReply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
        }, 1500);
    };

    const t = {
        title: isEn ? `Chat with ${receiverName}` : `與 ${receiverName} 對話`,
        placeholder: isEn ? "Type a message..." : "輸入訊息...",
        send: isEn ? "Send" : "發送",
        alert_title: isEn ? "Wait! Safety Alert 🛡️" : "等等！安全警示 🛡️",
        alert_desc: isEn ? "For your safety and insurance coverage, please keep all payments and communications within VanTasker. Off-platform transactions are NOT covered by our $2M Liability Insurance." : "為了您的安全與保險權益，請保持所有付款與溝通在平台內進行。私下交易將無法享有我們的 200 萬責任險保障。",
        alert_ok: isEn ? "I Understand" : "我了解",
        insurance_badge: isEn ? "Chat Monitored for Insurance Safety" : "對話受保險安全監控中"
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[600px]">
                {/* Header */}
                <div className="bg-van-navy text-white p-4 flex justify-between items-center shadow-md">
                    <div>
                        <h3 className="font-bold text-lg">{t.title}</h3>
                        <p className="text-xs text-green-300 flex items-center gap-1">
                            <span>🛡️</span> {t.insurance_badge}
                        </p>
                    </div>
                    <button onClick={onClose} className="text-white hover:text-gray-300 text-2xl font-bold">&times;</button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
                    {messages.map(msg => (
                        <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] rounded-xl p-3 ${msg.sender === 'me' ? 'bg-van-orange text-white rounded-br-none' : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-sm'}`}>
                                <p className="text-sm">{msg.text}</p>
                                <p className={`text-[10px] text-right mt-1 ${msg.sender === 'me' ? 'text-orange-100' : 'text-gray-400'}`}>{msg.time}</p>
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleSend} className="p-4 bg-white border-t border-gray-200 flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={t.placeholder}
                        className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-van-navy focus:border-transparent"
                    />
                    <button type="submit" className="bg-van-navy text-white px-6 py-2 rounded-full font-bold hover:bg-blue-900 transition flex items-center">
                        <span>➤</span>
                    </button>
                </form>

                {/* Alert Modal */}
                {showAlert && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-6 animate-fade-in">
                        <div className="bg-white rounded-xl p-6 text-center shadow-2xl max-w-sm border-t-4 border-red-500">
                            <div className="text-5xl mb-4">⚠️</div>
                            <h4 className="text-xl font-bold text-red-600 mb-2">{t.alert_title}</h4>
                            <p className="text-gray-600 mb-6 text-sm">{t.alert_desc}</p>
                            <button
                                onClick={() => { setShowAlert(false); setInput(''); }}
                                className="w-full bg-van-navy text-white font-bold py-3 rounded-lg hover:bg-blue-900 transition"
                            >
                                {t.alert_ok}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ChatInterface;
