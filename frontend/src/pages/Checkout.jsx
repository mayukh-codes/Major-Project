import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Lock, Package, CheckCircle, Loader, Truck, Shield } from 'lucide-react';

const Checkout = () => {
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [country, setCountry] = useState('');
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [paymentStep, setPaymentStep] = useState('processing');
    const navigate = useNavigate();

    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const totalPrice = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);

    useEffect(() => {
        if (!userInfo) navigate('/login');
    }, [navigate, userInfo]);

    const submitHandler = async (e) => {
        e.preventDefault();
        setShowPaymentModal(true);
        setPaymentStep('processing');

        setTimeout(() => {
            setPaymentStep('success');
            const orderId = 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
            const orderDetails = {
                orderId, items: cartItems, total: totalPrice,
                address: { address, city, postalCode, country },
                date: new Date().toISOString(), user: userInfo.name
            };
            localStorage.setItem('lastOrder', JSON.stringify(orderDetails));
            setTimeout(() => {
                localStorage.removeItem('cartItems');
                navigate(`/payment/success?orderId=${orderId}`);
            }, 2000);
        }, 3000);
    };

    const steps = [
        { num: 1, label: 'Sign in', done: true },
        { num: 2, label: 'Shipping', done: false, active: true },
        { num: 3, label: 'Payment', done: false },
        { num: 4, label: 'Review', done: false },
    ];

    return (
        <>
            <div className="min-h-screen bg-amazon-bg py-6">
                <div className="container mx-auto px-4">
                    {/* Step Indicator */}
                    <div className="max-w-2xl mx-auto mb-6">
                        <div className="flex items-center justify-between">
                            {steps.map((step, i) => (
                                <div key={i} className="flex items-center">
                                    <div className="flex flex-col items-center">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 ${step.done ? 'bg-amazon-orange border-amazon-orange text-white' :
                                                step.active ? 'bg-white border-amazon-orange text-amazon-orange' :
                                                    'bg-white border-gray-300 text-gray-400'
                                            }`}>
                                            {step.done ? <CheckCircle className="w-4 h-4" /> : step.num}
                                        </div>
                                        <span className={`text-xs mt-1 ${step.active ? 'text-amazon-orange font-bold' : 'text-gray-500'}`}>
                                            {step.label}
                                        </span>
                                    </div>
                                    {i < steps.length - 1 && (
                                        <div className={`w-16 sm:w-24 h-0.5 mx-2 ${step.done ? 'bg-amazon-orange' : 'bg-gray-300'}`} />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <div className="grid md:grid-cols-3 gap-6">
                            {/* Shipping Form */}
                            <div className="md:col-span-2">
                                <div className="bg-white rounded-sm border border-amazon-border p-6">
                                    <h2 className="text-xl font-bold text-amazon-dark mb-1 flex items-center gap-2">
                                        <Truck className="w-5 h-5 text-amazon-blue" />
                                        Shipping Address
                                    </h2>
                                    <p className="text-sm text-gray-500 mb-5">Enter your delivery address</p>

                                    <form onSubmit={submitHandler} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-bold text-amazon-dark mb-1">Full Address</label>
                                            <input
                                                type="text" placeholder="House no., Street, Area"
                                                value={address} onChange={(e) => setAddress(e.target.value)}
                                                className="amazon-input" required
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-bold text-amazon-dark mb-1">City</label>
                                                <input
                                                    type="text" placeholder="Mumbai"
                                                    value={city} onChange={(e) => setCity(e.target.value)}
                                                    className="amazon-input" required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold text-amazon-dark mb-1">PIN Code</label>
                                                <input
                                                    type="text" placeholder="400001"
                                                    value={postalCode} onChange={(e) => setPostalCode(e.target.value)}
                                                    className="amazon-input" required
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-bold text-amazon-dark mb-1">Country</label>
                                            <input
                                                type="text" placeholder="India"
                                                value={country} onChange={(e) => setCountry(e.target.value)}
                                                className="amazon-input" required
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            className="w-full btn-amazon-yellow py-2.5 rounded text-sm font-bold flex items-center justify-center gap-2 mt-2"
                                        >
                                            <CreditCard className="w-4 h-4" />
                                            Place your order
                                        </button>

                                        <div className="flex items-center justify-center gap-1.5 text-xs text-gray-500">
                                            <Lock className="w-3 h-3" />
                                            <Shield className="w-3 h-3" />
                                            Secure checkout powered by ShopMate
                                        </div>
                                    </form>
                                </div>
                            </div>

                            {/* Order Summary */}
                            <div className="md:col-span-1">
                                <div className="bg-white rounded-sm border border-amazon-border p-5 sticky top-[110px]">
                                    <button type="button" onClick={() => document.querySelector('form')?.requestSubmit()} className="w-full btn-amazon-yellow py-2 rounded text-sm font-medium mb-3">
                                        Place your order
                                    </button>

                                    <p className="text-xs text-gray-500 mb-3 leading-relaxed">
                                        By placing your order, you agree to ShopMate's <span className="amazon-link">privacy notice</span> and <span className="amazon-link">conditions of use</span>.
                                    </p>

                                    <div className="border-t border-amazon-border pt-3">
                                        <h3 className="font-bold text-base text-amazon-dark mb-3">Order Summary</h3>

                                        <div className="space-y-2 mb-3">
                                            {cartItems.map((item, index) => (
                                                <div key={index} className="flex items-start gap-2 text-sm">
                                                    <img src={item.image} alt={item.name} className="w-12 h-12 object-contain rounded flex-shrink-0" />
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-xs text-amazon-dark line-clamp-1">{item.name}</p>
                                                        <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                                                    </div>
                                                    <p className="text-sm font-bold flex-shrink-0">₹{(item.price * item.qty).toLocaleString('en-IN')}</p>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="border-t border-amazon-border pt-2 space-y-1 text-sm">
                                            <div className="flex justify-between text-gray-600">
                                                <span>Items:</span>
                                                <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                                            </div>
                                            <div className="flex justify-between text-gray-600">
                                                <span>Delivery:</span>
                                                <span className="text-amazon-green font-medium">FREE</span>
                                            </div>
                                            <div className="flex justify-between font-bold text-lg text-amazon-dark pt-2 border-t border-amazon-border mt-2">
                                                <span>Order Total:</span>
                                                <span className="text-amazon-red">₹{totalPrice.toLocaleString('en-IN')}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Payment Processing Modal */}
            {showPaymentModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fade-in">
                    <div className="bg-white rounded-lg p-8 max-w-sm w-full mx-4 shadow-2xl animate-fade-in-up">
                        {paymentStep === 'processing' ? (
                            <div className="text-center">
                                <div className="w-16 h-16 mx-auto mb-4 bg-amazon-orange rounded-full flex items-center justify-center animate-pulse-glow">
                                    <Loader className="w-8 h-8 text-white animate-spin" />
                                </div>
                                <h3 className="text-xl font-bold text-amazon-dark mb-2">Processing Payment</h3>
                                <p className="text-gray-600 text-sm mb-4">Please wait while we securely process your payment...</p>
                                <div className="flex justify-center gap-1.5">
                                    <div className="w-2 h-2 bg-amazon-orange rounded-full animate-bounce"></div>
                                    <div className="w-2 h-2 bg-amazon-orange rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                    <div className="w-2 h-2 bg-amazon-orange rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center">
                                <div className="w-16 h-16 mx-auto mb-4 bg-amazon-green rounded-full flex items-center justify-center">
                                    <CheckCircle className="w-10 h-10 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-amazon-green mb-2">Payment Successful!</h3>
                                <p className="text-gray-600 text-sm">Redirecting to confirmation page...</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};

export default Checkout;
