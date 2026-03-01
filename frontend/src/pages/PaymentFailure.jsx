import { Link } from 'react-router-dom';
import { XCircle, RefreshCw, Home } from 'lucide-react';

const PaymentFailure = () => {
    return (
        <div className="min-h-screen bg-amazon-bg flex items-center justify-center">
            <div className="max-w-md w-full mx-4">
                <div className="bg-white rounded-sm border border-amazon-border p-8 text-center animate-fade-in-up">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                        <XCircle className="w-10 h-10 text-amazon-red" />
                    </div>
                    <h1 className="text-2xl font-bold text-amazon-dark mb-2">Payment Failed</h1>
                    <p className="text-gray-600 text-sm mb-6">
                        Something went wrong with the transaction. Please try again or contact support.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <Link
                            to="/checkout"
                            className="btn-amazon-yellow px-6 py-2 rounded text-sm font-bold flex items-center justify-center gap-1"
                        >
                            <RefreshCw className="w-4 h-4" /> Try Again
                        </Link>
                        <Link
                            to="/"
                            className="border border-amazon-border px-6 py-2 rounded text-sm font-medium text-amazon-dark hover:bg-gray-50 transition-colors flex items-center justify-center gap-1"
                        >
                            <Home className="w-4 h-4" /> Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentFailure;
