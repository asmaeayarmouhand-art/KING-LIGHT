import { Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-secondary" fill="currentColor" />
            <span className="text-xl font-display font-bold">KING<span className="text-secondary">LIGHT</span></span>
          </div>

          <div className="flex gap-8 text-slate-400 text-sm">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/legal-notice" className="hover:text-white transition-colors">Legal Notice</Link>
            <Link to="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>

          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} KING LIGHT. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
