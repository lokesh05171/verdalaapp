import { Sprout, Users, ArrowRight } from 'lucide-react';
import WaitlistForm from '../components/WaitlistForm';

const Solutions = () => {
  return (
    <div>
      <section style={{ paddingTop: '6rem', paddingBottom: '3rem', textAlign: 'center', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <h1 className="h1" style={{ marginBottom: '1.5rem' }}>Built for your operation.</h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            Whether you manage 500 acres or advise across 50,000, Verdal scales to meet your exact needs.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-cols-2 gap-12" style={{ alignItems: 'center' }}>
          <div className="animate-fade-in">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '1rem' }}>
              <Sprout size={24} />
              <span style={{ fontSize: '1.25rem' }}>Mid-Size Independent Farms</span>
            </div>
            <h2 className="h2" style={{ marginBottom: '1.5rem' }}>Operate like a mega-farm, without the IT department.</h2>
            
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ color: 'var(--text-primary)', fontWeight: 600, marginBottom: '0.5rem' }}>The Scenario:</h4>
              <p style={{ color: 'var(--text-secondary)' }}>You're managing 1,000 acres of corn and soy. Margins are tight, inputs are expensive, and you can't physically scout every acre every day. You know you're losing yield to localized stress, but you don't know exactly where.</p>
            </div>

            <div style={{ padding: '1.5rem', background: 'rgba(16, 185, 129, 0.05)', borderLeft: '4px solid var(--accent-primary)', borderRadius: '0 8px 8px 0' }}>
              <h4 style={{ color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '0.5rem' }}>The Verdal Outcome:</h4>
              <p style={{ color: 'var(--text-secondary)' }}>You open Verdal over coffee. The dashboard flags a 12-acre zone in the North field showing sudden spectral anomalies. You scout that exact spot, identify early-stage rust, and spot-spray only the affected area. <strong style={{ color: 'var(--text-primary)' }}>Result: Saved $3,400 in fungicide and protected $12,000 in yield.</strong></p>
            </div>
          </div>
          
          <div className="glass-panel animate-fade-in delay-200" style={{ height: '450px', background: 'url("https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&q=80&w=800") center/cover', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--bg-tertiary), transparent)' }}></div>
            <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem' }}>
              <div className="glass-panel" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Saved Input Costs (YTD)</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-primary)' }}>$24,500</div>
                </div>
                <ArrowRight color="var(--accent-primary)" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container grid grid-cols-2 gap-12" style={{ alignItems: 'center' }}>
          <div style={{ order: 2 }} className="animate-fade-in delay-100">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#8B5CF6', fontWeight: 600, marginBottom: '1rem' }}>
              <Users size={24} />
              <span style={{ fontSize: '1.25rem' }}>Cooperatives & Agronomists</span>
            </div>
            <h2 className="h2" style={{ marginBottom: '1.5rem' }}>Multiply your expertise across every client.</h2>
            
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ color: 'var(--text-primary)', fontWeight: 600, marginBottom: '0.5rem' }}>The Scenario:</h4>
              <p style={{ color: 'var(--text-secondary)' }}>You're advising 40 different growers across a tri-county area. During peak season, you're constantly driving, putting out fires rather than providing proactive, strategic advice. You need a way to triage which fields need your attention most.</p>
            </div>

            <div style={{ padding: '1.5rem', background: 'rgba(139, 92, 246, 0.05)', borderLeft: '4px solid #8B5CF6', borderRadius: '0 8px 8px 0' }}>
              <h4 style={{ color: '#8B5CF6', fontWeight: 600, marginBottom: '0.5rem' }}>The Verdal Outcome:</h4>
              <p style={{ color: 'var(--text-secondary)' }}>The Verdal Co-op Dashboard ranks all 40 clients by "Field Risk Score" every morning. You call your top 3 at-risk clients before they even know there's a problem, armed with VRA maps ready to deploy. <strong style={{ color: 'var(--text-primary)' }}>Result: Handled 2x the acreage with higher client retention.</strong></p>
            </div>
          </div>
          
          <div style={{ order: 1 }} className="glass-panel animate-fade-in delay-300" style={{ height: '450px', background: 'url("https://images.unsplash.com/photo-1592982537447-6f2a6a0c5c1d?auto=format&fit=crop&q=80&w=800") center/cover', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--bg-tertiary), transparent)' }}></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <h2 className="h2" style={{ marginBottom: '1.5rem' }}>Join the waitlist.</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>
            Spaces are limited for the upcoming season. Request access now.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <WaitlistForm />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;
