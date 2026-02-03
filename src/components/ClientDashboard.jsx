import React from 'react';

const ClientDashboard = ({ lang }) => {
    const isEn = lang === 'en';

    const t = {
        title: isEn ? "My Account" : "我的帳戶",
        welcome: isEn ? "Welcome back, John!" : "歡迎回來，John！",
        history_title: isEn ? "Service History" : "服務紀錄",
        active_plan: isEn ? "Active Plan" : "目前方案",
        tax_receipt: isEn ? "Tax Receipt" : "報稅收據",
        guarantee: isEn ? "Satisfaction Guarantee" : "滿意度保證",
        winter_pass: isEn ? "Winter Snow Pass (Standard)" : "冬季剷雪標準包季",
        active: isEn ? "ACTIVE" : "啟用中",
        download_tax: isEn ? "Download 2024 Receipt" : "下載 2024 報稅收據",
        tax_desc: isEn ? "Official receipts for tax deduction purposes." : "提供官方收據，可用於稅務抵扣。",
        refund_desc: isEn ? "Not happy? 100% Refund or Re-do within 24h." : "不滿意？全額退款或 24 小時內重做。",
        contact_support: isEn ? "Contact Support" : "聯繫客服",
        service: isEn ? "Service" : "服務項目",
        date: isEn ? "Date" : "日期",
        tasker: isEn ? "Tasker" : "服務幫手",
        status: isEn ? "Status" : "狀態",
        s_lawn: isEn ? "Lawn Mowing" : "草坪修剪",
        s_snow: isEn ? "Snow Shoveling" : "剷雪服務",
        completed: isEn ? "Completed" : "已完成"
    };

    return (
        <div className="bg-gray-50 min-h-screen p-6 md:p-12">
            <div className="max-w-6xl mx-auto">
                <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-van-navy mb-2">{t.title}</h2>
                        <p className="text-gray-600">{t.welcome}</p>
                    </div>
                    {/* Retention Feature: Active Pass Status */}
                    <div className="mt-4 md:mt-0 bg-blue-100 border border-blue-200 text-blue-800 px-6 py-3 rounded-lg flex items-center shadow-sm">
                        <span className="text-2xl mr-3">❄️</span>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-blue-500">{t.active_plan}</p>
                            <p className="font-bold">{t.winter_pass}</p>
                        </div>
                        <span className="ml-4 bg-green-500 text-white text-xs px-2 py-1 rounded font-bold">{t.active}</span>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Left Column: History */}
                    <div className="md:col-span-2 space-y-8">
                        <div className="bg-white p-6 rounded-xl shadow-md">
                            <h3 className="text-xl font-bold text-gray-800 mb-6 border-b pb-4">{t.history_title}</h3>
                            <div className="space-y-4">
                                {/* History Item 1 */}
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                                    <div className="flex items-center">
                                        <div className="bg-green-100 p-3 rounded-full mr-4 text-xl">🌱</div>
                                        <div>
                                            <p className="font-bold text-gray-800">{t.s_lawn}</p>
                                            <p className="text-sm text-gray-500">2024-05-15 • {t.tasker}: Mike</p>
                                        </div>
                                    </div>
                                    <span className="text-green-600 font-bold text-sm bg-green-50 px-3 py-1 rounded-full border border-green-200">{t.completed}</span>
                                </div>
                                {/* History Item 2 */}
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                                    <div className="flex items-center">
                                        <div className="bg-blue-100 p-3 rounded-full mr-4 text-xl">❄️</div>
                                        <div>
                                            <p className="font-bold text-gray-800">{t.s_snow}</p>
                                            <p className="text-sm text-gray-500">2024-01-20 • {t.tasker}: Alex</p>
                                        </div>
                                    </div>
                                    <span className="text-green-600 font-bold text-sm bg-green-50 px-3 py-1 rounded-full border border-green-200">{t.completed}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Retention Hooks */}
                    <div className="space-y-6">
                        {/* Guarantee Card */}
                        <div className="bg-gradient-to-br from-van-navy to-blue-900 text-white p-6 rounded-xl shadow-lg relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="font-bold text-lg mb-2 flex items-center">
                                    <span className="text-2xl mr-2">🛡️</span> {t.guarantee}
                                </h3>
                                <p className="text-blue-100 text-sm mb-4 leading-relaxed">{t.refund_desc}</p>
                                <button className="bg-white/20 hover:bg-white/30 text-white text-sm py-2 px-4 rounded transition border border-white/40">
                                    {t.contact_support}
                                </button>
                            </div>
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 text-white/5 text-9xl">🛡️</div>
                        </div>

                        {/* Tax Receipt Card */}
                        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                            <h3 className="font-bold text-gray-800 mb-2 flex items-center">
                                <span className="text-2xl mr-2">📄</span> {t.tax_receipt}
                            </h3>
                            <p className="text-gray-600 text-sm mb-4">{t.tax_desc}</p>
                            <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 rounded-lg transition flex items-center justify-center border border-gray-300">
                                <span className="mr-2">⬇️</span> {t.download_tax}
                            </button>
                            <p className="text-xs text-center text-gray-400 mt-2">PDF Format</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClientDashboard;
