import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import WaitlistForm from '../components/WaitlistForm';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div style={{ borderBottom: '1px solid var(--border-color)' }}>
      <button 
        style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 0', background: 'transparent', border: 'none', color: 'var(--text-primary)', fontSize: '1.1rem', fontWeight: 500, cursor: 'pointer', textAlign: 'left' }}
        onClick={() => setIsOpen(!isOpen)}
      >
        {question}
        {isOpen ? <ChevronUp size={20} color="var(--text-secondary)" /> : <ChevronDown size={20} color="var(--text-secondary)" />}
      </button>
      {isOpen && (
        <div style={{ paddingBottom: '1.5rem', color: 'var(--text-secondary)', lineHeight: 1.6 }} className="animate-fade-in">
          {answer}
        </div>
      )}
    </div>
  );
};

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('annual'); // 'annual' or 'monthly'

  return (
    <div>
      <section style={{ paddingTop: '6rem', paddingBottom: '3rem', textAlign: 'center' }}>
        <div className="container">
          <h1 className="h1" style={{ marginBottom: '1.5rem' }}>Transparent pricing, undeniable ROI.</h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', marginBottom: '3rem' }}>
            Pay per acre. No hidden fees. Most farms recoup their annual Verdal cost in the first 30 days of the season.
          </p>

          {/* Toggle */}
          <div style={{ display: 'inline-flex', background: 'rgba(255,255,255,0.05)', padding: '0.5rem', borderRadius: '999px', marginBottom: '4rem', border: '1px solid var(--border-color)' }}>
            <button 
              onClick={() => setBillingCycle('monthly')}
              style={{ ...styles.toggleBtn, background: billingCycle === 'monthly' ? 'var(--bg-tertiary)' : 'transparent', color: billingCycle === 'monthly' ? 'var(--text-primary)' : 'var(--text-secondary)' }}
            >
              Monthly billing
            </button>
            <button 
              onClick={() => setBillingCycle('annual')}
              style={{ ...styles.toggleBtn, background: billingCycle === 'annual' ? 'var(--bg-tertiary)' : 'transparent', color: billingCycle === 'annual' ? 'var(--text-primary)' : 'var(--text-secondary)' }}
            >
              Annual billing <span style={{ color: 'var(--accent-primary)', fontSize: '0.75rem', marginLeft: '0.5rem' }}>Save 20%</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-8 text-left">
            {/* Starter */}
            <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>Starter</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>For farms under 500 acres testing precision ag.</p>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '2rem' }}>
                ${billingCycle === 'annual' ? '2.40' : '3.00'} <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 400 }}>/ acre / yr</span>
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1, marginBottom: '2rem' }}>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><CheckCircle2 size={18} color="var(--accent-primary)" /> Weekly satellite imagery</li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><CheckCircle2 size={18} color="var(--accent-primary)" /> Basic weather forecasting</li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><CheckCircle2 size={18} color="var(--accent-primary)" /> Yield estimates</li>
              </ul>
              <Link to="/waitlist" className="btn btn-secondary">Request access</Link>
            </div>

            {/* Pro */}
            <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', border: '2px solid var(--accent-primary)', position: 'relative', transform: 'scale(1.05)', zIndex: 10 }}>
              <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', background: 'var(--accent-primary)', color: '#000', padding: '0.25rem 1rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 700 }}>MOST POPULAR</div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--accent-primary)' }}>Pro</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Full intelligence suite for mid-size operations.</p>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '2rem' }}>
                ${billingCycle === 'annual' ? '4.80' : '6.00'} <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 400 }}>/ acre / yr</span>
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1, marginBottom: '2rem' }}>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><CheckCircle2 size={18} color="var(--accent-primary)" /> <strong>Daily</strong> satellite imagery</li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><CheckCircle2 size={18} color="var(--accent-primary)" /> Pest & disease early warning</li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><CheckCircle2 size={18} color="var(--accent-primary)" /> VRA prescription exports</li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><CheckCircle2 size={18} color="var(--accent-primary)" /> Financial risk modeling</li>
              </ul>
              <Link to="/waitlist" className="btn btn-primary">Request access</Link>
            </div>

            {/* Co-op */}
            <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>Co-op & Enterprise</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>For agronomists advising across 10,000+ acres.</p>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '2rem' }}>
                Custom
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1, marginBottom: '2rem' }}>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><CheckCircle2 size={18} color="var(--accent-primary)" /> Multi-client dashboard</li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><CheckCircle2 size={18} color="var(--accent-primary)" /> API access</li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><CheckCircle2 size={18} color="var(--accent-primary)" /> White-label reporting</li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><CheckCircle2 size={18} color="var(--accent-primary)" /> Dedicated success manager</li>
              </ul>
              <Link to="/waitlist" className="btn btn-secondary">Contact Sales</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 className="h2" style={{ textAlign: 'center', marginBottom: '3rem' }}>Frequently Asked Questions</h2>
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <FAQItem 
              question="What kind of equipment is Verdal compatible with?"
              answer="Verdal exports standard .shp and .rx shapefiles that can be ingested via USB or API into modern John Deere, Case IH, Trimble, and AgLeader monitors."
            />
            <FAQItem 
              question="How accurate are the yield predictions?"
              answer="By mid-season (V12 for corn), our models achieve 92-94% accuracy compared to final combine data, depending on extreme weather variance."
            />
            <FAQItem 
              question="Do I need to install my own sensors?"
              answer="No. Verdal relies primarily on multi-spectral satellite imagery and macro weather data. If you have existing soil sensors, we can integrate them via API to increase model confidence, but they are not required."
            />
            <FAQItem 
              question="When will I get access from the waitlist?"
              answer="We are currently onboarding farms for the 2027 season in batches of 50. Joining the waitlist secures your place in line and guarantees our early-adopter pricing tier for life."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <h2 className="h2" style={{ marginBottom: '1.5rem' }}>Secure your spot.</h2>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <WaitlistForm />
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  toggleBtn: {
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '999px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  }
};

export default Pricing;
