
const VerdalLogo = ({ size = 28, color = "#7ED957", className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 22V14" />
    <path d="M12 14C8.5 14 7 10.5 7 10.5C10 10.5 12 12.5 12 14Z" />
    <path d="M12 14C15.5 14 17 10.5 17 10.5C14 10.5 12 12.5 12 14Z" />
    <path d="M7.5 9A5 5 0 0 1 16.5 9" />
  </svg>
);

export default VerdalLogo;
