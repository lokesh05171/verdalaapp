import WaitlistForm from '../components/WaitlistForm';

const WaitlistPage = () => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 70px)', padding: '2rem' }}>
      <div className="glass-panel animate-fade-in" style={{ padding: '3rem 2rem', width: '100%', maxWidth: '600px', textAlign: 'center' }}>
        <h1 className="h1" style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>Secure your spot.</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
          Spaces are limited for the upcoming season. Request access now to join the waitlist and secure priority onboarding for Verdal.
        </p>
        <WaitlistForm />
      </div>
    </div>
  );
};

export default WaitlistPage;
