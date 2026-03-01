import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AlertCircle } from 'lucide-react';

const Signup = () => {
    const [name, setName] = useState('');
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
            const { data } = await axios.post('http://localhost:5000/api/auth/signup', { name, email, password });
            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate('/');
            window.location.reload();
        } catch (error) {
            setError(error.response?.data?.message || error.message || 'Registration failed. Please try again.');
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

            {/* Signup Box */}
            <div className="w-full max-w-[350px] border border-gray-300 rounded-lg p-6 mb-4">
                <h1 className="text-2xl font-medium text-amazon-dark mb-4">Create account</h1>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-red-700">{error}</p>
                    </div>
                )}

                <form onSubmit={submitHandler} className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-amazon-dark mb-1">
                            Your name
                        </label>
                        <input
                            type="text"
                            placeholder="First and last name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="amazon-input"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-amazon-dark mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="amazon-input"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-amazon-dark mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="At least 6 characters"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="amazon-input"
                            required
                            minLength="6"
                        />
                        <p className="text-xs text-gray-500 mt-1 flex items-start gap-1">
                            <span className="text-blue-500">ⓘ</span>
                            Passwords must be at least 6 characters.
                        </p>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-amazon-yellow py-2 rounded text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <div className="w-4 h-4 border-2 border-amazon-dark border-t-transparent rounded-full animate-spin"></div>
                                Creating account...
                            </span>
                        ) : 'Create your ShopMate account'}
                    </button>
                </form>

                <p className="text-xs text-gray-600 mt-4 leading-relaxed">
                    By creating an account, you agree to ShopMate's <span className="amazon-link">Conditions of Use</span> and <span className="amazon-link">Privacy Notice</span>.
                </p>

                <div className="border-t border-gray-200 mt-4 pt-4">
                    <p className="text-sm text-amazon-dark">
                        Already have an account?{' '}
                        <Link to="/login" className="amazon-link font-medium">
                            Sign in →
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
