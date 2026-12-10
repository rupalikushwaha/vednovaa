import SignaturePad from "./SignaturePad";

const displayDate = (value) => {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "long", year: "numeric" }).format(date);
};

const displayDateTime = (value) => {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(date);
};

const hasValue = (value) => typeof value === "string" ? value.trim().length > 0 : Boolean(value);

const listItems = {
  responsibilities: [
    "Represent Vednovaa professionally in all interactions.",
    "Build and maintain relationships with colleges and universities.",
    "Coordinate with TPOs, faculty members, and student communities.",
    "Support campus outreach and engagement activities.",
    "Assist in partnership development.",
    "Maintain accurate communication and activity records.",
    "Collaborate effectively with internal teams.",
    "Demonstrate professionalism and ownership in assigned responsibilities.",
  ],
  learning: ["Business Development", "Partnership Management", "Communication", "Sales", "Startup Operations", "Event Coordination", "Professional Workplace Practices"],
  conduct: ["Maintain professionalism.", "Follow company policies.", "Respect confidential information.", "Act ethically.", "Represent Vednovaa responsibly.", "Maintain positive workplace behaviour."],
  leave: ["Prior approval is required for planned leave.", "Attendance is expected throughout the internship.", "Excessive absenteeism may affect evaluation and certification."],
  terms: ["This internship is intended for learning and professional development.", "It does not guarantee permanent employment.", "Outstanding performance may lead to future opportunities based on business requirements."],
  termination: ["Misconduct", "Violation of company policies", "Breach of confidentiality", "Unsatisfactory performance"],
  acceptance: ["You have read the complete offer letter.", "You understand the internship terms.", "You agree to comply with Vednovaa policies.", "You are willing to join on the specified joining date."],
};

function BulletList({ items }) {
  return <ul className="offer-letter-list">{items.map((item, index) => <li key={typeof item === "string" ? item : index}>{item}</li>)}</ul>;
}

