import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote, CheckCircle } from 'lucide-react';

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const testimonials = [
        {
            name: 'Priya Sharma',
            role: 'Verified Purchase',
            image: 'https://i.pravatar.cc/150?img=1',
            rating: 5,
            text: 'Amazing quality products and lightning-fast delivery across India! ShopMate has become my go-to online store. The customer service is exceptional!'
        },
        {
            name: 'Rajesh Kumar',
            role: 'Verified Purchase',
            image: 'https://i.pravatar.cc/150?img=13',
            rating: 5,
            text: 'Best shopping experience ever! The website is so easy to use, and the products always exceed my expectations. COD option is a great plus!'
        },
        {
            name: 'Ananya Patel',
            role: 'Verified Purchase',
            image: 'https://i.pravatar.cc/150?img=5',
            rating: 5,
            text: "I've been shopping here for months and never been disappointed. Great prices, quality products, and the checkout process is seamless!"
        },
        {
            name: 'Arjun Singh',
            role: 'Verified Purchase',
            image: 'https://i.pravatar.cc/150?img=12',
            rating: 5,
            text: 'ShopMate offers an incredible selection of products. The quality is top-notch and delivery is always on time. Five stars!'
        }
    ];

    useEffect(() => {
        if (!isAutoPlaying) return;
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [isAutoPlaying, testimonials.length]);

    const goToNext = () => { setCurrentIndex((prev) => (prev + 1) % testimonials.length); setIsAutoPlaying(false); };
    const goToPrevious = () => { setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length); setIsAutoPlaying(false); };

    return (
        <section className="container mx-auto px-4 mb-8">
            <div className="bg-white rounded-sm border border-amazon-border overflow-hidden">
                <div className="px-5 py-3 border-b border-amazon-border">
                    <h2 className="text-xl font-heading font-bold text-amazon-dark">
                        What Our Customers Say
                    </h2>
                </div>

                <div className="p-6">
                    <div className="max-w-3xl mx-auto relative">
                        {/* Testimonial Card */}
                        <div className="border border-amazon-border rounded-lg p-6 bg-gray-50">
                            {/* Rating */}
                            <div className="flex items-center gap-1 mb-3">
                                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-[#FFA41C] text-[#FFA41C]" />
                                ))}
                            </div>

                            <p className="text-base text-amazon-dark leading-relaxed mb-4">
                                "{testimonials[currentIndex].text}"
                            </p>

                            <div className="flex items-center gap-3">
                                <img
                                    src={testimonials[currentIndex].image}
                                    alt={testimonials[currentIndex].name}
                                    className="w-10 h-10 rounded-full"
                                />
                                <div>
                                    <div className="font-semibold text-sm text-amazon-dark">
                                        {testimonials[currentIndex].name}
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-amazon-link">
                                        <CheckCircle className="w-3 h-3" />
                                        {testimonials[currentIndex].role}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Navigation */}
                        <button
                            onClick={goToPrevious}
                            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-8 h-8 bg-white border border-amazon-border rounded-full flex items-center justify-center shadow hover:shadow-md transition-all"
                        >
                            <ChevronLeft className="w-4 h-4 text-amazon-dark" />
                        </button>
                        <button
                            onClick={goToNext}
                            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-8 h-8 bg-white border border-amazon-border rounded-full flex items-center justify-center shadow hover:shadow-md transition-all"
                        >
                            <ChevronRight className="w-4 h-4 text-amazon-dark" />
                        </button>

                        {/* Dots */}
                        <div className="flex justify-center gap-2 mt-4">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => { setCurrentIndex(index); setIsAutoPlaying(false); }}
                                    className={`h-2 rounded-full transition-all ${index === currentIndex ? 'w-6 bg-amazon-orange' : 'w-2 bg-gray-300 hover:bg-gray-400'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
