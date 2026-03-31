import { useState, useEffect } from 'react';
import { Zap, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import AuthModal from './AuthModal';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const [authModal, setAuthModal] = useState<{ isOpen: boolean, type: 'login' | 'register' | 'forgot-password' }>({
    isOpen: false,
    type: 'login'
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';

  const navLinks = [
    { name: 'Home', href: isHome ? '#home' : '/#home' },
    { name: 'Services', href: isHome ? '#services' : '/#services' },
    { name: 'Solar', href: isHome ? '#solar' : '/#solar' },
    { name: 'Projects', href: isHome ? '#projects' : '/#projects' },
    { name: 'Contact', href: isHome ? '#contact' : '/#contact' },
  ];

  const openAuth = (type: 'login' | 'register' | 'forgot-password') => {
    setAuthModal({ isOpen: true, type });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled || !isHome ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Zap className={`w-8 h-8 ${isScrolled || !isHome ? 'text-secondary' : 'text-white'}`} fill="currentColor" />
            <span className={`text-2xl font-display font-bold ${isScrolled || !isHome ? 'text-primary' : 'text-white'}`}>
              KING<span className="text-secondary">LIGHT</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`font-medium hover:text-secondary transition-colors ${
                  isScrolled || !isHome ? 'text-primary' : 'text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="h-6 w-px bg-slate-300/30 mx-2"></div>
            <button 
              onClick={() => openAuth('login')}
              className={`font-bold hover:text-secondary transition-colors ${
                isScrolled || !isHome ? 'text-primary' : 'text-white'
              }`}
            >
              Login
            </button>
            <a 
              href={isHome ? '#contact' : '/#contact'} 
              className="bg-secondary hover:bg-orange-600 text-white px-6 py-2 rounded-full font-semibold transition-all"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <button 
              className={isScrolled || !isHome ? 'text-primary' : 'text-white'}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-xl border-t border-slate-100 py-6 px-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-semibold text-primary hover:text-secondary"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button 
              onClick={() => openAuth('login')}
              className="text-lg font-semibold text-primary text-left hover:text-secondary"
            >
              Login
            </button>
            <a 
              href={isHome ? '#contact' : '/#contact'} 
              className="bg-secondary text-white text-center py-3 rounded-xl font-bold mt-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get a Quote
            </a>
          </div>
        )}
      </nav>

      <AuthModal 
        isOpen={authModal.isOpen}
        type={authModal.type}
        onClose={() => setAuthModal({ ...authModal, isOpen: false })}
        onSwitch={(newType) => setAuthModal({ ...authModal, type: newType })}
      />
    </>
  );
}

