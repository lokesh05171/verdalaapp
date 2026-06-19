import { BookOpen, Leaf, ExternalLink } from 'lucide-react';
import WaitlistForm from '../components/WaitlistForm';

const Resources = () => {
  return (
    <div>
      <section style={{ paddingTop: '6rem', paddingBottom: '3rem', textAlign: 'center', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <h1 className="h1" style={{ marginBottom: '1.5rem' }}>Knowledge is power.</h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            Explore our guides on precision agriculture, read about our sustainability impact, and stay up to date with the Verdal blog.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-cols-2 gap-12">
          {/* Guides */}
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-secondary)', fontWeight: 600, marginBottom: '1.5rem' }}>
              <BookOpen size={24} />
              <span style={{ fontSize: '1.25rem' }}>Guides & Whitepapers</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <a href="#" className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', transition: 'transform 0.2s', cursor: 'pointer', textDecoration: 'none' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', justifyContent: 'space-between' }}>
                  The 2026 Guide to Variable Rate Application
                  <ExternalLink size={18} color="var(--text-secondary)" />
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>How to optimize N-P-K using satellite-derived zone maps.</p>
              </a>
              <a href="#" className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', transition: 'transform 0.2s', cursor: 'pointer', textDecoration: 'none' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', justifyContent: 'space-between' }}>
                  Predictive Yield Modeling: A Technical Overview
                  <ExternalLink size={18} color="var(--text-secondary)" />
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Understanding the ML models behind Verdal's 90%+ accuracy yield predictions.</p>
              </a>
            </div>
          </div>

          {/* Sustainability */}
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '1.5rem' }}>
              <Leaf size={24} />
              <span style={{ fontSize: '1.25rem' }}>Sustainability Impact</span>
            </div>
            
            <div className="glass-panel" style={{ padding: '2rem', background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)' }}>Farming for the Future</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                Precision intelligence doesn't just improve your bottom line—it protects the land for the next generation. By applying inputs only where needed, Verdal farms have achieved:
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                <li>• 22% average reduction in agricultural runoff</li>
                <li>• 18% decrease in synthetic fertilizer dependency</li>
                <li>• 3.4 billion gallons of irrigation water saved (YTD)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Teaser */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="h2" style={{ marginBottom: '2rem' }}>Latest from the Field</h2>
          <div className="grid grid-cols-3 gap-8">
            {[
              { title: "Early signs of Southern Rust detected in the Midwest", date: "June 12, 2026", tag: "Alerts" },
              { title: "How Co-op Agronomists are scaling with AI", date: "May 28, 2026", tag: "Case Study" },
              { title: "Verdal API v2: Integrating with John Deere Ops Center", date: "May 10, 2026", tag: "Product" },
            ].map((post, i) => (
              <div key={i} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{post.tag}</span>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{post.title}</h4>
                <div style={{ marginTop: 'auto', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{post.date}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <h2 className="h2" style={{ marginBottom: '1.5rem' }}>Start optimizing today.</h2>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <WaitlistForm />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
