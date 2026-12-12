// Logos de paiement dessinés en SVG (représentation simplifiée des marques).

export function MtnLogo({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 72" className={className} role="img" aria-label="MTN MoMo">
      <ellipse cx="60" cy="36" rx="58" ry="34" fill="#FFCB05" />
      <text x="60" y="34" textAnchor="middle" fontFamily="Poppins, Arial, sans-serif" fontWeight="800" fontSize="26" fill="#000">MTN</text>
      <text x="60" y="53" textAnchor="middle" fontFamily="Poppins, Arial, sans-serif" fontWeight="700" fontSize="15" fill="#000">MoMo</text>
    </svg>
  );
}

export function AirtelLogo({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 72" className={className} role="img" aria-label="Airtel Money">
      <rect x="2" y="2" width="116" height="68" rx="18" fill="#E40000" />
      <text x="60" y="35" textAnchor="middle" fontFamily="Poppins, Arial, sans-serif" fontWeight="800" fontSize="25" fill="#fff">airtel</text>
      <text x="60" y="54" textAnchor="middle" fontFamily="Poppins, Arial, sans-serif" fontWeight="600" fontSize="14" fill="#fff">money</text>
    </svg>
  );
}

export function VisaLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 24" className={className} role="img" aria-label="Visa">
      <text x="35" y="20" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900" fontStyle="italic" fontSize="26" fill="#1A1F71">VISA</text>
    </svg>
  );
}

export function MastercardLogo({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 30" className={className} role="img" aria-label="Mastercard">
      <circle cx="17" cy="15" r="13" fill="#EB001B" />
      <circle cx="31" cy="15" r="13" fill="#F79E1B" />
      <path d="M24 4.6a13 13 0 0 1 0 20.8 13 13 0 0 1 0-20.8Z" fill="#FF5F00" />
    </svg>
  );
}
