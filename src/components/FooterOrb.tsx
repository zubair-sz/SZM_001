export function FooterOrb() {
  return (
    <div className="blood-footer-signal" aria-label="Live footer animation">
      <svg viewBox="0 0 80 80" role="img" aria-hidden="true">
        <circle className="blood-footer-signal__grid" cx="40" cy="40" r="28" />
        <circle className="blood-footer-signal__pulse" cx="40" cy="40" r="9" />
        <path
          className="blood-footer-signal__trace"
          d="M4 40h12l4-8 7 17 8-34 8 50 7-25 5 9 6-9h15"
        />
        <circle className="blood-footer-signal__dot" cx="40" cy="40" r="2.5" />
      </svg>
      <span>LIVE</span>
    </div>
  );
}

export default FooterOrb;
