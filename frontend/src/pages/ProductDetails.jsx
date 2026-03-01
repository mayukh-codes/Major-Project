import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, ShoppingCart, Truck, Shield, Heart, Star, Plus, Minus, Check, Package, ChevronRight, Zap } from 'lucide-react';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState({});
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);
    const [isZoomed, setIsZoomed] = useState(false);
    const [addedToCart, setAddedToCart] = useState(false);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProduct(data);
                setLoading(false);
            } catch (error) {
                console.error(error);
                const mockProducts = [
                    { _id: 'mock1', name: 'Premium Wireless Noise Cancelling Headphones', price: 14999, image: 'https://m.media-amazon.com/images/I/61K5-0W1ZXL._SX679_.jpg', stock: 15, rating: 4.5, numReviews: 120, description: 'Industry leading noise cancellation with dual noise sensor technology. Next-level music with Edge-AI, co-developed with Sony Music Studios Tokyo. Up to 30-hour battery life with quick charging.' },
                    { _id: 'mock2', name: 'Ultra HD Smart TV 55"', price: 45999, image: 'https://m.media-amazon.com/images/I/71LfnkRgZ4L._AC_SY200_.jpg', stock: 8, rating: 4.2, numReviews: 85, description: '4K Ultra HD resolution for stunning clarity. Smart TV features with built-in streaming apps. Voice remote included.' },
                    { _id: 'mock3', name: 'Professional DSLR Camera', price: 85000, image: 'https://m.media-amazon.com/images/I/61OzvndwVTL._AC_SY200_.jpg', stock: 3, rating: 4.8, numReviews: 210, description: 'Capture stunning photos and videos with this professional-grade DSLR. Features a 24.2 MP sensor and 4K video capabilities.' },
                    { _id: 'mock4', name: 'Gaming Laptop RTX 4060', price: 95000, image: 'https://m.media-amazon.com/images/I/71sB838pZ3L._AC_SY200_.jpg', stock: 5, rating: 4.6, numReviews: 45, description: 'High-performance gaming laptop with RTX 4060 graphics, 16GB RAM, and 512GB NVMe SSD.' },
                    { _id: 'mock5', name: 'Smart Fitness Watch', price: 3999, image: 'https://m.media-amazon.com/images/I/61S9aVnRZtL._AC_SY200_.jpg', stock: 20, rating: 4.1, numReviews: 320, description: 'Track your health and fitness metrics with precision. Water resistant with 7-day battery life.' },
                    { _id: 'mock6', name: 'Bluetooth Soundbar', price: 8999, image: 'https://m.media-amazon.com/images/I/613kE-1aGwL._AC_SY200_.jpg', stock: 12, rating: 4.3, numReviews: 150, description: 'Cinematic sound experience for your living room with wireless subwoofer included.' },
                ];
                const found = mockProducts.find(p => p._id === id);
                if (found) {
                    setProduct(found);
                } else {
                    setProduct({ _id: id, name: 'Premium Amazon Basics Product', price: 1999, image: 'https://m.media-amazon.com/images/I/61b7Lz2DfwL._AC_SY200_.jpg', stock: 50, rating: 4.0, numReviews: 500, description: 'High quality Amazon Basics everyday essential product.' });
                }
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const addToCartHandler = () => {
        const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
        const existingItem = cartItems.find((x) => x.product === product._id);
        if (existingItem) {
            existingItem.qty = Number(qty);
            const updatedCart = cartItems.map(x => x.product === existingItem.product ? existingItem : x);
            localStorage.setItem('cartItems', JSON.stringify(updatedCart));
        } else {
            cartItems.push({
                product: product._id, name: product.name, image: product.image,
                price: product.price, qty: Number(qty), stock: product.stock
            });
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
        }
        setAddedToCart(true);
        setTimeout(() => { window.location.href = '/cart'; }, 1500);
    };

    const buyNowHandler = () => {
        const cartItems = [{
            product: product._id, name: product.name, image: product.image,
            price: product.price, qty: Number(qty), stock: product.stock
        }];
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        window.location.href = '/checkout';
    };

    const incrementQty = () => { if (qty < product.stock) setQty(qty + 1); };
    const decrementQty = () => { if (qty > 1) setQty(qty - 1); };

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePos({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
    };

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8 bg-amazon-bg min-h-screen">
                <div className="animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-64 mb-6"></div>
                    <div className="bg-white rounded-sm border border-amazon-border p-6">
                        <div className="grid md:grid-cols-12 gap-6">
                            <div className="md:col-span-5 h-96 bg-gray-200 rounded"></div>
                            <div className="md:col-span-4 space-y-3">
                                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                                <div className="h-6 bg-gray-200 rounded w-1/3"></div>
                                <div className="h-20 bg-gray-200 rounded"></div>
                            </div>
                            <div className="md:col-span-3 h-72 bg-gray-200 rounded"></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    const images = [product.image, product.image, product.image];
    const originalPrice = Math.round(product.price * 1.4);
    const discount = Math.round(((originalPrice - product.price) / originalPrice) * 100);

    return (
        <div className="min-h-screen bg-amazon-bg">
            <div className="container mx-auto px-4 py-4">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-1 text-sm text-amazon-link mb-4">
                    <Link to="/" className="hover:text-amazon-linkHover hover:underline">Home</Link>
                    <ChevronRight className="w-3 h-3 text-gray-400" />
                    <Link to="/" className="hover:text-amazon-linkHover hover:underline">Products</Link>
                    <ChevronRight className="w-3 h-3 text-gray-400" />
                    <span className="text-gray-600 truncate max-w-xs">{product.name}</span>
                </nav>

                <div className="bg-white rounded-sm border border-amazon-border">
                    <div className="grid md:grid-cols-12 gap-0">
                        {/* Left: Image Gallery */}
                        <div className="md:col-span-5 p-6 border-r border-amazon-border">
                            <div className="flex gap-3">
                                {/* Thumbnails */}
                                <div className="flex flex-col gap-2 flex-shrink-0">
                                    {images.map((img, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedImage(index)}
                                            className={`w-14 h-14 rounded border-2 overflow-hidden transition-all ${selectedImage === index ? 'border-amazon-orange shadow-sm' : 'border-gray-200 hover:border-amazon-link'
                                                }`}
                                        >
                                            <img src={img} alt={`${product.name} ${index + 1}`} className="w-full h-full object-contain p-1 bg-white" />
                                        </button>
                                    ))}
                                </div>

                                {/* Main Image */}
                                <div
                                    className="flex-1 relative bg-white flex items-center justify-center cursor-crosshair overflow-hidden rounded"
                                    onMouseEnter={() => setIsZoomed(true)}
                                    onMouseLeave={() => setIsZoomed(false)}
                                    onMouseMove={handleMouseMove}
                                >
                                    <img
                                        src={images[selectedImage]}
                                        alt={product.name}
                                        className={`max-w-full max-h-[450px] object-contain transition-transform duration-300 ${isZoomed ? 'scale-150' : 'scale-100'
                                            }`}
                                        style={isZoomed ? { transformOrigin: `${mousePos.x}% ${mousePos.y}%` } : {}}
                                    />
                                    {product.stock > 0 && product.stock < 5 && (
                                        <div className="absolute top-2 left-2 bg-amazon-red text-white text-xs font-bold px-2 py-1 rounded">
                                            Only {product.stock} left in stock
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Center: Product Info */}
                        <div className="md:col-span-4 p-6 border-r border-amazon-border">
                            <h1 className="text-xl font-medium text-amazon-dark mb-2 leading-snug">
                                {product.name}
                            </h1>

                            {/* Rating */}
                            <div className="flex items-center gap-2 mb-3 pb-3 border-b border-amazon-border">
                                <div className="flex items-center gap-0.5">
                                    <span className="text-sm text-amazon-link font-medium">4.8</span>
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-[#FFA41C] text-[#FFA41C]" />
                                    ))}
                                </div>
                                <span className="text-sm text-amazon-link hover:text-amazon-linkHover cursor-pointer">127 ratings</span>
                            </div>

                            {/* Price */}
                            <div className="mb-4 pb-4 border-b border-amazon-border">
                                {discount > 0 && (
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="bg-amazon-red text-white text-sm font-bold px-2 py-0.5 rounded">
                                            -{discount}%
                                        </span>
                                        <span className="text-3xl font-bold text-amazon-dark">
                                            <span className="text-sm align-top">₹</span>{product.price.toLocaleString('en-IN')}
                                        </span>
                                    </div>
                                )}
                                <div className="text-sm text-gray-600">
                                    M.R.P.: <span className="line-through">₹{originalPrice.toLocaleString('en-IN')}</span>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Inclusive of all taxes</p>
                            </div>

                            {/* Features */}
                            <div className="mb-4 pb-4 border-b border-amazon-border">
                                <h3 className="font-bold text-sm text-amazon-dark mb-2">About this item</h3>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    {product.description}
                                </p>
                            </div>

                            {/* Info Grid */}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="flex items-center gap-2 text-sm">
                                    <Truck className="w-4 h-4 text-amazon-blue" />
                                    <span className="text-gray-700">Free Delivery</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Shield className="w-4 h-4 text-amazon-blue" />
                                    <span className="text-gray-700">Secure Payment</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Package className="w-4 h-4 text-amazon-blue" />
                                    <span className="text-gray-700">Easy Returns</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Star className="w-4 h-4 text-amazon-blue" />
                                    <span className="text-gray-700">Top Quality</span>
                                </div>
                            </div>
                        </div>

                        {/* Right: Buy Box */}
                        <div className="md:col-span-3 p-5">
                            <div className="border border-amazon-border rounded-lg p-4 sticky top-[110px]">
                                <div className="text-2xl font-bold text-amazon-dark mb-1">
                                    <span className="text-sm align-top">₹</span>{product.price.toLocaleString('en-IN')}
                                </div>

                                <p className="text-xs text-gray-500 mb-3">
                                    FREE delivery <span className="font-bold text-amazon-dark">Tomorrow</span>
                                </p>

                                {product.stock > 0 ? (
                                    <>
                                        <p className="text-lg font-medium text-amazon-green mb-3">In Stock</p>

                                        {/* Quantity */}
                                        <div className="mb-3">
                                            <label className="text-xs text-gray-600 mb-1 block">Quantity:</label>
                                            <div className="flex items-center border border-amazon-border rounded overflow-hidden w-fit">
                                                <button onClick={decrementQty} disabled={qty <= 1} className="px-3 py-1.5 hover:bg-gray-100 transition-colors disabled:opacity-50">
                                                    <Minus className="w-3 h-3" />
                                                </button>
                                                <span className="px-4 py-1.5 font-medium text-sm border-x border-amazon-border bg-gray-50 min-w-[40px] text-center">
                                                    {qty}
                                                </span>
                                                <button onClick={incrementQty} disabled={qty >= product.stock} className="px-3 py-1.5 hover:bg-gray-100 transition-colors disabled:opacity-50">
                                                    <Plus className="w-3 h-3" />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Add to Cart */}
                                        <button
                                            onClick={addToCartHandler}
                                            disabled={addedToCart}
                                            className={`w-full py-2 rounded-full text-sm font-medium mb-2 transition-all ${addedToCart
                                                ? 'bg-green-100 text-green-700 border border-green-300'
                                                : 'btn-amazon-yellow'
                                                }`}
                                        >
                                            {addedToCart ? (
                                                <span className="flex items-center justify-center gap-1"><Check className="w-4 h-4" /> Added to Cart!</span>
                                            ) : (
                                                <span className="flex items-center justify-center gap-1"><ShoppingCart className="w-4 h-4" /> Add to Cart</span>
                                            )}
                                        </button>

                                        {/* Buy Now */}
                                        <button
                                            onClick={buyNowHandler}
                                            className="w-full btn-amazon-orange py-2 rounded-full text-sm font-medium mb-3"
                                        >
                                            <span className="flex items-center justify-center gap-1"><Zap className="w-4 h-4" /> Buy Now</span>
                                        </button>
                                    </>
                                ) : (
                                    <p className="text-lg font-medium text-amazon-red mb-3">Currently Unavailable</p>
                                )}

                                {/* Wishlist */}
                                <button className="w-full flex items-center justify-center gap-1 py-2 border border-amazon-border rounded-full text-sm text-amazon-dark hover:bg-gray-50 transition-colors">
                                    <Heart className="w-4 h-4" /> Add to Wishlist
                                </button>

                                <div className="mt-4 pt-3 border-t border-amazon-border text-xs text-gray-500 space-y-1">
                                    <p><span className="text-gray-700">Ships from</span> ShopMate.in</p>
                                    <p><span className="text-gray-700">Sold by</span> ShopMate.in</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
