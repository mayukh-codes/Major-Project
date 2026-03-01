import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, Search, MapPin, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
    const [userInfo, setUserInfo] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [cartCount, setCartCount] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const user = localStorage.getItem('userInfo');
        if (user) setUserInfo(JSON.parse(user));

        const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
        setCartCount(cartItems.reduce((acc, item) => acc + Number(item.qty), 0));
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/?search=${searchQuery}`);
        } else {
            alert('Please enter a search term.');
        }
    };

    return (
        <header className="fixed top-0 w-full z-50">
            {/* Main Nav (Dark Navy) */}
            <div className="bg-[#131921] h-[60px] flex items-center px-4 gap-4 text-white">

                {/* Logo */}
                <Link to="/" className="nav-item-hover flex items-center pt-1">
                    <span className="text-2xl font-bold tracking-tight leading-none mb-1">
                        Shop<span className="text-[#FFA41C]">Mate</span><span className="text-sm font-normal">.in</span>
                    </span>
                </Link>

                {/* Delivery Location box */}
                <div className="nav-item-hover hidden lg:flex items-center gap-1 text-sm py-2 cursor-pointer" onClick={() => alert("Update location feature coming soon!")}>
                    <MapPin className="w-5 h-5 self-end mb-1 text-white" />
                    <div className="flex flex-col leading-tight pb-0.5">
                        <span className="text-[12px] text-[#CCCCCC]">Delivering to India</span>
                        <span className="font-bold text-[14px]">Update location</span>
                    </div>
                </div>

                {/* Search Bar */}
                <form onSubmit={handleSearch} className="flex-1 flex h-[40px] rounded-md overflow-hidden bg-white focus-within:ring-2 ring-[#F90]">
                    <div className="bg-[#E6E6E6] border-r border-[#CDCDCD] hover:bg-[#D4D4D4] text-[#555] text-xs px-2 flex items-center cursor-pointer transition-colors relative group">
                        <span className="mr-1">All</span>
                        <ChevronDown className="w-3 h-3" />
                        <select className="absolute inset-0 opacity-0 cursor-pointer">
                            <option>All Categories</option>
                            <option>Electronics</option>
                            <option>Fashion</option>
                        </select>
                    </div>
                    <input
                        type="text"
                        placeholder="Search ShopMate.in"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="flex-1 px-3 text-[#111] text-[15px] outline-none"
                    />
                    <button type="submit" className="bg-[#FEBD69] hover:bg-[#F3A847] w-[45px] flex items-center justify-center transition-colors">
                        <Search className="w-6 h-6 text-[#333]" />
                    </button>
                </form>

                {/* Account & Lists */}
                <Link to={userInfo ? "/profile" : "/login"} className="nav-item-hover hidden md:flex flex-col leading-tight">
                    <span className="text-[12px] text-white">Hello, {userInfo ? userInfo.name : 'sign in'}</span>
                    <div className="flex items-center text-[14px] font-bold">
                        Account & Lists
                        <ChevronDown className="w-3 h-3 ml-0.5 text-gray-400" />
                    </div>
                </Link>

                {/* Returns & Orders */}
                <Link to={userInfo ? "/orders" : "/login"} className="nav-item-hover hidden md:flex flex-col leading-tight">
                    <span className="text-[12px] text-white">Returns</span>
                    <span className="text-[14px] font-bold">& Orders</span>
                </Link>

                {/* Cart */}
                <Link to="/cart" className="nav-item-hover flex items-center relative">
                    <div className="relative">
                        <ShoppingCart className="w-9 h-9" />
                        <span className="absolute top-0 left-[14px] text-[#F08804] font-bold text-[16px] bg-[#131921] px-1 rounded-full">{cartCount}</span>
                    </div>
                    <span className="text-[14px] font-bold self-end mb-1 hidden sm:block">Cart</span>
                </Link>

            </div>

            {/* Secondary Nav (Lighter Navy) */}
            <div className="bg-[#232F3E] text-white text-[14px] h-[39px] flex items-center px-4 overflow-x-auto whitespace-nowrap gap-1">
                <button onClick={() => setIsOpen(true)} className="flex items-center gap-1 nav-item-hover font-bold px-2">
                    <Menu className="w-5 h-5" /> All
                </button>
                <Link to="/" className="nav-item-hover">Fresh</Link>
                <Link to="/" className="nav-item-hover">Amazon Pay</Link>
                <Link to="/" className="nav-item-hover">Gift Cards</Link>
                <Link to="/" className="nav-item-hover">Today's Deals</Link>
                <Link to="/" className="nav-item-hover">Sell</Link>
                <Link to="/" className="nav-item-hover">Customer Service</Link>
                <Link to="/" className="nav-item-hover">Electronics</Link>
            </div>

            {/* Mobile Sidebar Overlay */}
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex">
                    <div className="absolute inset-0 bg-black bg-opacity-80" onClick={() => setIsOpen(false)}></div>
                    <div className="relative w-[320px] max-w-[80%] bg-white h-full shadow-xl flex flex-col transform transition-transform duration-300">
                        {/* Sidebar Header */}
                        <Link to={userInfo ? "/profile" : "/login"} className="bg-[#232F3E] text-white p-4 flex items-center gap-3" onClick={() => setIsOpen(false)}>
                            <div className="w-8 h-8 rounded-full bg-gray-400 flex items-center justify-center">
                                <span className="font-bold">US</span>
                            </div>
                            <span className="text-xl font-bold tracking-wide">Hello, {userInfo ? userInfo.name : 'Sign in'}</span>
                        </Link>

                        {/* Sidebar Content */}
                        <div className="flex-1 overflow-y-auto">
                            <div className="p-4 border-b">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Trending</h3>
                                <div className="space-y-4">
                                    <Link to="/" className="block text-gray-700 hover:text-black hover:bg-gray-100 p-2 -mx-2 rounded" onClick={() => setIsOpen(false)}>Best Sellers</Link>
                                    <Link to="/" className="block text-gray-700 hover:text-black hover:bg-gray-100 p-2 -mx-2 rounded" onClick={() => setIsOpen(false)}>New Releases</Link>
                                </div>
                            </div>
                            <div className="p-4 border-b">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Shop by Category</h3>
                                <div className="space-y-4">
                                    <Link to="/" className="block text-gray-700 hover:text-black hover:bg-gray-100 p-2 -mx-2 rounded" onClick={() => setIsOpen(false)}>Mobiles, Computers</Link>
                                    <Link to="/" className="block text-gray-700 hover:text-black hover:bg-gray-100 p-2 -mx-2 rounded" onClick={() => setIsOpen(false)}>TV, Appliances, Electronics</Link>
                                    <Link to="/" className="block text-gray-700 hover:text-black hover:bg-gray-100 p-2 -mx-2 rounded" onClick={() => setIsOpen(false)}>Men's Fashion</Link>
                                    <Link to="/" className="block text-gray-700 hover:text-black hover:bg-gray-100 p-2 -mx-2 rounded" onClick={() => setIsOpen(false)}>Women's Fashion</Link>
                                </div>
                            </div>
                            <div className="p-4">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Help & Settings</h3>
                                <div className="space-y-4">
                                    <Link to={userInfo ? "/profile" : "/login"} className="block text-gray-700 hover:text-black hover:bg-gray-100 p-2 -mx-2 rounded" onClick={() => setIsOpen(false)}>Your Account</Link>
                                    <Link to="/" className="block text-gray-700 hover:text-black hover:bg-gray-100 p-2 -mx-2 rounded" onClick={() => setIsOpen(false)}>Customer Service</Link>
                                </div>
                            </div>
                        </div>

                        {/* Close Button */}
                        <button onClick={() => setIsOpen(false)} className="absolute top-3 -right-12 text-white p-2">
                            <svg className="w-8 h-8 font-bold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
