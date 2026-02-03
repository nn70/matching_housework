import { useState } from 'react';

const BookingForm = ({ lang }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        // Basic Info
        name: '',
        phone: '',
        email: '',
        snsId: '',
        // Service Details
        serviceType: '',
        houseType: '',
        workDescription: '',
        toolAvailability: '',
        // Location & Timing
        area: '',
        address: '',
        timingType: 'asap', // 'asap' or 'scheduled'
        date: '',
        time: '',
        photos: [],
        // Budget & Notes
        budget: '',
        notes: ''
    });

    const translations = {
        en: {
            steps: ["Service Details", "Location & Timing", "Basic Info", "Budget & Notes"],
            next: "Next",
            back: "Back",
            submit: "Submit Request",
            // Part 1 (Now Step 3)
            p1_title: "Basic Info",
            google_login: "Sign in with Google",
            welcome: "Welcome,",
            name: "Name (Required)",
            phone: "Phone (Required)",
            email: "Email (For order confirmation)",
            sns: "Communication App ID (Line/WeChat/WhatsApp)",
            // Part 2 (Now Step 1)
            p2_title: "Service Details",
            service_label: "Service Type",
            s_snow: "Snow Removal",
            s_lawn: "Lawn Mowing / Gardening",
            s_clean: "Home Cleaning",
            s_odd: "Odd Jobs",
            house_label: "House Type",
            h_single: "Single House",
            h_town: "Townhouse",
            h_other: "Others",
            work_desc: "Work Scale Description (e.g. 2 car driveway, 500sqft lawn)",
            tools_label: "Tools Availability",
            t_have: "I have tools (Shovel, Mower)",
            t_need: "Tasker must bring tools (May cost extra)",
            // Part 3 (Now Step 2)
            p3_title: "Location & Timing",
            area_label: "Service Area",
            address_label: "Full Address (Required)",
            map_btn: "Map",
            timing_label: "Preferred Timing",
            asap: "ASAP (Urgent)",
            scheduled: "Specific Date & Time",
            date_p: "Date",
            time_p: "Time",
            photo_label: "Upload Photos (Optional but Recommended)",
            drag_drop: "Drag & drop photos here",
            // Part 4 (Same)
            p4_title: "Budget & Notes",
            budget_label: "Expected Price / Hourly Rate",
            notes_label: "Special Notes (e.g. Have dog, Side entrance)",
            // Alerts
            auth_pay: "Authorize Payment",
            submitted: "Payment Authorized! Funds held securely until job completion. (Simulation)",
            fund_security: "Funds are held securely by VanTasker. Money is only released to the Tasker after you confirm the job is done."
        },
        zh: {
            steps: ["服務需求", "地點與時間", "基本資料", "預算與備註"],
            next: "下一步",
            back: "上一步",
            submit: "提交預約",
            // Part 1
            p1_title: "第一部分：基本資料",
            google_login: "使用 Google 登入",
            welcome: "歡迎，",
            name: "姓名 (必填)",
            phone: "聯絡電話 (必填)",
            email: "電子郵件 (用於傳送訂單確認信)",
            sns: "通訊軟體 ID (Line/WeChat/WhatsApp)",
            // Part 2
            p2_title: "第二部分：服務需求",
            service_label: "服務類型",
            s_snow: "冬季剷雪",
            s_lawn: "夏季除草/花園維護",
            s_clean: "居家清潔",
            s_odd: "其他雜事",
            house_label: "房屋類型",
            h_single: "獨立屋 (Single House)",
            h_town: "城市屋 (Townhouse)",
            h_other: "其他 (Others)",
            work_desc: "工作規模描述 (例如：車道可停兩台車、草坪約 500 呎)",
            tools_label: "是否有提供工具？",
            t_have: "我有工具 (雪鏟、除草機)",
            t_need: "需要勞動者自備工具 (可能會產生額外租借/運輸費)",
            // Part 3
            p3_title: "第三部分：地點與時間",
            area_label: "服務區域",
            address_label: "詳細地址 (必填)",
            map_btn: "地圖",
            timing_label: "預約時間",
            asap: "盡快 (As soon as possible)",
            scheduled: "指定日期與時間段",
            date_p: "日期",
            time_p: "時間",
            photo_label: "現場照片上傳 (強烈建議)",
            drag_drop: "拖放照片至此區塊",
            // Part 4
            p4_title: "第四部分：預算與備註",
            budget_label: "您的期望時薪/總價",
            notes_label: "特殊備註 (例如：家中有狗、請勿按電鈴)",
            // Alerts
            auth_pay: "授權付款",
            submitted: "付款已授權！資金將安全暫存，直到工作完成。(模擬)",
            fund_security: "資金由平台安全暫存。只有在您確認工作完成後，款項才會撥給幫手。"
        }
    };

    const t = translations[lang] || translations['en'];
    const [user, setUser] = useState(null);

    const handleGoogleLogin = () => {
        // Simulation
        const mockUser = {
            name: "John Doe",
            email: "john.doe@example.com",
            photo: "https://lh3.googleusercontent.com/a/default-user=s96-c"
        };
        setUser(mockUser);
        setFormData(prev => ({
            ...prev,
            name: mockUser.name,
            email: mockUser.email
        }));
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleNext = () => setStep(prev => prev + 1);
    const handleBack = () => setStep(prev => prev - 1);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(t.submitted);
        console.log(formData);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl mx-auto border-t-4 border-van-orange">
            <h3 className="text-2xl font-bold text-van-navy mb-4">{t.steps[step - 1]}</h3>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
                <div className="bg-van-orange h-2.5 rounded-full transition-all duration-300" style={{ width: `${(step / 4) * 100}%` }}></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Step 1: Service Details (Formerly Step 2) */}
                {step === 1 && (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">{t.service_label}</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {[
                                    { val: 'snow', label: t.s_snow },
                                    { val: 'lawn', label: t.s_lawn },
                                    { val: 'clean', label: t.s_clean },
                                    { val: 'odd', label: t.s_odd }
                                ].map((opt) => (
                                    <label key={opt.val} className={`p-3 border rounded cursor-pointer ${formData.serviceType === opt.val ? 'bg-blue-50 border-van-navy' : 'hover:bg-gray-50'}`}>
                                        <input type="radio" name="serviceType" value={opt.val} checked={formData.serviceType === opt.val} onChange={handleChange} className="mr-2 accent-van-orange" />
                                        {opt.label}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">{t.house_label}</label>
                            <div className="flex flex-wrap gap-4">
                                {[
                                    { val: 'single', label: t.h_single },
                                    { val: 'town', label: t.h_town },
                                    { val: 'other', label: t.h_other }
                                ].map((opt) => (
                                    <label key={opt.val} className="flex items-center cursor-pointer">
                                        <input type="radio" name="houseType" value={opt.val} checked={formData.houseType === opt.val} onChange={handleChange} className="mr-2 accent-van-orange" />
                                        {opt.label}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">{t.work_desc}</label>
                            <textarea name="workDescription" rows="3" value={formData.workDescription} onChange={handleChange} className="w-full p-2 border rounded"></textarea>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">{t.tools_label}</label>
                            <div className="space-y-2">
                                <label className="flex items-center cursor-pointer">
                                    <input type="radio" name="toolAvailability" value="have" checked={formData.toolAvailability === 'have'} onChange={handleChange} className="mr-2 accent-van-orange" />
                                    {t.t_have}
                                </label>
                                <label className="flex items-center cursor-pointer">
                                    <input type="radio" name="toolAvailability" value="need" checked={formData.toolAvailability === 'need'} onChange={handleChange} className="mr-2 accent-van-orange" />
                                    {t.t_need}
                                </label>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 2: Location & Timing (Formerly Step 3) */}
                {step === 2 && (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">{t.area_label}</label>
                            <select name="area" value={formData.area} onChange={handleChange} className="w-full p-2 border rounded">
                                <option value="">-- Select --</option>
                                <option value="Vancouver">Vancouver</option>
                                <option value="Richmond">Richmond</option>
                                <option value="Burnaby">Burnaby</option>
                                <option value="Coquitlam">Coquitlam</option>
                                <option value="Surrey">Surrey</option>
                                <option value="Others">Others</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">{t.address_label}</label>
                            <div className="flex gap-2">
                                <input type="text" name="address" value={formData.address} onChange={handleChange} className="flex-1 p-2 border rounded" placeholder="Full Address" />
                                <button
                                    type="button"
                                    onClick={() => {
                                        const query = formData.area ? `${formData.area}, BC` : 'Vancouver, BC';
                                        window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`, '_blank');
                                    }}
                                    className="px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition flex items-center gap-2 whitespace-nowrap"
                                    title="Open Google Maps"
                                >
                                    <span>📍</span> {t.map_btn}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">{t.timing_label}</label>
                            <div className="space-y-2">
                                <label className="flex items-center cursor-pointer p-2 border rounded hover:bg-gray-50">
                                    <input type="radio" name="timingType" value="asap" checked={formData.timingType === 'asap'} onChange={handleChange} className="mr-2 accent-red-600" />
                                    <span className="font-semibold text-red-600">{t.asap}</span>
                                </label>
                                <label className="flex items-center cursor-pointer p-2 border rounded hover:bg-gray-50">
                                    <input type="radio" name="timingType" value="scheduled" checked={formData.timingType === 'scheduled'} onChange={handleChange} className="mr-2 accent-van-orange" />
                                    {t.scheduled}
                                </label>
                            </div>
                            {formData.timingType === 'scheduled' && (
                                <div className="flex gap-4 mt-2 pl-6">
                                    <input type="date" name="date" value={formData.date} onChange={handleChange} className="p-2 border rounded" />
                                    <input type="time" name="time" value={formData.time} onChange={handleChange} className="p-2 border rounded" />
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">{t.photo_label}</label>
                            <div className="border-2 border-dashed border-gray-300 p-8 text-center rounded bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                                <p className="text-gray-500">{t.drag_drop}</p>
                                <p className="text-xs text-gray-400 mt-2">(Simulation)</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 3: Basic Info (Formerly Step 1) */}
                {step === 3 && (
                    <div className="space-y-4">
                        {/* Google Login Button */}
                        {!user ? (
                            <button
                                type="button"
                                onClick={handleGoogleLogin}
                                className="w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-gray-700 font-medium hover:bg-gray-50 flex items-center justify-center transition"
                            >
                                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                </svg>
                                {t.google_login}
                            </button>
                        ) : (
                            <div className="flex items-center p-3 bg-blue-50 border border-blue-100 rounded-lg animate-fade-in-up">
                                <div className="w-10 h-10 rounded-full bg-van-navy text-white flex items-center justify-center font-bold text-lg mr-3">
                                    {user.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">{t.welcome}</p>
                                    <p className="font-bold text-gray-800">{user.name}</p>
                                </div>
                                <span className="ml-auto text-green-500 text-xl">✓</span>
                            </div>
                        )}

                        <div className="relative flex py-2 items-center">
                            <div className="flex-grow border-t border-gray-300"></div>
                            <span className="flex-shrink-0 mx-4 text-gray-400 text-xs">OR</span>
                            <div className="flex-grow border-t border-gray-300"></div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">{t.name}</label>
                            <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full p-2 border rounded" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">{t.phone}</label>
                            <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full p-2 border rounded" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">{t.email}</label>
                            <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-2 border rounded" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">{t.sns}</label>
                            <input type="text" name="snsId" value={formData.snsId} onChange={handleChange} className="w-full p-2 border rounded" />
                        </div>
                    </div>
                )}

                {/* Step 4: Budget & Notes */}
                {step === 4 && (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">{t.budget_label}</label>
                            <input type="text" name="budget" value={formData.budget} onChange={handleChange} placeholder="$" className="w-full p-2 border rounded" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">{t.notes_label}</label>
                            <textarea name="notes" rows="4" value={formData.notes} onChange={handleChange} className="w-full p-2 border rounded"></textarea>
                        </div>
                    </div>
                )}

                <div className="flex justify-between mt-8">
                    {step > 1 ? (
                        <button
                            type="button"
                            onClick={handleBack}
                            className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition"
                        >
                            {t.back}
                        </button>
                    ) : <div></div>}

                    {step < 4 ? (
                        <button
                            type="button"
                            onClick={handleNext}
                            className="px-6 py-2 bg-van-navy text-white rounded hover:bg-blue-900 transition"
                        >
                            {t.next}
                        </button>
                    ) : (
                        <div className="flex flex-col items-end">
                            <button
                                type="submit"
                                className="px-6 py-2 bg-van-orange text-white font-bold rounded hover:bg-red-600 shadow-lg transition flex items-center"
                            >
                                <span className="mr-2">💳</span> {t.auth_pay}
                            </button>
                            <p className="text-[10px] text-gray-500 mt-2 max-w-xs text-right">
                                {t.fund_security}
                            </p>
                        </div>
                    )}
                </div>
            </form>
        </div>
    );
};

export default BookingForm;
