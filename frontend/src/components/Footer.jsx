import { Facebook, Twitter, Instagram, Mail, MapPin, Phone, Heart, Globe, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <footer className="mt-0">
            {/* Back to Top */}
            <button
                onClick={scrollToTop}
                className="w-full bg-amazon-lightBlue hover:bg-[#485769] text-white text-sm py-3.5 transition-colors"
            >
                Back to top
            </button>

            {/* Main Footer */}
            <div className="bg-amazon-blue text-white">
                <div className="container mx-auto px-4 py-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {/* Column 1 */}
                        <div>
                            <h4 className="font-bold text-base mb-3">Get to Know Us</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="text-sm text-gray-300 hover:text-white hover:underline transition-colors">About ShopMate</a></li>
                                <li><a href="#" className="text-sm text-gray-300 hover:text-white hover:underline transition-colors">Careers</a></li>
                                <li><a href="#" className="text-sm text-gray-300 hover:text-white hover:underline transition-colors">Press Releases</a></li>
                                <li><a href="#" className="text-sm text-gray-300 hover:text-white hover:underline transition-colors">ShopMate Science</a></li>
                            </ul>
                        </div>

                        {/* Column 2 */}
                        <div>
                            <h4 className="font-bold text-base mb-3">Make Money with Us</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="text-sm text-gray-300 hover:text-white hover:underline transition-colors">Sell on ShopMate</a></li>
                                <li><a href="#" className="text-sm text-gray-300 hover:text-white hover:underline transition-colors">Become an Affiliate</a></li>
                                <li><a href="#" className="text-sm text-gray-300 hover:text-white hover:underline transition-colors">Advertise Products</a></li>
                                <li><a href="#" className="text-sm text-gray-300 hover:text-white hover:underline transition-colors">Self-Publish</a></li>
                            </ul>
                        </div>

                        {/* Column 3 */}
                        <div>
                            <h4 className="font-bold text-base mb-3">ShopMate Pay</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="text-sm text-gray-300 hover:text-white hover:underline transition-colors">ShopMate Pay UPI</a></li>
                                <li><a href="#" className="text-sm text-gray-300 hover:text-white hover:underline transition-colors">Gift Cards</a></li>
                                <li><a href="#" className="text-sm text-gray-300 hover:text-white hover:underline transition-colors">ShopMate Rewards</a></li>
                                <li><a href="#" className="text-sm text-gray-300 hover:text-white hover:underline transition-colors">EMI Options</a></li>
                            </ul>
                        </div>

                        {/* Column 4 */}
                        <div>
                            <h4 className="font-bold text-base mb-3">Let Us Help You</h4>
                            <ul className="space-y-2">
                                <li><Link to="/login" className="text-sm text-gray-300 hover:text-white hover:underline transition-colors">Your Account</Link></li>
                                <li><Link to="/cart" className="text-sm text-gray-300 hover:text-white hover:underline transition-colors">Shopping Cart</Link></li>
                                <li><a href="#" className="text-sm text-gray-300 hover:text-white hover:underline transition-colors">Returns Centre</a></li>
                                <li><a href="#" className="text-sm text-gray-300 hover:text-white hover:underline transition-colors">Help</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-amazon-navy text-white border-t border-gray-700">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                        {/* Logo */}
                        <Link to="/" className="flex items-center">
                            <span className="text-xl font-bold">
                                Shop<span className="text-amazon-orange">Mate</span>
                            </span>
                            <span className="text-amazon-orange text-xs">.in</span>
                        </Link>

                        {/* Language */}
                        <div className="flex items-center gap-1 text-sm border border-gray-600 rounded px-3 py-1 cursor-pointer hover:border-gray-400 transition-colors">
                            <Globe className="w-4 h-4" />
                            <span>English</span>
                        </div>

                        {/* Social */}
                        <div className="flex items-center gap-3">
                            <a href="#" className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                                <Instagram className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    <div className="text-center mt-4 text-xs text-gray-500">
                        <p>© {currentYear} ShopMate.in. All rights reserved.</p>
                        <p className="mt-1 flex items-center justify-center">
                            Made with <Heart className="w-3 h-3 mx-1 text-red-500 fill-current" /> by Manoj Balu
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
