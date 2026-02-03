import React from 'react';

const AdminDashboard = ({ lang }) => {
    const isEn = lang === 'en';

    return (
        <div className="bg-gray-100 min-h-screen p-8">
            <div className="max-w-7xl mx-auto">
                <header className="mb-8 flex justify-between items-center">
                    <h2 className="text-3xl font-bold text-van-navy">
                        {isEn ? "Admin Dashboard" : "管理員儀表板"}
                    </h2>
                    <span className="text-sm bg-van-navy text-white px-3 py-1 rounded">Admin: SuperUser</span>
                </header>

                {/* Financial Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500">
                        <h3 className="text-gray-500 text-sm font-bold uppercase mb-2">
                            {isEn ? "Total Revenue" : "總營收"}
                        </h3>
                        <p className="text-4xl font-extrabold text-gray-800">$124,590</p>
                        <p className="text-green-500 text-sm mt-2">
                            <span className="font-bold">▲ 12%</span> {isEn ? "vs last month" : "比上月增長"}
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500">
                        <h3 className="text-gray-500 text-sm font-bold uppercase mb-2">
                            {isEn ? "Active Subscriptions" : "活躍訂閱"}
                        </h3>
                        <p className="text-4xl font-extrabold text-gray-800">842</p>
                        <p className="text-blue-500 text-sm mt-2">
                            {isEn ? "Winter Pass Holders" : "冬季包季用戶"}
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-van-orange">
                        <h3 className="text-gray-500 text-sm font-bold uppercase mb-2">
                            {isEn ? "Pending Payouts" : "待撥款項"}
                        </h3>
                        <p className="text-4xl font-extrabold text-gray-800">$8,250</p>
                        <p className="text-gray-400 text-sm mt-2">
                            {isEn ? "Next payout: Friday" : "下次撥款：週五"}
                        </p>
                    </div>
                </div>

                {/* Transaction List */}
                <div className="bg-white rounded-xl shadow-md p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-6">
                        {isEn ? "Recent Transactions" : "近期交易"}
                    </h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                                <tr>
                                    <th className="p-4">{isEn ? "ID" : "單號"}</th>
                                    <th className="p-4">{isEn ? "Service" : "服務"}</th>
                                    <th className="p-4">{isEn ? "Customer" : "客戶"}</th>
                                    <th className="p-4">{isEn ? "Amount" : "金額"}</th>
                                    <th className="p-4">{isEn ? "Status" : "狀態"}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-sm">
                                <tr className="hover:bg-gray-50 transition">
                                    <td className="p-4 font-mono">#TRX-9923</td>
                                    <td className="p-4">Winter Snow Pass (Gold)</td>
                                    <td className="p-4">Alice Chen</td>
                                    <td className="p-4 font-bold text-green-600">+$299.00</td>
                                    <td className="p-4"><span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">Completed</span></td>
                                </tr>
                                <tr className="hover:bg-gray-50 transition">
                                    <td className="p-4 font-mono">#TRX-9922</td>
                                    <td className="p-4">Lawn Mowing (One-time)</td>
                                    <td className="p-4">Mike Ross</td>
                                    <td className="p-4 font-bold text-green-600">+$65.00</td>
                                    <td className="p-4"><span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">Completed</span></td>
                                </tr>
                                <tr className="hover:bg-gray-50 transition">
                                    <td className="p-4 font-mono">#TRX-9921</td>
                                    <td className="p-4">Home Cleaning (4h)</td>
                                    <td className="p-4">Sarah Lee</td>
                                    <td className="p-4 font-bold text-yellow-600">PENDING</td>
                                    <td className="p-4"><span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">Processing</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
