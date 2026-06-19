import { Activity, TrendingUp, Droplets, Bug, CheckCircle2 } from 'lucide-react';
import WaitlistForm from '../components/WaitlistForm';

const ProductFeature = ({ reverse, icon: Icon, title, desc, bullets, color }) => (
  <div className="container grid grid-cols-2 gap-12" style={{ alignItems: 'center', margin: '4rem auto' }}>
    <div style={{ order: reverse ? 2 : 1 }} className="animate-fade-in delay-100">
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color, fontWeight: 600, marginBottom: '1rem', padding: '0.25rem 0.75rem', background: `${color}1A`, borderRadius: '999px' }}>
        <Icon size={18} />
        <span>Intelligence Module</span>
      </div>
      <h2 className="h2" style={{ marginBottom: '1.5rem' }}>{title}</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: 1.7 }}>{desc}</p>
      
      <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {bullets.map((bullet, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
            <CheckCircle2 size={20} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </div>
    
    {/* Mockup side */}
    <div style={{ order: reverse ? 1 : 2, position: 'relative' }} className="animate-fade-in delay-300">
      <div className="glass-panel" style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-tertiary)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: '150%', height: '150%', background: `radial-gradient(circle, ${color}22 0%, transparent 60%)`, top: '-25%', left: '-25%' }}></div>
        <Icon size={120} color={color} style={{ opacity: 0.5, filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.1))' }} />
      </div>
    </div>
  </div>
);

const Product = () => {
  return (
    <div>
      {/* Header */}
      <section style={{ paddingTop: '6rem', paddingBottom: '3rem', textAlign: 'center', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <h1 className="h1" style={{ marginBottom: '1.5rem' }}>The Intelligence Engine</h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            Verdal combines multiple data layers to give you a complete, real-time picture of your farm's performance and potential.
          </p>
        </div>
      </section>

      <section style={{ padding: '4rem 0' }}>
        <ProductFeature 
          icon={Activity}
          title="Satellite & Sensor Crop Monitoring"
          color="var(--accent-primary)"
          desc="We process multi-spectral satellite imagery and integrate it with ground-level IoT soil sensors. This provides an unprecedented view of crop vigor and soil moisture at a 3x3 meter resolution."
          bullets={[
            "Daily NDVI and NDRE index updates",
            "Automatic cloud-cover filtering",
            "Soil moisture mapping across root zones",
            "Historical vigor comparison"
          ]}
        />

        <ProductFeature 
          reverse
          icon={TrendingUp}
          title="Yield & Risk Prediction"
          color="#8B5CF6"
          desc="Stop waiting for the combine to tell you your yield. Our machine learning models forecast your harvest months in advance, allowing you to forward-contract with confidence."
          bullets={[
            "90%+ accuracy yield estimations",
            "Weather volatility risk scoring",
            "Financial impact modeling",
            "Harvest timing recommendations"
          ]}
        />

        <ProductFeature 
          icon={Droplets}
          title="Irrigation & Input Optimization"
          color="var(--accent-secondary)"
          desc="Generate variable-rate application (VRA) maps with one click. Export directly to your John Deere, Case IH, or Trimble monitors to apply inputs only where they generate ROI."
          bullets={[
            "VRA prescriptions for N, P, K",
            "Dynamic irrigation scheduling",
            "Seamless equipment integration (.shp, .rx)",
            "Regulatory compliance reporting"
          ]}
        />

        <ProductFeature 
          reverse
          icon={Bug}
          title="Pest & Disease Early Warning"
          color="var(--accent-warning)"
          desc="Our models identify the microscopic signs of stress before human eyes can see them. Get alerted to potential blight, rust, or pest infestations with exact GPS coordinates."
          bullets={[
            "Spectral anomaly detection",
            "Micro-climate disease risk models",
            "Scouting priority maps",
            "Treatment efficacy tracking"
          ]}
        />
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--bg-secondary)', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <h2 className="h2" style={{ marginBottom: '1.5rem' }}>See it on your own fields.</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>
            Request early access to test our intelligence engine on a 100-acre parcel of your choosing.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <WaitlistForm />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Product;
