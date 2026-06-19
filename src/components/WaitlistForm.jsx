import { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

const WaitlistForm = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMsg, setErrorMsg] = useState('');
  const [counter, setCounter] = useState(1402); // Mock initial waitlist count

  // Live incrementing counter mock
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setCounter(prev => prev + 1);
      }
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setStatus('error');
      setErrorMsg('Email is required');
      return;
    }
    if (!validateEmail(email)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email');
      return;
    }

    setStatus('loading');
    
    // Mock API call
    setTimeout(() => {
      setStatus('success');
      setCounter(prev => prev + 1);
      setEmail('');
    }, 1200);
  };

  if (status === 'success') {
    return (
      <div style={styles.successContainer} className="glass-panel animate-fade-in">
        <CheckCircle size={32} color="var(--accent-primary)" />
        <h3 style={styles.successTitle}>You're on the list!</h3>
        <p style={styles.successText}>We'll be in touch soon with early access.</p>
        <div style={styles.counterBadge}>
          <span style={styles.counterNumber}>{counter.toLocaleString()}</span> farmers waitlisted
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container} id="waitlist">
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === 'error') setStatus('idle');
            }}
            placeholder="Enter your email"
            style={styles.input}
            disabled={status === 'loading'}
          />
          <button 
            type="submit" 
            className="btn btn-primary" 
            style={styles.button}
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Joining...' : 'Request access'}
            {!status === 'loading' && <ArrowRight size={18} style={{ marginLeft: '8px' }} />}
          </button>
        </div>
        {status === 'error' && <p style={styles.errorText}>{errorMsg}</p>}
      </form>
      <div style={styles.counterText}>
        <span style={styles.pulse}></span>
        Join <span style={styles.counterHighlight}>{counter.toLocaleString()}</span> farms already on the waitlist
      </div>
      <div style={styles.noteBox}>
        <strong style={{ color: 'var(--text-primary)' }}>Waitlist Note:</strong> Primary CTA across the whole site is the early-access waitlist (not direct sign-up). The waitlist form must validate the email, show a success state, and display a live-incrementing counter. Place it in the hero, repeat at the bottom of every page, plus a dedicated waitlist page.
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
    maxWidth: '500px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  inputGroup: {
    display: 'flex',
    gap: '0.5rem',
    '@media (max-width: 600px)': {
      flexDirection: 'column',
    }
  },
  input: {
    flex: 1,
    padding: '0.875rem 1.25rem',
    borderRadius: '999px',
    border: '1px solid var(--glass-border)',
    background: '#FFFFFF',
    color: 'var(--text-primary)',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.2s',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
  },
  button: {
    whiteSpace: 'nowrap',
    borderRadius: '999px',
    background: '#0F172A', // Dark button from image
    color: '#FFFFFF',
    boxShadow: '0 4px 14px rgba(0,0,0,0.1)',
  },
  errorText: {
    color: 'var(--accent-danger)',
    fontSize: '0.875rem',
    marginTop: '0.25rem',
  },
  counterText: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--text-secondary)',
    fontSize: '0.875rem',
    marginTop: '1rem',
  },
  pulse: {
    display: 'inline-block',
    width: '8px',
    height: '8px',
    backgroundColor: 'var(--accent-primary)',
    borderRadius: '50%',
    boxShadow: '0 0 0 rgba(16, 185, 129, 0.4)',
    animation: 'pulse 2s infinite',
  },
  counterHighlight: {
    color: 'var(--text-primary)',
    fontWeight: 600,
  },
  successContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    padding: '2rem',
    gap: '1rem',
    background: 'rgba(16, 185, 129, 0.05)',
    borderColor: 'rgba(16, 185, 129, 0.2)',
  },
  successTitle: {
    fontSize: '1.5rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
    margin: 0,
  },
  successText: {
    color: 'var(--text-secondary)',
    margin: 0,
  },
  counterBadge: {
    marginTop: '0.5rem',
    padding: '0.25rem 0.75rem',
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '999px',
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
  },
  counterNumber: {
    color: 'var(--accent-primary)',
    fontWeight: 600,
  },
  noteBox: {
    marginTop: '1.5rem',
    padding: '1rem',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.5,
    textAlign: 'left',
  }
};

export default WaitlistForm;
