export default function OfferModal({ offer, onViewLetter }) {
  return (
    <div className="offer-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="offer-modal-title">
      <div className="offer-modal">
        <span className="offer-sparkle offer-sparkle-one" aria-hidden="true">✦</span><span className="offer-sparkle offer-sparkle-two" aria-hidden="true">✦</span>
        <p className="offer-kicker">A new chapter begins</p>
        <h2 id="offer-modal-title">Congratulations {offer.Name}</h2>
        <p className="mt-3 text-xl font-medium text-[#004AAD]">Welcome to Vednovaa</p>
        <p className="mx-auto mt-6 max-w-md text-slate-600">We are excited to have you onboard as <strong className="text-slate-900">{offer.Position}</strong>.</p>
        <button type="button" autoFocus onClick={onViewLetter} className="offer-primary-button mt-8">View Offer Letter</button>
      </div>
    </div>
  );
}
