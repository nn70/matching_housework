import { useState, useEffect } from 'react';

const ReviewsSection = ({ lang }) => {
    const translations = {
        en: {
            title: "What Your Neighbors Are Saying",
            subtitle: "Real reviews from real neighbors in Vancouver.",
            verified: "Verified Customer",
            tag_punctual: "Punctual ⏰",
            tag_polite: "Very Polite 🤝",
            tag_gear: "Professional Gear 🛠️",
            tag_fast: "Fast Service ⚡",
            tag_tidy: "Clean & Tidy ✨",
            reviews: [
                {
                    name: "Sarah M.",
                    location: "Kitsilano",
                    service: "Snow Removal",
                    text: "Absolutely a lifesaver! The Tasker arrived within 2 hours of my request. The driveway was spotless.",
                    tags: ["tag_fast", "tag_tidy"]
                },
                {
                    name: "David L.",
                    location: "Burnaby",
                    service: "Lawn Mowing",
                    text: "My lawn has never looked this good. He even edged the walkways perfectly. Highly recommend!",
                    tags: ["tag_gear", "tag_tidy"]
                },
                {
                    name: "Jennifer W.",
                    location: "Richmond",
                    service: "Patio Cleaning",
                    text: "Great communication and very polite. My patio shines now, ready for summer BBQs!",
                    tags: ["tag_polite", "tag_punctual"]
                }
            ]
        },
        zh: {
            title: "您的鄰居怎麼說",
            subtitle: "來自溫哥華鄰居的真實評價。",
            verified: "已驗證客戶",
            tag_punctual: "準時 ⏰",
            tag_polite: "非常有禮貌 🤝",
            tag_gear: "工具專業 🛠️",
            tag_fast: "服務迅速 ⚡",
            tag_tidy: "整潔乾淨 ✨",
            reviews: [
                {
                    name: "Sarah M.",
                    location: "Kitsilano",
                    service: "冬季除雪",
                    text: "真的是救星！幫手在我下單後 2 小時內就到了。車道清理得一乾二淨。",
                    tags: ["tag_fast", "tag_tidy"]
                },
                {
                    name: "David L.",
                    location: "Burnaby",
                    service: "草坪護理",
                    text: "我的草坪從來沒這麼漂亮過。連走道邊緣都修剪得很完美。強烈推薦！",
                    tags: ["tag_gear", "tag_tidy"]
                },
                {
                    name: "Jennifer W.",
                    location: "Richmond",
                    service: "露台清潔",
                    text: "溝通良好且非常有禮貌。我的露台現在閃閃發光，準備好迎接夏日烤肉了！",
                    tags: ["tag_polite", "tag_punctual"]
                }
            ]
        }
    };

    const t = translations[lang] || translations['en'];

    // Map tags to translated strings
    const getTagLabel = (tagKey) => t[tagKey] || tagKey;

    const reviewsData = [
        {
            id: 1,
            image: "/clean_driveway.png",
            ...t.reviews[0]
        },
        {
            id: 2,
            image: "/tidy_lawn.png",
            ...t.reviews[1]
        },
        {
            id: 3,
            image: "/clean_patio.png",
            ...t.reviews[2]
        }
    ];

    // Randomize reviews on mount (optional, currently showing all 3 in a grid)
    // For now, we will display them in a responsive grid as requested by the 3-column layout nature of the request.

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-van-navy mb-4">{t.title}</h2>
                    <p className="text-xl text-gray-600">{t.subtitle}</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {reviewsData.map((review) => (
                        <div key={review.id} className="bg-gray-50 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 border border-gray-100 flex flex-col">
                            <div className="h-48 overflow-hidden relative group">
                                <img
                                    src={review.image}
                                    alt={review.service}
                                    className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-2 right-2 bg-van-orange text-white text-xs font-bold px-2 py-1 rounded shadow">
                                    ★★★★★
                                </div>
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex items-center mb-3 text-sm text-gray-500">
                                    <span className="font-bold text-van-navy mr-2">{review.location}</span> • <span className="ml-2">{review.service}</span>
                                </div>
                                <p className="text-gray-700 mb-4 flex-1 italic">"{review.text}"</p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {review.tags.map(tag => (
                                        <span key={tag} className="text-xs bg-blue-100 text-van-navy px-2 py-1 rounded-full font-medium">
                                            {getTagLabel(tag)}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center border-t pt-4 mt-auto">
                                    <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-sm font-bold text-gray-600 mr-3">
                                        {review.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm text-gray-900">{review.name}</p>
                                        <p className="text-xs text-green-600 flex items-center">
                                            <span className="mr-1">✓</span> {t.verified}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ReviewsSection;
