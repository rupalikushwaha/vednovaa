const confettiPieces = Array.from({ length: 18 }, (_, index) => index);

export default function OfferEnvelope({ isOpen, onOpen }) {
  return (
    <div className="offer-envelope-scene">
      {isOpen && <div className="offer-confetti" aria-hidden="true">{confettiPieces.map((piece) => <i key={piece} className={`offer-confetti-piece offer-confetti-piece-${piece}`} />)}</div>}
      <button type="button" onClick={onOpen} className={`offer-envelope ${isOpen ? "is-open" : ""}`} aria-label="Open your offer letter">
        <span className="offer-envelope-letter" aria-hidden="true"><span>VEDNOVAA</span><small>Offer Letter</small></span>
        <span className="offer-envelope-flap" aria-hidden="true" />
        <span className="offer-envelope-front" aria-hidden="true" />
        <span className="offer-envelope-seal" aria-hidden="true">V</span>
      </button>
      {!isOpen && <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-[#004AAD]">Click to Open</p>}
    </div>
  );
}
