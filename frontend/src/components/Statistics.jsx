import { useIntersectionObserver, useCounter } from '../hooks/useAnimations';
import { TrendingUp, Users, Package, Award } from 'lucide-react';
import { useEffect } from 'react';

const Statistics = () => {
    const [ref, isVisible] = useIntersectionObserver({ once: true, threshold: 0.3 });
    const [products, setProductsActive] = useCounter(500, 2000);
    const [customers, setCustomersActive] = useCounter(10000, 2500);
    const [orders, setOrdersActive] = useCounter(25000, 2000);
    const [satisfaction, setSatisfactionActive] = useCounter(98, 2000);

    useEffect(() => {
        if (isVisible) {
            setProductsActive(true);
            setCustomersActive(true);
            setOrdersActive(true);
            setSatisfactionActive(true);
        }
    }, [isVisible]);

    const stats = [
        { icon: Package, value: products, suffix: '+', label: 'Products Available', color: 'text-amazon-blue' },
        { icon: Users, value: customers.toLocaleString(), suffix: '+', label: 'Happy Customers', color: 'text-amazon-orange' },
        { icon: TrendingUp, value: orders.toLocaleString(), suffix: '+', label: 'Orders Delivered', color: 'text-amazon-green' },
        { icon: Award, value: satisfaction, suffix: '%', label: 'Satisfaction Rate', color: 'text-amazon-orange' },
    ];

    return (
        <section ref={ref} className="container mx-auto px-4 mb-8">
            <div className="bg-white rounded-sm border border-amazon-border overflow-hidden">
                <div className="px-5 py-3 border-b border-amazon-border">
                    <h2 className="text-xl font-heading font-bold text-amazon-dark">
                        Why Shop With Us
                    </h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-amazon-border">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={index}
                                className={`text-center p-6 hover:bg-gray-50 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                                    }`}
                                style={{ transitionDelay: `${index * 100}ms` }}
                            >
                                <Icon className={`w-10 h-10 mx-auto mb-3 ${stat.color}`} />
                                <div className="text-3xl font-bold text-amazon-dark mb-1">
                                    {stat.value}{stat.suffix}
                                </div>
                                <div className="text-sm text-gray-600">{stat.label}</div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Statistics;
