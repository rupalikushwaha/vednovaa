import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import OfferEnvelope from "../components/offer/OfferEnvelope";
import OfferLetter from "../components/offer/OfferLetter";
import OfferModal from "../components/offer/OfferModal";
import { fetchOffer, offerActions, updateOffer } from "../utils/offerApi";
import "./OfferPortal.css";

const viewStorageKey = (offerId) => `vednovaa-offer-viewed:${offerId}`;

const isAcceptedOffer = (offer) => String(offer?.Status || "").trim().toLowerCase() === "accepted";

function PortalHeader() {
  return <header className="offer-portal-header print-hidden"><Link to="/" aria-label="Return to Vednovaa home"><img src="https://res.cloudinary.com/dmjunqp6p/image/upload/f_auto,q_auto/logo_qf2x22" alt="Vednovaa" className="h-9 w-auto" /></Link></header>;
}

function LoadingScreen() {
  return <div className="offer-loading"><div className="offer-loading-mark"><span>V</span></div><h1>Preparing your offer</h1><p>Please wait while we securely retrieve your letter.</p><div className="offer-loading-line" aria-label="Loading" /></div>;
}

function MissingOffer() {
  return <div className="offer-state-card"><img src="https://res.cloudinary.com/dmjunqp6p/image/upload/f_auto,q_auto/logo_qf2x22" alt="Vednovaa" className="mx-auto h-10 w-auto" /><div className="offer-state-icon" aria-hidden="true">!</div><h1>Offer Not Found</h1><p>The offer letter you are trying to access does not exist or is no longer available.</p><Link to="/" className="offer-primary-button">Return to Vednovaa</Link></div>;
}

export default function OfferPortal() {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("loading");
  const [offer, setOffer] = useState(null);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [acceptedAt, setAcceptedAt] = useState("");
  const [signatureImage, setSignatureImage] = useState("");
  const [isAccepting, setIsAccepting] = useState(false);
  const [acceptanceError, setAcceptanceError] = useState("");
  const [viewError, setViewError] = useState(false);
  const [showSignatureMessage, setShowSignatureMessage] = useState(false);

  useEffect(() => {
    const id = searchParams.get("id")?.trim();
    if (!id) { setStatus("error"); return undefined; }
    const controller = new AbortController();
    setStatus("loading");
    fetchOffer(id, controller.signal)
      .then((result) => {
        if (!result?.success || !result.data?.Name || !result.data?.Position) throw new Error("Offer unavailable");
        const acceptedOffer = isAcceptedOffer(result.data);
        setOffer(result.data);
        setAccepted(acceptedOffer);
        setAcceptedAt(acceptedOffer ? result.data["Accepted On"] || "" : "");
        setSignatureImage(acceptedOffer ? result.data["Signature URL"] || result.data.Signature || "" : "");
        setShowLetter(acceptedOffer);
        setStatus("ready");
      })
      .catch((error) => { if (error.name !== "AbortError") setStatus("error"); });
    return () => controller.abort();
  }, [searchParams]);

  const recordView = async () => {
    const offerId = offer?.["Offer ID"];
    if (!offerId || window.localStorage.getItem(viewStorageKey(offerId))) return;
    setViewError(false);
    try {
      await updateOffer(offerActions.recordView, { id: offerId, offerId, viewedOn: new Date().toISOString() });
      window.localStorage.setItem(viewStorageKey(offerId), "true");
    } catch {
      setViewError(true);
    }
  };

  useEffect(() => {
    if (status === "ready" && offer) recordView();
  }, [offer, status]);

  const openEnvelope = () => { if (envelopeOpen) return; setEnvelopeOpen(true); window.setTimeout(() => setShowModal(true), 700); };
  const viewLetter = () => { setShowModal(false); setShowLetter(true); window.setTimeout(() => document.getElementById("official-offer-letter")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50); };
  const acceptOffer = async () => {
    if (!hasSignature || !signatureImage) { setShowSignatureMessage(true); return; }
    if (isAccepting) return;
    const timestamp = new Date().toISOString();
    setIsAccepting(true);
    setAcceptanceError("");
    try {
      await updateOffer(offerActions.acceptOffer, {
        id: offer["Offer ID"],
        offerId: offer["Offer ID"],
        status: "Accepted",
        acceptedOn: timestamp,
        signatureImage,
      });
      setAcceptedAt(timestamp);
      setAccepted(true);
    } catch {
      setAcceptanceError("We could not record your acceptance right now. Please check your connection and try again.");
    } finally {
      setIsAccepting(false);
    }
  };

  return <main className="offer-portal"><Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>{status === "loading" && <LoadingScreen />}{status === "error" && <MissingOffer />}{status === "ready" && offer && <>{!accepted && <PortalHeader />}{!accepted && <section className="offer-welcome print-hidden"><p className="offer-kicker">Your Vednovaa journey starts here</p><h1>Congratulations <span>{offer.Name}</span></h1><p>We are delighted to welcome you to Vednovaa.</p><OfferEnvelope isOpen={envelopeOpen} onOpen={openEnvelope} /></section>}{!accepted && viewError && <div className="offer-view-notice print-hidden" role="status">We could not confirm that this offer was viewed. <button type="button" onClick={recordView}>Try again</button></div>}{!accepted && showModal && <OfferModal offer={offer} onViewLetter={viewLetter} />}{showLetter && <OfferLetter offer={offer} hasSignature={hasSignature} signatureImage={signatureImage} onSignatureChange={(value, image) => { setHasSignature(value); setSignatureImage(image); setShowSignatureMessage(false); setAcceptanceError(""); }} accepted={accepted} acceptedAt={acceptedAt} isAccepting={isAccepting} acceptanceError={acceptanceError} onAccept={acceptOffer} onPrint={() => window.print()} />}{!accepted && showSignatureMessage && <div className="offer-modal-backdrop" role="alertdialog" aria-modal="true" aria-labelledby="signature-required-title"><div className="offer-modal offer-alert-modal"><div className="offer-state-icon" aria-hidden="true">✎</div><h2 id="signature-required-title">Please sign before accepting the offer.</h2><p>Your digital signature confirms your acceptance of this offer letter.</p><button type="button" autoFocus onClick={() => setShowSignatureMessage(false)} className="offer-primary-button mt-7">Add Signature</button></div></div>}</>}</main>;
}