export default function OfferLetter({ offer, hasSignature, signatureImage, onSignatureChange, accepted, acceptedAt, isAccepting, acceptanceError, onAccept, onPrint }) {
  const candidateName = offer.Name;
  const version = String(offer["Template Version"] || "v1").trim().toLowerCase();
  const isV2 = version === "v2";
  const role = offer.roleContent;
  const templateReady = version === "v1" || (isV2 && role &&
    [role.overview, role.trainingPeriod, role.targetsAndIncentive, role.confidentiality].every(hasValue) &&
    Array.isArray(role.responsibilities) && role.responsibilities.length > 0);
  const workMode = offer.Mode === "Hybrid" ? "Hybrid (Bangalore)" : offer.Mode;
  const detailRows = [
    ["Candidate Name", offer.Name], ["Email", offer.Email], ["Position", offer.Position], ["Department", "Business Development"],
    ["Joining Date", displayDate(offer["Joining Date"])], ["Internship Duration", offer.Duration], ["Work Mode", workMode],
    ["Reporting To", offer["Reporting To"]], ["Working Days", "Mon – Sat"], ["Office Days", "Wednesday and Saturday"],
    ["Office Address", "BHive Premium HSR Campus (Co-working)"], ["Organization", "Vednovaa Private Limited"],
  ].filter(([, value]) => hasValue(value));
  const compensationRows = [["Monthly Stipend", offer.Stipend], ["Performance Incentive", offer.Incentive]].filter(([, value]) => hasValue(value));

  if (!templateReady) return <p role="alert">Offer template unavailable. Please contact Vednovaa before accepting.</p>;

  return (
    <section className="offer-letter-wrap" aria-labelledby="offer-letter-heading">
      <article id="official-offer-letter" className="offer-letter">
        <header className="offer-letter-header">
          <img src="https://res.cloudinary.com/dmjunqp6p/image/upload/f_auto,q_auto/logo_qf2x22" alt="Vednovaa" className="h-10 w-auto" />
          <div className="text-right text-xs leading-5 text-slate-500">
            {hasValue(offer["Offer Date"]) && <p>Offer Date: {displayDate(offer["Offer Date"])}</p>}
            {hasValue(offer["Offer ID"]) && <p>Offer ID: {offer["Offer ID"]}</p>}
          </div>
        </header>

        <div className="offer-document-title">
          <p className="offer-kicker">Vednovaa Private Limited</p>
          <h1 id="offer-letter-heading">Internship Offer Letter</h1>
        </div>

        <div className="offer-letter-body">
          <p>Dear <strong>{candidateName}</strong>,</p>
          <p>We are pleased to offer you the position of <strong>{offer.Position}</strong> at Vednovaa Private Limited. Your potential, communication skills, and suitability for the role were evident throughout the selection process. We look forward to welcoming you and supporting your professional development during this internship.</p>

          <h2>Internship Details</h2>
          <dl className="offer-details">{detailRows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>

          {compensationRows.length > 0 && <><h2>Compensation &amp; Benefits</h2><dl className="offer-details offer-details-compact">{compensationRows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}<div><dt>Payment Frequency</dt><dd>Monthly</dd></div></dl></>}

          <h2>Roles &amp; Responsibilities</h2>
          {isV2 && <p>{role.overview}</p>}
          <BulletList items={isV2 ? role.responsibilities : listItems.responsibilities} />

          {isV2 && <><h2>Training Period</h2><p>{role.trainingPeriod}</p><h2>Performance Targets &amp; Incentives</h2><p>{role.targetsAndIncentive}</p></>}

          <h2>Learning Opportunities</h2>
          <BulletList items={listItems.learning} />

          <h2>Code of Conduct</h2>
          <BulletList items={listItems.conduct} />

          <h2>Confidentiality</h2>
          <p>All confidential information, documents, training materials, customer information, and business processes shared during the internship must remain confidential during and after the internship.</p>
          {isV2 && <p>{role.confidentiality}</p>}

          <h2>Leave Policy</h2>
          <BulletList items={listItems.leave} />

          <h2>Internship Terms</h2>
          <BulletList items={listItems.terms} />

          <h2>Termination</h2>
          <p>Vednovaa reserves the right to discontinue the internship in cases including:</p>
          <BulletList items={listItems.termination} />

          <h2>Acceptance of Offer</h2>
          <p>By digitally signing and clicking Accept Offer, you confirm that:</p>
          <BulletList items={listItems.acceptance} />

          <p className="offer-welcome-message">Welcome to Vednovaa. We look forward to supporting your learning, innovation, ownership, and professional growth as you contribute meaningful impact through your work.</p>

          <div className="offer-signatory">
            <p>Warm Regards,</p>
            <p className="offer-signatory-name">Rupali Kushwaha</p>
            <p>Founder</p>
            <p>Vednovaa Private Limited</p>
          </div>

          <div className={`offer-signature-block ${accepted ? "is-accepted" : "is-pending"}`}>
            <p className="offer-kicker">Candidate Acceptance</p>
            {accepted ? <div className="offer-accepted-signature"><span className="offer-accepted-badge">Accepted Successfully</span><span>Candidate Name: {candidateName}</span>{signatureImage && <div className="offer-final-signature"><span>Digital Signature:</span><img src={signatureImage} alt={`Digital signature of ${candidateName}`} /></div>}<span>Accepted On: {displayDateTime(acceptedAt)}</span><span>Status: Accepted</span></div> : <><p className="mb-0 text-sm text-slate-600">Candidate Name: {candidateName}</p><SignaturePad onChange={onSignatureChange} /><p className="mt-3 text-sm text-slate-500">Acceptance Date: This will be recorded after successful acceptance.</p></>}
          </div>

          <footer className="offer-letter-footer"><span>www.vednovaa.com</span><span>contact@vednovaa.com</span><span>+91 87791 71453</span></footer>
        </div>
      </article>

      <div className="offer-actions print-hidden">
        {accepted ? <><div className="offer-success-card" role="status"><div className="offer-success-check" aria-hidden="true">✓</div><div><h2>Offer Accepted Successfully</h2><p>Congratulations {candidateName}. Welcome to Vednovaa. Your acceptance has been recorded successfully.</p></div></div><button type="button" onClick={onPrint} className="offer-secondary-button">Print / Save PDF</button></> : <button type="button" onClick={onAccept} disabled={isAccepting} className="offer-primary-button disabled:cursor-wait disabled:opacity-70">{isAccepting ? "Recording Acceptance…" : "Accept Offer"}</button>}
      </div>
      {acceptanceError && <p className="offer-request-error print-hidden" role="alert">{acceptanceError}</p>}
      {!hasSignature && !accepted && <p className="mt-4 text-center text-sm text-slate-500 print-hidden">Your signature is required before accepting this offer.</p>}
    </section>
  );
}
