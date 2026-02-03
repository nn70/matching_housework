import { useState } from 'react';

const TaskerForm = ({ lang }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        // Step 1: Personal Profile
        fullName: '',
        neighborhood: '',
        phone: '',
        snsId: '',
        // Step 2: Skills & Gear
        skills: {
            snow: false,
            lawn: false,
            cleaning: false
        },
        equipment: {
            shovel: false,
            mower: false,
            vehicle: false
        },
        rate: '',
        // Step 3: Availability
        schedule: {
            mon: { m: false, a: false, e: false },
            tue: { m: false, a: false, e: false },
            wed: { m: false, a: false, e: false },
            thu: { m: false, a: false, e: false },
            fri: { m: false, a: false, e: false },
            sat: { m: false, a: false, e: false },
            sun: { m: false, a: false, e: false },
        },
        emergencyDispatch: false,
        // Step 4: Trust
        bio: '',
        termsAgreed: false
    });

    const translations = {
        en: {
            header: "Turn Your Hard Work into Extra Cash.",
            subHeader: "Join Vancouver's leading neighborhood service network. Choose your own hours, set your rates, and help your neighbors.",
            steps: ["Profile", "Skills", "Schedule", "Trust"],
            next: "Next",
            back: "Back",
            submit: "Submit Application & Start Earning",
            // Step 1
            s1_title: "Step 1: Personal Profile",
            name: "Full Name",
            hood: "Primary Neighborhood",
            phone: "Phone Number",
            sns: "SNS ID (WhatsApp/Line/WeChat)",
            photo: "Profile Photo Upload",
            // Step 2
            s2_title: "Step 2: Skills & Gear",
            skills_label: "Service Categories",
            sk_snow: "Snow Removal (Manual/Blower)",
            sk_lawn: "Lawn Care (Mowing/Edging)",
            sk_clean: "Home Cleaning & Chores",
            equip_label: "Equipment Checklist",
            eq_shovel: "I have a Snow Shovel / Snow Blower",
            eq_mower: "I have a Lawn Mower / Trimmer",
            eq_vehicle: "I have a vehicle (Truck/SUV) for transport",
            eq_verify_label: "Equipment Verification",
            eq_verify_caption: "A photo with your gear boosts booking rates by 2x",
            rate: "Hourly Rate ($)",
            rate_ph: "25 - 50",
            rate_help: "Market Ref: Snow/Lawn $35-$60/visit, Cleaning $25-$45/hr",
            // Step 3
            s3_title: "Step 3: Availability & Commitment",
            sched_label: "Work Schedule (Weekly)",
            m: "Morning",
            a: "Afternoon",
            e: "Evening",
            emer_label: "Emergency Dispatch",
            emer_desc: "I am available for urgent snow removal during Snow Alerts (Higher rates apply).",
            // Step 4
            s4_title: "Trust & Safety",
            bio: "Bio / Experience (Why are you a great Tasker?)",
            terms: "I agree to the Community Safety Guidelines and Background Check policy.",
            success: "Thank you! Our local team will review your profile and contact you within 24 hours."
        },
        zh: {
            header: "將您的辛勤工作轉化為額外收入。",
            subHeader: "加入溫哥華領先的鄰里互助網絡。自選時間，自定費率，幫助鄰居。",
            steps: ["個人資料", "技能裝備", "時間表", "信任安全"],
            next: "下一步",
            back: "上一步",
            submit: "提交申請並開始賺錢",
            // Step 1
            s1_title: "第一步：個人資料",
            name: "全名",
            hood: "主要服務區域",
            phone: "電話號碼",
            sns: "社交軟體 ID (WhatsApp/Line/WeChat)",
            photo: "上傳個人照片",
            // Step 2
            s2_title: "第二步：技能與裝備",
            skills_label: "服務類別",
            sk_snow: "除雪 (人工/吹雪機)",
            sk_lawn: "草坪護理 (割草/修邊)",
            sk_clean: "居家清潔 & 雜務",
            equip_label: "裝備清單",
            eq_shovel: "我有雪鏟 / 吹雪機",
            eq_mower: "我有除草機 / 修邊機",
            eq_vehicle: "我有車輛 (皮卡/SUV) 可運輸",
            eq_verify_label: "裝備驗證",
            eq_verify_caption: "上傳您與裝備的合照，預約率提升 2 倍！",
            rate: "時薪 ($)",
            rate_ph: "25 - 50",
            rate_help: "定價參考：剷雪/除草 $35-$60/次，家事 $25-$45/小時",
            // Step 3
            s3_title: "第三步：時間與承諾",
            sched_label: "工作時間表 (每週)",
            m: "上午",
            a: "下午",
            e: "晚上",
            emer_label: "緊急派遣",
            emer_desc: "我願意在暴雪警報期間接受緊急除雪任務 (費率更高)。",
            // Step 4
            s4_title: "信任與安全",
            bio: "簡介 / 經驗 (為什麼您是優秀的幫手？)",
            terms: "我同意社群安全準則和背景調查政策。",
            success: "謝謝！我們的團隊將審核您的資料，並在 24 小時內聯繫您。"
        }
    };

    const t = translations[lang] || translations['en'];

    const handleTextChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleCheckboxChange = (category, key) => {
        setFormData(prev => ({
            ...prev,
            [category]: {
                ...prev[category],
                [key]: !prev[category][key]
            }
        }));
    };

    const toggleSchedule = (day, slot) => {
        setFormData(prev => ({
            ...prev,
            schedule: {
                ...prev.schedule,
                [day]: {
                    ...prev.schedule[day],
                    [slot]: !prev.schedule[day][slot]
                }
            }
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(t.success);
        console.log(formData);
    };

    return (
        <div className="bg-white p-6 md:p-10 rounded-xl shadow-2xl w-full max-w-3xl mx-auto border-t-8 border-van-navy">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-van-navy mb-2">{t.header}</h2>
                <p className="text-gray-600">{t.subHeader}</p>
            </div>

            {/* Steps Indicator */}
            <div className="flex justify-between items-center mb-8 relative">
                <div className="absolute left-0 top-1/2 w-full h-1 bg-gray-200 -z-10"></div>
                {t.steps.map((s, idx) => (
                    <div key={idx} className={`flex flex-col items-center bg-white px-2 ${step > idx ? 'text-van-orange' : 'text-gray-400'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold mb-1 ${step === idx + 1 ? 'bg-van-navy text-white' : step > idx ? 'bg-van-orange text-white' : 'bg-gray-300 text-white'}`}>
                            {idx + 1}
                        </div>
                        <span className="text-xs font-semibold hidden sm:block">{s}</span>
                    </div>
                ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Step 1: Personal Profile */}
                {step === 1 && (
                    <div className="space-y-4 animate-fade-in-up">
                        <h3 className="text-xl font-bold text-gray-800 border-b pb-2">{t.s1_title}</h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">{t.name}</label>
                                <input type="text" name="fullName" value={formData.fullName} onChange={handleTextChange} className="w-full p-3 border rounded focus:ring-2 focus:ring-van-navy" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">{t.hood}</label>
                                <select name="neighborhood" value={formData.neighborhood} onChange={handleTextChange} className="w-full p-3 border rounded focus:ring-2 focus:ring-van-navy">
                                    <option value="">-- Select --</option>
                                    <option value="Vancouver">Vancouver</option>
                                    <option value="Richmond">Richmond</option>
                                    <option value="Burnaby">Burnaby</option>
                                    <option value="Coquitlam">Coquitlam</option>
                                    <option value="Surrey">Surrey</option>
                                    <option value="North Van">North Van</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">{t.phone}</label>
                                <input type="tel" name="phone" value={formData.phone} onChange={handleTextChange} className="w-full p-3 border rounded focus:ring-2 focus:ring-van-navy" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">{t.sns}</label>
                                <input type="text" name="snsId" value={formData.snsId} onChange={handleTextChange} className="w-full p-3 border rounded focus:ring-2 focus:ring-van-navy" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">{t.photo}</label>
                            <div className="border-2 border-dashed border-gray-300 p-8 text-center rounded bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
                                <div className="text-4xl mb-2 group-hover:scale-110 transition">📸</div>
                                <p className="text-gray-500">Drag & drop photo here</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 2: Skills & Gear */}
                {step === 2 && (
                    <div className="space-y-6 animate-fade-in-up">
                        <h3 className="text-xl font-bold text-gray-800 border-b pb-2">{t.s2_title}</h3>

                        {/* Skills */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-3">{t.skills_label}</label>
                            <div className="grid gap-3">
                                {[
                                    { k: 'snow', l: t.sk_snow, icon: '❄️' },
                                    { k: 'lawn', l: t.sk_lawn, icon: '🌱' },
                                    { k: 'cleaning', l: t.sk_clean, icon: '🧹' }
                                ].map(s => (
                                    <label key={s.k} className={`flex items-center p-3 border rounded-lg cursor-pointer transition ${formData.skills[s.k] ? 'bg-blue-50 border-van-navy shadow-sm' : 'hover:bg-gray-50'}`}>
                                        <input type="checkbox" checked={formData.skills[s.k]} onChange={() => handleCheckboxChange('skills', s.k)} className="w-5 h-5 text-van-orange mr-3" />
                                        <span className="text-xl mr-2">{s.icon}</span>
                                        <span className="font-medium">{s.l}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Equipment */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-3">{t.equip_label}</label>
                            <div className="grid gap-3">
                                {[
                                    { k: 'shovel', l: t.eq_shovel },
                                    { k: 'mower', l: t.eq_mower },
                                    { k: 'vehicle', l: t.eq_vehicle }
                                ].map(e => (
                                    <label key={e.k} className={`flex items-center p-3 border rounded-lg cursor-pointer transition ${formData.equipment[e.k] ? 'bg-orange-50 border-van-orange shadow-sm' : 'hover:bg-gray-50'}`}>
                                        <input type="checkbox" checked={formData.equipment[e.k]} onChange={() => handleCheckboxChange('equipment', e.k)} className="w-5 h-5 text-van-orange mr-3" />
                                        <span className="font-medium">{e.l}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Equipment Verification */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">{t.eq_verify_label}</label>
                            <div className="border-2 border-dashed border-gray-300 p-6 text-center rounded bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
                                <div className="text-3xl mb-2 group-hover:scale-110 transition">🛠️ 📸</div>
                                <p className="text-gray-600 font-medium">{t.eq_verify_caption}</p>
                                <p className="text-xs text-gray-400 mt-2">(Simulation)</p>
                            </div>
                        </div>

                        {/* Rate */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">{t.rate}</label>
                            <div className="relative">
                                <span className="absolute left-3 top-3 text-gray-500">$</span>
                                <input type="number" name="rate" value={formData.rate} onChange={handleTextChange} placeholder={t.rate_ph} className="w-full pl-8 p-3 border rounded focus:ring-2 focus:ring-van-navy font-bold text-lg" />
                            </div>
                            <p className="text-sm text-gray-500 mt-2 bg-blue-50 p-2 rounded">
                                💡 {t.rate_help}
                            </p>
                        </div>
                    </div>
                )}

                {/* Step 3: Availability */}
                {step === 3 && (
                    <div className="space-y-6 animate-fade-in-up">
                        <h3 className="text-xl font-bold text-gray-800 border-b pb-2">{t.s3_title}</h3>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-3">{t.sched_label}</label>
                            <div className="overflow-x-auto">
                                <table className="w-full text-center border-collapse text-sm">
                                    <thead>
                                        <tr>
                                            <th className="p-2"></th>
                                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => <th key={d} className="p-2 text-gray-600">{d}</th>)}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            { k: 'm', l: t.m },
                                            { k: 'a', l: t.a },
                                            { k: 'e', l: t.e }
                                        ].map(slot => (
                                            <tr key={slot.k}>
                                                <td className="font-bold text-gray-700 text-left p-2">{slot.l}</td>
                                                {['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].map(day => (
                                                    <td key={day} className="p-1">
                                                        <div
                                                            onClick={() => toggleSchedule(day, slot.k)}
                                                            className={`w-full h-8 rounded cursor-pointer transition ${formData.schedule[day][slot.k] ? 'bg-van-navy text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
                                                        >
                                                            {formData.schedule[day][slot.k] && '✓'}
                                                        </div>
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                            <label className="flex items-start cursor-pointer">
                                <div className="relative flex items-center">
                                    <input type="checkbox" checked={formData.emergencyDispatch} onChange={(e) => setFormData(prev => ({ ...prev, emergencyDispatch: e.target.checked }))} className="sr-only peer" />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                                </div>
                                <div className="ml-3">
                                    <span className="text-md font-bold text-red-700">{t.emer_label}</span>
                                    <p className="text-sm text-red-600 mt-1">{t.emer_desc}</p>
                                </div>
                            </label>
                        </div>
                    </div>
                )}

                {/* Step 4: Trust & Safety */}
                {step === 4 && (
                    <div className="space-y-6 animate-fade-in-up">
                        <h3 className="text-xl font-bold text-gray-800 border-b pb-2">{t.s4_title}</h3>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">{t.bio}</label>
                            <textarea name="bio" rows="5" value={formData.bio} onChange={handleTextChange} className="w-full p-3 border rounded focus:ring-2 focus:ring-van-navy" placeholder="I have 5 years of gardening experience..."></textarea>
                        </div>

                        <label className="flex items-center p-4 bg-gray-50 rounded-lg cursor-pointer">
                            <input type="checkbox" checked={formData.termsAgreed} onChange={(e) => setFormData(prev => ({ ...prev, termsAgreed: e.target.checked }))} className="w-5 h-5 accent-van-navy mr-3" />
                            <span className="text-gray-700">{t.terms}</span>
                        </label>
                    </div>
                )}

                {/* Buttons */}
                <div className="flex justify-between pt-6 border-t mt-6">
                    {step > 1 ? (
                        <button
                            type="button"
                            onClick={() => setStep(prev => prev - 1)}
                            className="px-6 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-100 transition"
                        >
                            {t.back}
                        </button>
                    ) : <div></div>}

                    {step < 4 ? (
                        <button
                            type="button"
                            onClick={() => setStep(prev => prev + 1)}
                            className="px-8 py-2 bg-van-navy text-white rounded hover:bg-blue-900 transition flex items-center shadow-lg"
                        >
                            {t.next} <span className="ml-2">→</span>
                        </button>
                    ) : (
                        <button
                            type="submit"
                            disabled={!formData.termsAgreed}
                            className={`px-8 py-3 text-white font-bold rounded shadow-lg transition text-lg w-full sm:w-auto ${formData.termsAgreed ? 'bg-van-orange hover:bg-red-600' : 'bg-gray-400 cursor-not-allowed'}`}
                        >
                            {t.submit}
                        </button>
                    )}
                </div>

            </form>
        </div>
    );
};

export default TaskerForm;
