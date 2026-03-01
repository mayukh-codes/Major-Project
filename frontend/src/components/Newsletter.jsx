import { useState } from 'react';
import { Mail, Send, CheckCircle } from 'lucide-react';

const Newsletter = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle');

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('loading');
        setTimeout(() => {
            setStatus('success');
            setEmail('');
            setTimeout(() => setStatus('idle'), 3000);
        }, 1500);
    };

    return (
        <section className="container mx-auto px-4 mb-8">
            <div className="bg-amazon-blue rounded-sm overflow-hidden">
                <div className="py-10 px-6 text-center">
                    <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">
                        Stay Updated with Exclusive Offers
                    </h2>
                    <p className="text-gray-300 mb-6 text-sm">
                        Subscribe to our newsletter and get ₹500 off your first order!
                    </p>

                    <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                disabled={status === 'success'}
                                className="flex-1 px-4 py-2.5 rounded text-sm outline-none border-2 border-transparent focus:border-amazon-orange disabled:opacity-50"
                            />
                            <button
                                type="submit"
                                disabled={status === 'loading' || status === 'success'}
                                className="btn-amazon-yellow px-6 py-2.5 rounded flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-bold"
                            >
                                {status === 'success' ? (
                                    <><CheckCircle className="w-4 h-4" />Done!</>
                                ) : status === 'loading' ? (
                                    <><div className="w-4 h-4 border-2 border-amazon-dark border-t-transparent rounded-full animate-spin"></div>...</>
                                ) : (
                                    <><Send className="w-4 h-4" />Subscribe</>
                                )}
                            </button>
                        </div>
                        <p className="text-xs text-gray-400 mt-3">
                            We respect your privacy. Unsubscribe at any time.
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
