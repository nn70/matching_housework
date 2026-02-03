import React, { useState } from 'react';
import ChatInterface from './ChatInterface';

const TaskerDashboard = ({ lang }) => {
    const isEn = lang === 'en';
    const [showChat, setShowChat] = useState(false);
    const [chatReceiver, setChatReceiver] = useState('');

    const t = {
        title: isEn ? "Tasker Portal" : "幫手工作台",
        welcome: isEn ? "Hi, Alex!" : "嗨，Alex！",
        active_tasks: isEn ? "My Active Tasks" : "我的當前任務",
        insurance_badge: isEn ? "Liability Insurance: ACTIVE" : "責任險保障：已啟用",
        insurance_desc: isEn ? "You are covered up to $2M for damages while working via VanTasker." : "透過平台接案享有 200 萬加幣的損害賠償保障。",
        rating_title: isEn ? "Your Credit Asset" : "您的信用資產",
        rating_desc: isEn ? "5-star ratings build trust and unlock higher paying jobs." : "五星評價能建立信任並解鎖高薪訂單。",
        commission_title: isEn ? "Commission Reward Tier" : "抽成獎勵等級",
        commission_desc: isEn ? "Complete 5 more jobs to drop commission to 15%!" : "再完成 5 筆訂單，抽成降至 15%！",
        current_tier: isEn ? "Current: 20%" : "目前：20%",
        next_tier: isEn ? "Next: 15%" : "下一級：15%",
        job_1: isEn ? "Driveway Shoveling" : "車道剷雪",
        job_2: isEn ? "Lawn Mowing" : "草坪修剪",
        loc: isEn ? "Location" : "地點",
        pay: isEn ? "Est. Pay" : "預估收入",
        masked_addr: isEn ? "Locked (Authorize to view)" : "已鎖定 (需授權查看)",
        chat: isEn ? "Chat in App" : "App 內交談",
        update: isEn ? "Update Status" : "更新狀態"
    };

    const handleChat = (name) => {
        setChatReceiver(name);
        setShowChat(true);
    };

    return (
        <div className="bg-gray-100 min-h-screen p-6 md:p-12">
            <div className="max-w-6xl mx-auto">
                <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-van-navy mb-2">{t.title}</h2>
                        <p className="text-gray-600">{t.welcome}</p>
                    </div>
                    {/* Retention: Insurance Badge */}
                    <div className="mt-4 md:mt-0 bg-green-100 border border-green-200 text-green-800 px-4 py-2 rounded-full flex items-center shadow-sm">
                        <span className="text-xl mr-2">🛡️</span>
                        <span className="font-bold text-sm">{t.insurance_badge}</span>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Tasks */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-xl shadow-md overflow-hidden">
                            <div className="bg-gray-50 p-4 border-b">
                                <h3 className="font-bold text-gray-700">{t.active_tasks}</h3>
                            </div>
                            <div className="divide-y divide-gray-100">
                                {/* Task 1 */}
                                <div className="p-6 hover:bg-blue-50 transition border-l-4 border-van-orange">
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-lg text-van-navy">{t.job_1}</h4>
                                        <span className="bg-van-orange text-white text-xs px-2 py-1 rounded font-bold">URGENT</span>
                                    </div>
                                    <p className="text-gray-600 text-sm mb-4">📍 {t.loc}: 123 Main St, *** {t.masked_addr}</p>
                                    <div className="flex justify-between items-center">
                                        <span className="text-2xl font-bold text-gray-800">$45.00</span>
                                        <div className="space-x-2">
                                            <button onClick={() => handleChat("John Doe")} className="bg-van-orange text-white px-4 py-2 rounded hover:bg-green-700 transition text-sm flex items-center inline-flex">
                                                <span className="mr-1">💬</span> {t.chat}
                                            </button>
                                            <button className="bg-van-navy text-white px-4 py-2 rounded hover:bg-blue-800 transition text-sm">{t.update}</button>
                                        </div>
                                    </div>
                                </div>
                                {/* Task 2 */}
                                <div className="p-6 hover:bg-blue-50 transition border-l-4 border-green-500">
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-lg text-van-navy">{t.job_2}</h4>
                                        <span className="bg-green-500 text-white text-xs px-2 py-1 rounded font-bold">Scheduled</span>
                                    </div>
                                    <p className="text-gray-600 text-sm mb-4">📍 {t.loc}: 456 Oak St, *** {t.masked_addr}</p>
                                    <div className="flex justify-between items-center">
                                        <span className="text-2xl font-bold text-gray-800">$60.00</span>
                                        <div className="space-x-2">
                                            <button onClick={() => handleChat("Sarah Lee")} className="bg-van-orange text-white px-4 py-2 rounded hover:bg-green-700 transition text-sm flex items-center inline-flex">
                                                <span className="mr-1">💬</span> {t.chat}
                                            </button>
                                            <button className="bg-van-navy text-white px-4 py-2 rounded hover:bg-blue-800 transition text-sm">{t.update}</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Gamification & Retention */}
                    <div className="space-y-6">
                        {/* Rating Card */}
                        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                            <div className="flex items-center mb-4">
                                <div className="p-3 bg-yellow-100 rounded-lg mr-4">
                                    <span className="text-2xl">⭐</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">{t.rating_title}</h3>
                                    <div className="flex items-center">
                                        <span className="text-2xl font-extrabold text-van-navy mr-2">4.9</span>
                                        <span className="text-yellow-400 text-sm">★★★★★</span>
                                    </div>
                                </div>
                            </div>
                            <p className="text-sm text-gray-500 bg-gray-50 p-3 rounded">{t.rating_desc}</p>
                        </div>

                        {/* Commission Reward Card */}
                        <div className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white p-6 rounded-xl shadow-lg">
                            <h3 className="font-bold text-lg mb-2 flex items-center">
                                <span className="mr-2">🏆</span> {t.commission_title}
                            </h3>
                            <div className="relative pt-6 pb-2">
                                <div className="flex justify-between text-xs font-bold uppercase mb-2">
                                    <span>{t.current_tier}</span>
                                    <span>{t.next_tier}</span>
                                </div>
                                <div className="overflow-hidden h-4 mb-4 text-xs flex rounded bg-purple-900 border border-purple-500">
                                    <div style={{ width: "75%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-yellow-400"></div>
                                </div>
                            </div>
                            <p className="text-sm text-purple-100 font-medium bg-white/10 p-2 rounded">{t.commission_desc}</p>
                        </div>

                        {/* Insurance Info */}
                        <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                            <p className="text-xs text-green-800 flex items-start">
                                <span className="mr-2 text-lg">ℹ️</span>
                                {t.insurance_desc}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {showChat && (
                <ChatInterface
                    lang={lang}
                    receiverName={chatReceiver}
                    onClose={() => setShowChat(false)}
                />
            )}
        </div>
    );
};

export default TaskerDashboard;
