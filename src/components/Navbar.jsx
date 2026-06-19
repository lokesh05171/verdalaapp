import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import VerdalLogo from './VerdalLogo';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const isActive = (path) => location.pathname === path ? 'active' : '';

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Pages', path: '/solutions' },
    { name: 'Projects', path: '/product' },
    { name: 'Blog', path: '/resources' },
    { name: 'Contact', path: '/pricing' },
  ];

  return (
    <nav className="glass nav-pill">
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.5rem', letterSpacing: '-0.02em' }}>
        <VerdalLogo size={32} />
        <span style={{ color: 'var(--text-dark)'}}>Verdal</span>
      </Link>

      <ul className="nav-links" id="desktop-nav">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link to={link.path} className={`nav-link ${isActive(link.path)}`}>
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Link to="/waitlist" className="btn btn-primary" id="get-started-btn" style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}>
          Get Started &rarr;
        </Link>
        <button className="mobile-only" onClick={toggleMenu} style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'none' }}>
          {isOpen ? <X size={28} color="var(--text-dark)" /> : <Menu size={28} color="var(--text-dark)" />}
        </button>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          #desktop-nav, #get-started-btn {
            display: none !important;
          }
          .mobile-only {
            display: block !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
