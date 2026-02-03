import { useState } from 'react';

const ReviewForm = ({ lang }) => {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [tags, setTags] = useState([]);
    const [reviewText, setReviewText] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const translations = {
        en: {
            title: "How was your service?",
            subtitle: "Your feedback helps your neighbors and supports great Taskers.",
            rate_label: "Rate Your Experience",
            tags_label: "What went well?",
            tag_punctual: "Punctual ⏰",
            tag_polite: "Very Polite 🤝",
            tag_gear: "Professional Gear 🛠️",
            tag_fast: "Fast Service ⚡",
            tag_tidy: "Clean & Tidy ✨",
            photo_label: "Add a Photo (Optional)",
            photo_placeholder: "Upload a photo of the clean area",
            text_label: "Leave a comment",
            text_placeholder: "Share your experience...",
            submit: "Submit Review",
            thank_you: "Thank You!",
            coupon_msg: "Here is your $5 OFF coupon for your next order:",
            coupon_code: "VANTASKER-5-OFF",
            alert_low: "We're sorry to hear that. Our support team has been notified and will contact you shortly."
        },
        zh: {
            title: "您喜歡剛才的服務嗎？",
            subtitle: "您的回饋能幫助鄰居，也讓優秀的幫手獲得更多機會。",
            rate_label: "為服務評分",
            tags_label: "哪些地方做得好？",
            tag_punctual: "準時 ⏰",
            tag_polite: "非常有禮貌 🤝",
            tag_gear: "工具專業 🛠️",
            tag_fast: "服務迅速 ⚡",
            tag_tidy: "整潔乾淨 ✨",
            photo_label: "新增照片 (選填)",
            photo_placeholder: "上傳乾淨的區域照片",
            text_label: "留下您的評論",
            text_placeholder: "分享您的體驗...",
            submit: "提交評價",
            thank_you: "感謝您的評價！",
            coupon_msg: "這是您的 $5 優惠券，可用於下一單：",
            coupon_code: "VANTASKER-5-OFF",
            alert_low: "很抱歉聽到這個消息。我們的支援團隊已收到通知，將盡快與您聯繫。"
        }
    };

    const t = translations[lang] || translations['en'];

    const availableTags = [
        { id: 'punctual', label: t.tag_punctual },
        { id: 'polite', label: t.tag_polite },
        { id: 'gear', label: t.tag_gear },
        { id: 'fast', label: t.tag_fast },
        { id: 'tidy', label: t.tag_tidy },
    ];

    const toggleTag = (tagId) => {
        setTags(prev =>
            prev.includes(tagId) ? prev.filter(t => t !== tagId) : [...prev, tagId]
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        console.log("Review Submitted:", { rating, tags, reviewText });

        if (rating <= 3) {
            console.warn("ADMIN ALERT: Low rating received!", { rating, tags, reviewText });
            // In a real app, this would trigger an API call to notify admin
        }
    };

    if (submitted) {
        return (
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md mx-auto text-center border-t-8 border-van-orange animate-fade-in-up">
                <div className="text-6xl mb-4">🎁</div>
                <h2 className="text-3xl font-bold text-van-navy mb-2">{t.thank_you}</h2>
                <p className="text-gray-600 mb-6">{t.coupon_msg}</p>
                <div className="bg-blue-50 border-2 border-dashed border-van-navy p-4 rounded-lg mb-6">
                    <span className="text-2xl font-mono font-bold text-van-orange select-all">{t.coupon_code}</span>
                </div>
                {rating <= 3 && (
                    <p className="text-sm text-gray-500 bg-gray-100 p-3 rounded">{t.alert_low}</p>
                )}
            </div>
        );
    }

    return (
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-lg mx-auto border-t-8 border-van-navy">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-van-navy mb-2">{t.title}</h2>
                <p className="text-gray-600 text-sm">{t.subtitle}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Star Rating */}
                <div className="text-center">
                    <label className="block text-sm font-bold text-gray-700 mb-2">{t.rate_label}</label>
                    <div className="flex justify-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                type="button"
                                key={star}
                                className={`text-5xl transition transform hover:scale-110 focus:outline-none ${star <= (hoverRating || rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                                onClick={() => setRating(star)}
                                onMouseEnter={() => setHoverRating(star)}
                                onMouseLeave={() => setHoverRating(0)}
                            >
                                ★
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tags */}
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">{t.tags_label}</label>
                    <div className="flex flex-wrap gap-2 justify-center">
                        {availableTags.map(tag => (
                            <button
                                type="button"
                                key={tag.id}
                                onClick={() => toggleTag(tag.id)}
                                className={`px-3 py-1 rounded-full text-sm font-medium border transition ${tags.includes(tag.id)
                                        ? 'bg-van-navy text-white border-van-navy'
                                        : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                                    }`}
                            >
                                {tag.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Photo Upload */}
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">{t.photo_label}</label>
                    <div className="border-2 border-dashed border-gray-300 p-6 text-center rounded bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
                        <div className="text-3xl mb-1 group-hover:scale-110 transition">📸</div>
                        <p className="text-sm text-gray-500">{t.photo_placeholder}</p>
                    </div>
                </div>

                {/* Text Review */}
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">{t.text_label}</label>
                    <textarea
                        rows="3"
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        className="w-full p-3 border rounded focus:ring-2 focus:ring-van-navy text-sm"
                        placeholder={t.text_placeholder}
                    ></textarea>
                </div>

                <button
                    type="submit"
                    disabled={rating === 0}
                    className={`w-full py-3 rounded-lg font-bold text-lg shadow-lg transition ${rating > 0
                            ? 'bg-van-orange text-white hover:bg-red-600'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                >
                    {t.submit}
                </button>
            </form>
        </div>
    );
};

export default ReviewForm;
