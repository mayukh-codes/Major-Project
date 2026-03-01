import { Shield, Truck, CreditCard, Headphones } from 'lucide-react';

const TrustBadges = () => {
    const badges = [
        { icon: Shield, title: 'Secure Payment', description: '100% protected', },
        { icon: Truck, title: 'Free Shipping', description: 'Orders over ₹999', },
        { icon: CreditCard, title: 'Easy Returns', description: '30-day policy', },
        { icon: Headphones, title: '24/7 Support', description: 'We\'re here to help', },
    ];

    return (
        <section className="container mx-auto px-4 mb-6">
            <div className="bg-white rounded-sm border border-amazon-border">
                <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-amazon-border">
                    {badges.map((badge, index) => {
                        const Icon = badge.icon;
                        return (
                            <div key={index} className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors">
                                <Icon className="w-8 h-8 text-amazon-blue flex-shrink-0" />
                                <div>
                                    <div className="font-semibold text-sm text-amazon-dark">{badge.title}</div>
                                    <div className="text-xs text-gray-500">{badge.description}</div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default TrustBadges;
