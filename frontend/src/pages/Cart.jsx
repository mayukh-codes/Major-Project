import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingCart, Minus, Plus } from 'lucide-react';

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem('cartItems')) || [];
        setCartItems(items);
    }, []);

    const removeFromCartHandler = (id) => {
        const updatedCart = cartItems.filter((x) => x.product !== id);
        setCartItems(updatedCart);
        localStorage.setItem('cartItems', JSON.stringify(updatedCart));
        window.location.reload();
    };

    const checkoutHandler = () => {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        if (!userInfo) {
            navigate('/login');
        } else {
            navigate('/checkout');
        }
    };

    const updateQty = (id, newQty) => {
        const updatedCart = cartItems.map(item =>
            item.product === id ? { ...item, qty: Number(newQty) } : item
        );
        setCartItems(updatedCart);
        localStorage.setItem('cartItems', JSON.stringify(updatedCart));
    };

    const totalItems = cartItems.reduce((acc, item) => acc + Number(item.qty), 0);
    const total = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-amazon-bg">
                <div className="container mx-auto px-4 py-8">
                    <div className="bg-white rounded-sm border border-amazon-border p-12 text-center">
                        <div className="mb-4">
                            <ShoppingCart className="w-20 h-20 text-gray-300 mx-auto" />
                        </div>
                        <h2 className="text-2xl font-bold mb-2 text-amazon-dark">Your ShopMate Cart is Empty</h2>
                        <p className="text-gray-500 mb-6">Your shopping cart is waiting. Give it purpose — fill it with groceries, clothing, electronics, and more.</p>
                        <Link
                            to="/"
                            className="btn-amazon-yellow inline-block px-8 py-2.5 rounded-full text-sm font-bold"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-amazon-bg">
            <div className="container mx-auto px-4 py-6 animate-fade-in">
                <div className="lg:flex gap-6">
                    {/* Cart Items */}
                    <div className="lg:flex-1">
                        <div className="bg-white rounded-sm border border-amazon-border p-6 mb-4">
                            <h1 className="text-2xl font-bold text-amazon-dark pb-4 border-b border-amazon-border">
                                Shopping Cart
                            </h1>
                            <p className="text-right text-sm text-gray-500 mt-2 mb-4">Price</p>

                            {cartItems.map((item) => (
                                <div key={item.product} className="flex gap-4 py-5 border-b border-amazon-border">
                                    {/* Image */}
                                    <Link to={`/product/${item.product}`} className="flex-shrink-0">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-[180px] h-[180px] object-contain bg-gray-50 rounded p-2"
                                        />
                                    </Link>

                                    {/* Details */}
                                    <div className="flex-1">
                                        <Link to={`/product/${item.product}`}>
                                            <h3 className="text-base font-medium text-amazon-dark hover:text-amazon-link transition-colors mb-1 line-clamp-2">
                                                {item.name}
                                            </h3>
                                        </Link>
                                        <p className="text-xs text-amazon-green font-bold mb-2">In Stock</p>
                                        <p className="text-xs text-gray-500 mb-3">FREE Delivery by ShopMate</p>

                                        {/* Quantity & Actions */}
                                        <div className="flex items-center gap-3 flex-wrap">
                                            <div className="flex items-center border border-amazon-border rounded overflow-hidden">
                                                <button
                                                    onClick={() => updateQty(item.product, Math.max(1, item.qty - 1))}
                                                    className="px-2.5 py-1 hover:bg-gray-100 transition-colors"
                                                >
                                                    <Minus className="w-3 h-3" />
                                                </button>
                                                <span className="px-3 py-1 font-medium text-sm border-x border-amazon-border bg-gray-50 min-w-[35px] text-center">
                                                    {item.qty}
                                                </span>
                                                <button
                                                    onClick={() => updateQty(item.product, Math.min(item.stock, item.qty + 1))}
                                                    className="px-2.5 py-1 hover:bg-gray-100 transition-colors"
                                                >
                                                    <Plus className="w-3 h-3" />
                                                </button>
                                            </div>

                                            <span className="text-gray-300">|</span>

                                            <button
                                                onClick={() => removeFromCartHandler(item.product)}
                                                className="text-sm text-amazon-link hover:text-amazon-linkHover hover:underline transition-colors"
                                            >
                                                Delete
                                            </button>

                                            <span className="text-gray-300">|</span>

                                            <button
                                                onClick={() => {
                                                    alert('Item saved for later!');
                                                    removeFromCartHandler(item.product);
                                                }}
                                                className="text-sm text-amazon-link hover:text-amazon-linkHover hover:underline transition-colors"
                                            >
                                                Save for later
                                            </button>
                                        </div>
                                    </div>

                                    {/* Price */}
                                    <div className="text-right flex-shrink-0">
                                        <span className="text-lg font-bold text-amazon-dark">
                                            ₹{item.price.toLocaleString('en-IN')}
                                        </span>
                                    </div>
                                </div>
                            ))}

                            <div className="text-right pt-4">
                                <span className="text-lg text-amazon-dark">
                                    Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'}):
                                    <span className="font-bold ml-1">₹{total.toLocaleString('en-IN')}</span>
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Order Summary */}
                    <div className="lg:w-[300px]">
                        <div className="bg-white rounded-sm border border-amazon-border p-5 sticky top-[110px]">
                            <div className="text-sm text-amazon-green mb-2 flex items-center gap-1">
                                <span className="text-base">✓</span>
                                Your order is eligible for FREE Delivery
                            </div>

                            <p className="text-base text-amazon-dark mb-4">
                                Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'}):
                                <span className="font-bold ml-1">₹{total.toLocaleString('en-IN')}</span>
                            </p>

                            <button
                                onClick={checkoutHandler}
                                className="w-full btn-amazon-yellow py-2 rounded-full text-sm font-medium mb-3"
                            >
                                Proceed to Buy
                            </button>

                            <div className="border-t border-amazon-border pt-3 mt-3">
                                <div className="flex justify-between text-sm text-gray-600 mb-1">
                                    <span>Subtotal</span>
                                    <span>₹{total.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-600 mb-1">
                                    <span>Shipping</span>
                                    <span className="text-amazon-green font-medium">FREE</span>
                                </div>
                                <div className="flex justify-between text-base font-bold text-amazon-dark pt-2 border-t border-amazon-border mt-2">
                                    <span>Total</span>
                                    <span>₹{total.toLocaleString('en-IN')}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
