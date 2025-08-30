import React, { useContext, useState } from 'react';
import {
  Menu, X, Search, ShoppingCart, User,
  LogIn, LogOut, Phone, Info, Home, Package, Loader2
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { authdatacontext } from '../context/authcontext';
import { userdatacontext } from '../context/usercontext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const navigator = useNavigate();
  const { serverurl } = useContext(authdatacontext);
  const { userdetail } = useContext(userdatacontext);

  // Toggle functions with improved focus management
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    setIsUserMenuOpen(false);
  };
  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
    setIsSearchOpen(false);
  };

  // Enhanced logout with loading state
  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await axios.get(`${serverurl}/api/user/logout`, { withCredentials: true });
      toast.success('Logged out successfully!', {
        style: {
          borderRadius: '8px',
          background: '#f0f9ff',
          color: '#0369a1',
          border: '1px solid #7dd3fc',
        },
      });
      navigator('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Logout failed. Try again.');
    } finally {
      setIsLoggingOut(false);
      setIsUserMenuOpen(false);
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 w-full font-poppins">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link 
          to="/" 
          className="flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-lg p-1"
          aria-label="Home"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-lg">F</span>
          </div>
          <span className="text-2xl font-extrabold bg-gradient-to-r from-rose-500 font-lobster to-indigo-600 text-transparent bg-clip-text">
            Foama
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8 font-medium text-gray-700">
          <NavLink to="/" icon={<Home size={18} />}>Home</NavLink>
          <NavLink to="/about" icon={<Info size={18} />}>About</NavLink>
          <NavLink to="/collection" icon={<Package size={18} />}>Collection</NavLink>
        </div>

        {/* Desktop Icons */}
        <div className="hidden md:flex items-center space-x-4">
          <IconButton onClick={toggleSearch} aria-label="Search">
            <Search size={22} />
          </IconButton>
          
          {/* Show Cart only if logged in */}
          {userdetail && (
            <IconButton 
              onClick={() => navigator('/cart')} 
              aria-label="Cart"
              badge={userdetail?.cart?.length || 0}
            >
              <ShoppingCart size={22} />
            </IconButton>
          )}

          {/* User dropdown toggle */}
          <div className="relative">
            <IconButton 
              onClick={toggleUserMenu} 
              aria-label="User menu"
              aria-expanded={isUserMenuOpen}
            >
              {userdetail ? (
                // Show user avatar/initial if logged in
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-medium">
                  {userdetail.name?.charAt(0) || <User size={18} />}
                </div>
              ) : (
                <User size={22} />
              )}
            </IconButton>

            {/* User dropdown */}
            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-md border z-50">
                <UserDropdown 
                  userdetail={userdetail} 
                  onLogout={handleLogout} 
                  isLoggingOut={isLoggingOut}
                  onNavigate={(path) => {
                    navigator(path);
                    setIsUserMenuOpen(false);
                  }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden">
          <IconButton 
            onClick={toggleMenu} 
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </IconButton>
        </div>
      </div>

      {/* Mobile Menu */}
      <MobileMenu 
        isOpen={isMenuOpen} 
        userdetail={userdetail} 
        onLogout={handleLogout} 
        isLoggingOut={isLoggingOut}
        onNavigate={(path) => {
          navigator(path);
          setIsMenuOpen(false);
        }}
      />

      {/* Search Bar */}
      <SearchBar isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Mobile Bottom Nav (always visible) */}
      <MobileBottomNav userdetail={userdetail} />
    </nav>
  );
};

// Reusable Components (extracted for cleaner code)
const NavLink = ({ to, icon, children }) => (
  <Link
    to={to}
    className="flex items-center space-x-1 hover:text-indigo-600 transition-colors p-1 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
  >
    {icon}
    <span>{children}</span>
  </Link>
);

const IconButton = ({ onClick, children, ariaLabel, ariaExpanded, badge }) => (
  <button
    onClick={onClick}
    className="p-1.5 rounded-full hover:bg-indigo-50 text-gray-700 relative focus:outline-none focus:ring-2 focus:ring-indigo-500"
    aria-label={ariaLabel}
    aria-expanded={ariaExpanded}
  >
    {children}
    {badge > 0 && (
      <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
        {badge}
      </span>
    )}
  </button>
);

