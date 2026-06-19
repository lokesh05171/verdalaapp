import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import VerdalLogo from './VerdalLogo';

const TwitterIcon = ({size}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>;
const LinkedinIcon = ({size}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>;
const InstagramIcon = ({size}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;

const Footer = () => {
  return (
    <footer style={{ background: 'var(--bg-main)', paddingTop: '6rem', borderTop: '1px solid var(--border-light)' }}>
      <div className="container grid grid-cols-3 gap-8" style={{ paddingBottom: '4rem' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', gridColumn: 'span 1' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.5rem', letterSpacing: '-0.02em' }}>
            <VerdalLogo size={32} />
            <span style={{ color: 'var(--text-dark)'}}>Verdal</span>
          </Link>
          <p style={{ color: 'var(--text-body)', maxWidth: '300px' }}>
            Lead your business with AI-Automation. We provide seamless integration and cost-effective solutions for your enterprise.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#" style={styles.socialIcon}><TwitterIcon size={20} /></a>
            <a href="#" style={styles.socialIcon}><LinkedinIcon size={20} /></a>
            <a href="#" style={styles.socialIcon}><InstagramIcon size={20} /></a>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-around', gridColumn: 'span 2', flexWrap: 'wrap', gap: '2rem' }}>
          <div style={styles.linkGroup}>
            <h4 style={styles.linkTitle}>Company</h4>
            <ul style={styles.list}>
              <li><Link to="/" style={styles.link}>About Us</Link></li>
              <li><Link to="/" style={styles.link}>Careers</Link></li>
              <li><Link to="/" style={styles.link}>News</Link></li>
              <li><Link to="/" style={styles.link}>Contact</Link></li>
            </ul>
          </div>
          
          <div style={styles.linkGroup}>
            <h4 style={styles.linkTitle}>Services</h4>
            <ul style={styles.list}>
              <li><Link to="/" style={styles.link}>AI Automation</Link></li>
              <li><Link to="/" style={styles.link}>Data Analytics</Link></li>
              <li><Link to="/" style={styles.link}>Cloud Integration</Link></li>
              <li><Link to="/" style={styles.link}>Consulting</Link></li>
            </ul>
          </div>

          <div style={styles.linkGroup}>
            <h4 style={styles.linkTitle}>Newsletter</h4>
            <p style={{ color: 'var(--text-body)', fontSize: '0.9rem', marginBottom: '1rem', maxWidth: '200px' }}>
              Subscribe to get latest updates and news.
            </p>
            <div style={{ display: 'flex', background: 'var(--bg-card)', borderRadius: '999px', padding: '0.25rem', border: '1px solid var(--border-light)' }}>
              <input type="email" placeholder="Your email address" style={{ border: 'none', background: 'transparent', padding: '0.5rem 1rem', outline: 'none', width: '100%' }} />
              <button style={{ background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

      </div>
      
      <div style={{ borderTop: '1px solid var(--border-light)', padding: '2rem 0', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
          © {new Date().getFullYear()} Verdal Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

const styles = {
  socialIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-light)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--primary)',
    transition: 'all 0.3s ease',
  },
  linkGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  linkTitle: {
    color: 'var(--text-dark)',
    fontWeight: 700,
    fontSize: '1.1rem',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  link: {
    color: 'var(--text-body)',
    fontSize: '0.95rem',
  }
};

export default Footer;
