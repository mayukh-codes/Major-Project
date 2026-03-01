import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, Package, Truck, Home, Download, Share2 } from 'lucide-react';

const PaymentSuccess = () => {
    const [searchParams] = useSearchParams();
    const orderId = searchParams.get('orderId');
    const [orderDetails, setOrderDetails] = useState(null);

    useEffect(() => {
        const lastOrder = JSON.parse(localStorage.getItem('lastOrder'));
        if (lastOrder) setOrderDetails(lastOrder);
    }, []);

    return (
        <div className="min-h-screen bg-amazon-bg py-8">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto">
                    {/* Success Header */}
                    <div className="bg-white rounded-sm border border-amazon-border p-8 mb-4 text-center animate-fade-in-up">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-amazon-green rounded-full mb-4">
                            <CheckCircle className="w-10 h-10 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-amazon-dark mb-2">
                            Order Placed, Thank You!
                        </h1>
                        <p className="text-gray-600">
                            Your order has been successfully placed and will be delivered soon.
                        </p>
                    </div>

                    {/* Order Details */}
                    <div className="bg-white rounded-sm border border-amazon-border p-6 mb-4 animate-fade-in">
                        <div className="flex items-center justify-between mb-4 pb-4 border-b border-amazon-border">
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Order ID</p>
                                <p className="text-base font-mono font-bold text-amazon-link">{orderId}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Order Date</p>
                                <p className="text-sm font-medium text-amazon-dark">
                                    {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                                </p>
                            </div>
                        </div>

                        {orderDetails && (
                            <>
                                <h3 className="font-bold text-base text-amazon-dark mb-3">Order Items</h3>
                                <div className="space-y-3 mb-4">
                                    {orderDetails.items.map((item, index) => (
                                        <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded border border-gray-100">
                                            <img src={item.image} alt={item.name} className="w-14 h-14 object-contain rounded" />
                                            <div className="flex-1">
                                                <p className="font-medium text-sm text-amazon-dark">{item.name}</p>
                                                <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                                            </div>
                                            <p className="font-bold text-sm">₹{(item.price * item.qty).toLocaleString('en-IN')}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="border-t border-amazon-border pt-3 mb-4">
                                    <div className="flex justify-between items-center">
                                        <span className="font-bold text-base">Total Amount</span>
                                        <span className="text-xl font-bold text-amazon-red">₹{orderDetails.total.toLocaleString('en-IN')}</span>
                                    </div>
                                </div>

                                <div className="bg-blue-50 border border-blue-200 rounded p-4">
                                    <h4 className="font-bold text-sm text-amazon-dark mb-1 flex items-center gap-1">
                                        <Truck className="w-4 h-4 text-amazon-blue" /> Delivery Address
                                    </h4>
                                    <p className="text-sm text-gray-700">
                                        {orderDetails.address.address}, {orderDetails.address.city}, {orderDetails.address.postalCode}, {orderDetails.address.country}
                                    </p>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Steps */}
                    <div className="grid grid-cols-3 gap-3 mb-6">
                        {[
                            { icon: Package, title: 'Processing', desc: 'Preparing items', color: 'text-blue-600' },
                            { icon: Truck, title: 'Shipping', desc: '2-3 business days', color: 'text-amazon-orange' },
                            { icon: CheckCircle, title: 'Delivered', desc: 'Enjoy your purchase!', color: 'text-amazon-green' },
                        ].map((step, i) => (
                            <div key={i} className="bg-white rounded-sm border border-amazon-border p-4 text-center">
                                <step.icon className={`w-8 h-8 mx-auto mb-2 ${step.color}`} />
                                <h4 className="font-bold text-sm text-amazon-dark">{step.title}</h4>
                                <p className="text-xs text-gray-500">{step.desc}</p>
                            </div>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <Link to="/" className="btn-amazon-yellow px-8 py-2.5 rounded text-sm font-bold text-center flex items-center justify-center gap-1">
                            <Home className="w-4 h-4" /> Continue Shopping
                        </Link>
                        <button className="border border-amazon-border bg-white px-6 py-2.5 rounded text-sm font-medium text-amazon-dark hover:bg-gray-50 transition-colors flex items-center justify-center gap-1">
                            <Download className="w-4 h-4" /> Download Receipt
                        </button>
                    </div>

                    <div className="text-center mt-6 text-sm text-gray-500">
                        <p>We've sent a confirmation email with your order details.</p>
                        <p className="mt-1">
                            Questions? <a href="mailto:support@shopmate.com" className="amazon-link">Contact support</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess;