const UserDropdown = ({ userdetail, onLogout, isLoggingOut, onNavigate }) => (
  <ul className="py-1 text-gray-700">
    {!userdetail ? (
      <>
        <DropdownItem onClick={() => onNavigate('/login')} icon={<LogIn size={16} />}>
          Login
        </DropdownItem>
        <DropdownItem onClick={() => onNavigate('/register')} icon={<LogIn size={16} />}>
          Register
        </DropdownItem>
      </>
    ) : (
      <>
        <DropdownItem onClick={() => onNavigate('/profile')} icon={<User size={16} />}>
          Profile
        </DropdownItem>
        <DropdownItem onClick={() => onNavigate('/cart')} icon={<ShoppingCart size={16} />}>
          Cart
        </DropdownItem>
        <hr className="my-1 border-gray-200" />
        <DropdownItem 
          onClick={onLogout} 
          icon={isLoggingOut ? <Loader2 size={16} className="animate-spin" /> : <LogOut size={16} />}
          disabled={isLoggingOut}
        >
          {isLoggingOut ? 'Logging out...' : 'Logout'}
        </DropdownItem>
      </>
    )}
    <hr className="my-1 border-gray-200" />
    <DropdownItem onClick={() => onNavigate('/about')} icon={<Info size={16} />}>
      About
    </DropdownItem>
    <DropdownItem onClick={() => onNavigate('/contact')} icon={<Phone size={16} />}>
      Contact
    </DropdownItem>
  </ul>
);

const DropdownItem = ({ onClick, children, icon, disabled = false }) => (
  <li>
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full flex items-center space-x-2 px-4 py-2 text-left hover:bg-indigo-50 disabled:opacity-50"
    >
      {icon}
      <span>{children}</span>
    </button>
  </li>
);

const MobileMenu = ({ isOpen, userdetail, onLogout, isLoggingOut, onNavigate }) => (
  <div 
    className={`md:hidden bg-white border-t shadow-md transition-all duration-300 ${isOpen ? 'block' : 'hidden'}`}
    id="mobile-menu"
    role="menu"
  >
    <div className="px-4 py-6 space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-3 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search..."
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="space-y-3">
        <NavLink to="/" icon={<Home size={20} />}>Home</NavLink>
        <NavLink to="/about" icon={<Info size={20} />}>About</NavLink>
        <NavLink to="/collection" icon={<Package size={20} />}>Collection</NavLink>
        <NavLink to="/contact" icon={<Phone size={20} />}>Contact</NavLink>
      </div>

      <hr className="my-2 border-gray-200" />

      {!userdetail ? (
        <>
          <DropdownItem onClick={() => onNavigate('/login')} icon={<LogIn size={20} />}>
            Login
          </DropdownItem>
          <DropdownItem onClick={() => onNavigate('/register')} icon={<LogIn size={20} />}>
            Register
          </DropdownItem>
        </>
      ) : (
        <DropdownItem 
          onClick={onLogout} 
          icon={isLoggingOut ? <Loader2 size={20} className="animate-spin" /> : <LogOut size={20} />}
          disabled={isLoggingOut}
        >
          {isLoggingOut ? 'Logging out...' : 'Logout'}
        </DropdownItem>
      )}
    </div>
  </div>
);

const SearchBar = ({ isOpen, onClose }) => (
  <div 
    className={`px-4 py-2 bg-white border-t transition-all duration-300 ${isOpen ? 'block' : 'hidden'}`}
    role="search"
  >
    <div className="max-w-xl mx-auto relative">
      <form onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          placeholder="Search products..."
          className="w-full border-2 border-indigo-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="button"
          onClick={onClose}
          className="absolute right-12 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-indigo-600"
          aria-label="Close search"
        >
          <X size={18} />
        </button>
        <button
          type="submit"
          className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-indigo-600 text-white px-3 py-1 rounded-full"
          aria-label="Search"
        >
          <Search size={18} />
        </button>
      </form>
    </div>
  </div>
);

const MobileBottomNav = ({ userdetail }) => (
  <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow z-40">
    <div className="flex justify-around items-center py-3">
      <NavLink to="/" icon={<Home size={20} />} mobile>
        Home
      </NavLink>
      <NavLink to="/about" icon={<Info size={20} />} mobile>
        About
      </NavLink>
      <NavLink to="/collection" icon={<Package size={20} />} mobile>
        Collection
      </NavLink>
      {userdetail ? (
        <NavLink to="/cart" icon={<ShoppingCart size={20} />} mobile>
          Cart
        </NavLink>
      ) : (
        <NavLink to="/login" icon={<LogIn size={20} />} mobile>
          Login
        </NavLink>
      )}
    </div>
  </div>
);

export default Navbar;