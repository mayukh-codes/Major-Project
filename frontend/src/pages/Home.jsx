import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import TrustBadges from '../components/TrustBadges';
import Footer from '../components/Footer';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentBanner, setCurrentBanner] = useState(0);
    const navigate = useNavigate();

    const banners = [
        {
            bg: 'bg-[#232F3E]', // Top fade color
            img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1500&q=80', // Shopping bags
            color: 'from-[#232F3E]',
        },
        {
            bg: 'bg-[#153434]',
            img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1500&q=80', // Fashion
            color: 'from-[#153434]',
        },
        {
            bg: 'bg-[#2c3d4a]',
            img: 'https://images.unsplash.com/photo-1550009158-9effb6ba7326?w=1500&q=80', // Electronics
            color: 'from-[#2c3d4a]',
        },
    ];

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/products');
                setProducts(data);
                setLoading(false);
            } catch (error) {
                console.error(error);
                // Even on error, set some empty products or mock
                const mockProducts = [
                    { _id: 'mock1', name: 'Premium Wireless Noise Cancelling Headphones', price: 14999, image: 'https://m.media-amazon.com/images/I/61K5-0W1ZXL._SX679_.jpg', stock: 15, rating: 4.5, numReviews: 120, description: 'Industry leading noise cancellation with dual noise sensor technology. Next-level music with Edge-AI, co-developed with Sony Music Studios Tokyo. Up to 30-hour battery life with quick charging.' },
                    { _id: 'mock2', name: 'Ultra HD Smart TV 55"', price: 45999, image: 'https://m.media-amazon.com/images/I/71LfnkRgZ4L._AC_SY200_.jpg', stock: 8, rating: 4.2, numReviews: 85, description: '4K Ultra HD resolution for stunning clarity. Smart TV features with built-in streaming apps. Voice remote included.' },
                    { _id: 'mock3', name: 'Professional DSLR Camera', price: 85000, image: 'https://m.media-amazon.com/images/I/61OzvndwVTL._AC_SY200_.jpg', stock: 3, rating: 4.8, numReviews: 210, description: 'Capture stunning photos and videos with this professional-grade DSLR. Features a 24.2 MP sensor and 4K video capabilities.' },
                    { _id: 'mock4', name: 'Gaming Laptop RTX 4060', price: 95000, image: 'https://m.media-amazon.com/images/I/71sB838pZ3L._AC_SY200_.jpg', stock: 5, rating: 4.6, numReviews: 45, description: 'High-performance gaming laptop with RTX 4060 graphics, 16GB RAM, and 512GB NVMe SSD.' },
                    { _id: 'mock5', name: 'Smart Fitness Watch', price: 3999, image: 'https://m.media-amazon.com/images/I/61S9aVnRZtL._AC_SY200_.jpg', stock: 20, rating: 4.1, numReviews: 320, description: 'Track your health and fitness metrics with precision. Water resistant with 7-day battery life.' },
                    { _id: 'mock6', name: 'Bluetooth Soundbar', price: 8999, image: 'https://m.media-amazon.com/images/I/613kE-1aGwL._AC_SY200_.jpg', stock: 12, rating: 4.3, numReviews: 150, description: 'Cinematic sound experience for your living room with wireless subwoofer included.' },
                ];
                setProducts(mockProducts);
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentBanner((prev) => (prev + 1) % banners.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [banners.length]);

    const nextBanner = () => setCurrentBanner((prev) => (prev + 1) % banners.length);
    const prevBanner = () => setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);

    // Placeholder Data for 4-quadrant cards if no real products
    const quadrantCards = [
        {
            title: "Up to 70% off | Clearance store",
            items: [
                { title: "Home", img: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=400&q=80" },
                { title: "Clothing", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80" },
                { title: "Electronics", img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80" },
                { title: "Toys", img: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&q=80" },
            ],
            linkText: "See more"
        },
        {
            title: "Revamp your home in style",
            items: [
                { title: "Cushions", img: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&q=80" },
                { title: "Figurines", img: "https://images.unsplash.com/photo-1544413660-299165566b1f?w=400&q=80" },
                { title: "Lighting", img: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400&q=80" },
                { title: "Storage", img: "https://images.unsplash.com/photo-1595514535316-8608f5147814?w=400&q=80" },
            ],
            linkText: "Explore all"
        },
        {
            title: "Shop smartwatches & trackers",
            items: [
                { title: "Apple", img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&q=80" },
                { title: "Samsung", img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&q=80" },
                { title: "Garmin", img: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&q=80" },
                { title: "Fitbit", img: "https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?w=400&q=80" },
            ],
            linkText: "Shop all"
        },
        {
            title: "Sign in for your best experience",
            single: true,
            isAuthBox: true,
        },
        {
            title: "Appliances for your home",
            items: [
                { title: "Air conditioners", img: "https://images.unsplash.com/photo-1585338107529-13afcfaf0eeb?w=400&q=80" },
                { title: "Refrigerators", img: "https://images.unsplash.com/photo-1584568694244-1234cb349a37?w=400&q=80" },
                { title: "Microwaves", img: "https://images.unsplash.com/photo-1585659722983-39cb8eca8da3?w=400&q=80" },
                { title: "Washing machines", img: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=400&q=80" },
            ],
            linkText: "See more"
        },
        {
            title: "Starting ₹99 | Kids' clothing",
            single: true,
            singleImg: "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?w=800&q=80",
            linkText: "Shop now"
        },
        {
            title: "Up to 60% off | Professional tools",
            single: true,
            singleImg: "https://images.unsplash.com/photo-1581147036324-c15c2fac79c2?w=800&q=80",
            linkText: "See all tools"
        },
        {
            title: "Explore everyday essentials",
            items: [
                { title: "Cleaning", img: "https://images.unsplash.com/photo-1585862203986-a212260ff28c?w=400&q=80" },
                { title: "Groceries", img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80" },
                { title: "Pet care", img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&q=80" },
                { title: "Health", img: "https://images.unsplash.com/photo-1584308666744-24d5e4aee79d?w=400&q=80" },
            ],
            linkText: "See more"
        }
    ];

    const actualProducts = products.length > 0 ? products : []; // We use actual products for the horizontal scroller

    return (
        <div className="bg-[#E3E6E6] min-h-screen">

            {/* Hero Slider */}
            <div className="relative max-w-[1500px] mx-auto overflow-hidden bg-white">
                <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${currentBanner * 100}%)` }}>
                    {banners.map((banner, i) => (
                        <div key={i} className={`w-full flex-shrink-0 relative ${banner.bg}`}>
                            {/* Desktop wide banner */}
                            <img src={banner.img} alt={`Banner ${i}`} className="w-full h-auto object-cover object-top min-h-[300px]" style={{ maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)', WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)' }} />
                        </div>
                    ))}
                </div>

                {/* Banner Nav Arrows */}
                <button onClick={prevBanner} className="absolute left-0 top-1/4 w-12 h-64 bg-transparent hover:border-2 hover:border-white focus:outline-none flex items-center justify-center -translate-y-12">
                    <ChevronLeft className="w-10 h-10 text-[#333] drop-shadow-[0_0_2px_rgba(255,255,255,0.8)]" />
                </button>
                <button onClick={nextBanner} className="absolute right-0 top-1/4 w-12 h-64 bg-transparent hover:border-2 hover:border-white focus:outline-none flex items-center justify-center -translate-y-12">
                    <ChevronRight className="w-10 h-10 text-[#333] drop-shadow-[0_0_2px_rgba(255,255,255,0.8)]" />
                </button>
            </div>

            {/* Overlapping Quad Cards */}
            <div className="relative z-10 -mt-[120px] sm:-mt-[200px] lg:-mt-[350px] max-w-[1500px] mx-auto px-4 pb-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {quadrantCards.map((card, idx) => (
                        <div key={idx} className="bg-white p-4 pb-5 flex flex-col h-[420px]">
                            <h2 className="text-[21px] font-bold text-[#0F1111] mb-2.5 leading-tight">{card.title}</h2>

                            {/* Card Content body */}
                            <div className="flex-1 flex flex-col">
                                {card.isAuthBox ? (
                                    <div className="h-full flex flex-col items-center justify-center -mt-6">
                                        <Link to="/login" className="w-full bg-[#FFD814] text-center border border-[#FCD200] hover:bg-[#F7CA00] py-1.5 rounded-[8px] text-[13px] font-medium shadow-[0_2px_5px_0_rgba(213,217,217,.5)]">
                                            Sign in securely
                                        </Link>
                                    </div>
                                ) : card.single ? (
                                    <Link to="/" className="flex-1 overflow-hidden group">
                                        <div className="w-full h-full bg-gray-50 flex items-center justify-center p-2 mb-2">
                                            <img src={card.singleImg} alt={card.title} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                                        </div>
                                    </Link>
                                ) : (
                                    <div className="grid grid-cols-2 gap-x-3 gap-y-6 flex-1">
                                        {card.items.map((item, i) => (
                                            <Link key={i} to="/" className="flex flex-col group">
                                                <div className="bg-gray-50 flex items-center justify-center h-[115px] mb-1 p-2">
                                                    <img src={item.img} alt={item.title} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                                                </div>
                                                <span className="text-[12px] text-[#0F1111] font-medium line-clamp-1">{item.title}</span>
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Card Footer Link */}
                            {!card.isAuthBox && (
                                <Link to="/" className="text-[13px] text-[#007185] hover:text-[#C7511F] hover:underline mt-4">
                                    {card.linkText}
                                </Link>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Horizontal Product Scroller (e.g. "Today's Deals") */}
            <div className="max-w-[1500px] mx-auto px-4 pb-6">
                <div className="bg-white p-5 h-[340px]">
                    <div className="flex items-end gap-4 mb-4">
                        <h2 className="text-[21px] font-bold text-[#0F1111]">Today's Deals</h2>
                        <Link to="/" className="text-[14px] text-[#007185] hover:text-[#C7511F] hover:underline mb-0.5">See all deals</Link>
                    </div>

                    <div className="flex gap-4 overflow-x-auto custom-scrollbar pb-2">
                        {loading && products.length === 0 ? (
                            [...Array(6)].map((_, i) => (
                                <div key={i} className="flex-shrink-0 w-[200px]">
                                    <div className="w-full h-[200px] bg-gray-200 animate-shimmer mb-2"></div>
                                </div>
                            ))
                        ) : (
                            (actualProducts.length > 0 ? actualProducts : [...Array(8)]).map((p, i) => (
                                <Link key={i} to={p?._id ? `/product/${p._id}` : '/'} className="flex-shrink-0 w-[200px] group">
                                    <div className="bg-gray-50 w-full h-[200px] flex items-center justify-center p-4 mb-2">
                                        <img src={p?.image || 'https://m.media-amazon.com/images/I/51wZcwXwUcL._AC_SY200_.jpg'} alt={p?.name || 'Product'} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                                    </div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="bg-[#CC0C39] text-white text-[12px] font-bold px-1.5 py-1 rounded-sm">Up to 40% off</span>
                                        <span className="text-[#CC0C39] text-[12px] font-bold">Deal of the Day</span>
                                    </div>
                                    <p className="text-[14px] text-[#0F1111] line-clamp-1">{p?.name || 'Premium Product Selection'}</p>
                                </Link>
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* More Products Scroller */}
            <div className="max-w-[1500px] mx-auto px-4 pb-8">
                <div className="bg-white p-5">
                    <div className="flex items-center gap-4 mb-4">
                        <h2 className="text-[21px] font-bold text-[#0F1111]">Related to items you've viewed</h2>
                    </div>

                    <div className="flex gap-4 overflow-x-auto custom-scrollbar pb-2">
                        {(actualProducts.length > 0 ? actualProducts : [...Array(8)]).reverse().map((p, i) => (
                            <Link key={i} to={p?._id ? `/product/${p._id}` : '/'} className="flex-shrink-0 w-[160px] group">
                                <div className="w-full h-[160px] flex items-center justify-center p-2 mb-1">
                                    <img src={p?.image || 'https://m.media-amazon.com/images/I/61b7Lz2DfwL._AC_SY200_.jpg'} alt={p?.name || 'Product'} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                                </div>
                                <div className="text-[15px] font-normal text-[#007185] group-hover:text-[#C7511F] group-hover:underline line-clamp-3 mb-1">
                                    {p?.name || 'Amazon Basics High-Speed HDMI Cable'}
                                </div>
                                <div className="flex items-center text-[#FFA41C]">
                                    <Star className="w-4 h-4 fill-current" />
                                    <Star className="w-4 h-4 fill-current" />
                                    <Star className="w-4 h-4 fill-current" />
                                    <Star className="w-4 h-4 fill-current" />
                                    <Star className="w-4 h-4 fill-none" />
                                    <span className="text-[#007185] text-[12px] ml-1">45,123</span>
                                </div>
                                <div className="text-[17px] font-medium text-[#0F1111] line-clamp-1">
                                    <span className="text-[11px] align-top relative top-1 pr-0.5">₹</span>
                                    {p?.price?.toLocaleString('en-IN') || '459'}
                                    <span className="text-[11px] align-top relative top-1">00</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Home;
