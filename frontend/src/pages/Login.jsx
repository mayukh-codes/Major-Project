import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { LogIn, AlertCircle } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const submitHandler = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const { data } = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate('/');
            window.location.reload();
        } catch (error) {
            setError(error.response?.data?.message || error.message || 'Login failed. Please try again.');
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center pt-6 pb-12">
            {/* Logo */}
            <Link to="/" className="mb-6">
                <span className="text-3xl font-bold text-amazon-dark tracking-tight">
                    Shop<span className="text-amazon-orange">Mate</span>
                </span>
                <span className="text-amazon-orange text-sm">.in</span>
            </Link>

            {/* Login Box */}
            <div className="w-full max-w-[350px] border border-gray-300 rounded-lg p-6 mb-4">
                <h1 className="text-2xl font-medium text-amazon-dark mb-4">Sign in</h1>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-red-700">{error}</p>
                    </div>
                )}

                <form onSubmit={submitHandler} className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-amazon-dark mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="amazon-input"
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-amazon-dark mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="amazon-input"
                            placeholder="At least 6 characters"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-amazon-yellow py-2 rounded text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <div className="w-4 h-4 border-2 border-amazon-dark border-t-transparent rounded-full animate-spin"></div>
                                Signing in...
                            </span>
                        ) : 'Sign in'}
                    </button>
                </form>

                <p className="text-xs text-gray-600 mt-4 leading-relaxed">
                    By continuing, you agree to ShopMate's <span className="amazon-link">Conditions of Use</span> and <span className="amazon-link">Privacy Notice</span>.
                </p>
            </div>

            {/* Divider */}
            <div className="w-full max-w-[350px] flex items-center gap-3 mb-4">
                <div className="flex-1 h-px bg-gray-300"></div>
                <span className="text-xs text-gray-500">New to ShopMate?</span>
                <div className="flex-1 h-px bg-gray-300"></div>
            </div>

            {/* Create Account */}
            <Link
                to="/signup"
                className="w-full max-w-[350px] block text-center py-2 border border-gray-300 rounded text-sm font-medium text-amazon-dark hover:bg-gray-50 transition-colors shadow-sm"
            >
                Create your ShopMate account
            </Link>
        </div>
    );
};

export default Login;
