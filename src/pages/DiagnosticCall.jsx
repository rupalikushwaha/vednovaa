import React, { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardList, Compass, LineChart, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { getPageParameters, trackEvent } from "../utils/analytics";

const title = "Diagnostic Call | Placement Readiness Consultation for Colleges | Vednovaa";
const description = "Start with Vednovaa's Diagnostic Call to identify placement challenges, student skill gaps, and institutional priorities before implementing any training or assessment program.";
const openGraphDescription = "Identify institutional placement challenges, student skill gaps, and the right next step through Vednovaa's Diagnostic Call for colleges.";
const twitterDescription = "Identify placement challenges and student skill gaps before investing in training through Vednovaa's Diagnostic Call.";
const canonical = "https://www.vednovaa.com/process/diagnostic-call";
const socialImage = "https://res.cloudinary.com/dmjunqp6p/image/upload/f_auto,q_80,w_300/v1780596718/VEDNOVAA_-_1-removebg-preview_tszg2f.png";

const attendees = ["Principal", "Vice Principal", "Dean", "Director", "Head of Department", "Training & Placement Officer", "Placement Coordinator", "Academic Leadership Team"];

const departments = [
  ["Mechanical Engineering", "Industry Readiness Track", "Artificial Intelligence & OT Security"],
  ["Computer Science / IT / Engineering", "Industry Readiness Track", "Artificial Intelligence & Cyber Security"],
  ["Mechatronics", "Industry Readiness Track", "Artificial Intelligence & IoT Security"],
  ["Commerce & Management", "Industry Readiness Track", "Artificial Intelligence"],
];

const methodology = ["Diagnostic Call", "Placement Readiness Assessment (PRA)", "Placement Readiness Report", "Placement Readiness Accelerator Program (PRAP)", "Talent Development Engine", "Hackathon", "A-CySec Simulation"];

const faqs = [
  ["What is a Diagnostic Call?", "It is Vednovaa's structured institutional consultation to understand placement readiness, priorities and opportunities before recommending a solution."],
  ["Who should attend?", "Principals, deans, directors, heads of department, placement teams and other academic leaders can attend."],
  ["How long is the session?", "The initial Diagnostic Call is typically a focused 15-minute conversation."],
  ["Is it free?", "Yes. The initial Diagnostic Call is a complimentary consultation for institutions."],
  ["What happens after the call?", "Vednovaa may recommend a Placement Readiness Assessment, a report, or another practical next step based on the institution's context."],
  ["Does Vednovaa immediately recommend training?", "No. Vednovaa follows an understand-first approach and recommends implementation only after identifying the relevant opportunity."],
  ["Which departments can participate?", "Vednovaa supports engineering, technology, mechatronics, commerce and management departments, among others."],
  ["Can multiple departments join?", "Yes. Academic and placement stakeholders from multiple departments can participate in the same institutional conversation."],
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", name: title, description, url: canonical },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.vednovaa.com/" },
        { "@type": "ListItem", position: 2, name: "Process Journey", item: "https://www.vednovaa.com/#process-journey" },
        { "@type": "ListItem", position: 3, name: "Diagnostic Call", item: canonical },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function DiagnosticCall() {
  const hasTrackedPageView = useRef(false);

  useEffect(() => {
    if (hasTrackedPageView.current) return;
    hasTrackedPageView.current = true;
    trackEvent("diagnostic_page_view", { ...getPageParameters(), page_type: "process" });
  }, []);

  const trackNavigation = (eventName, destination) => {
    trackEvent(eventName, { ...getPageParameters(), destination, process_name: "diagnostic_call" });
  };

  return (
    <main className="bg-white pt-20 text-slate-800">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={openGraphDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:site_name" content="Vednovaa" />
        <meta property="og:image" content={socialImage} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={twitterDescription} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <section className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
        <div className="max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#004aad]">Process 01 · Institutional Consulting</p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-6xl">Diagnostic Call</h1>
          <p className="mt-5 text-2xl font-semibold leading-snug text-[#004aad] sm:text-3xl">Every Successful Placement Strategy Begins with Understanding the Institution</p>
          <div className="mt-8 max-w-3xl space-y-5 text-lg leading-8 text-slate-700">
            <p>Vednovaa's Diagnostic Call is the first step in understanding an institution's placement readiness. It helps HODs, TPOs, professors and institutional leaders discuss current placement challenges, student skill gaps, existing training efforts and department-level priorities before moving towards assessment or implementation.</p>
            <p>Before recommending any training program, workshop or implementation, Vednovaa begins by understanding your institution through a structured Diagnostic Call.</p>
            <p><strong>This is not a sales meeting.</strong> It is a professional consultation that helps institutions identify placement readiness gaps, understand industry expectations and explore practical opportunities for improvement before investing in any solution.</p>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/contactus" onClick={() => trackNavigation("diagnostic_cta_click", "/contactus")} className="inline-flex items-center justify-center rounded-full bg-[#004aad] px-7 py-3.5 font-bold text-white transition hover:bg-[#003b8a] focus:outline-none focus:ring-4 focus:ring-[#004aad]/20">Book Diagnostic Call</Link>
            <Link to="/process/pra" onClick={() => trackNavigation("diagnostic_cta_click", "/process/pra")} className="inline-flex items-center justify-center rounded-full border border-[#004aad] px-7 py-3.5 font-bold text-[#004aad] transition hover:bg-blue-50 focus:outline-none focus:ring-4 focus:ring-[#004aad]/20">Explore Placement Readiness Assessment</Link>
          </div>
        </div>
      </section>

      <section className="bg-blue-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Why Institutions Should Start Here</h2>
          <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
            <p>Many institutions invest in placement training, certifications, workshops and awareness sessions without first understanding the actual problem.</p>
            <p>Some institutions struggle with practical exposure. Some face placement challenges. Some experience curriculum-industry gaps. Others require stronger industry engagement.</p>
            <p>Without identifying the root cause, even the best training program may not deliver measurable outcomes. Vednovaa believes institutions deserve clarity before implementation. That is why every engagement begins with a Diagnostic Call.</p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">What is a Diagnostic Call?</h2>
          <p className="mt-7 max-w-4xl text-lg leading-8 text-slate-700">A Diagnostic Call is Vednovaa&apos;s structured institutional consultation. Its purpose is to understand the institution before recommending any program. Unlike traditional sales meetings, this discussion focuses on listening, understanding and identifying opportunities for improvement.</p>
          <p className="mt-5 text-lg leading-8 text-slate-700">The conversation covers:</p>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["Institutional Vision", "Placement Goals", "Student Readiness", "Faculty Observations", "Department Priorities", "Industry Expectations", "Skill Development", "Future Initiatives"].map((item) => <li key={item} className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white p-4 font-semibold text-slate-700 shadow-sm"><CheckCircle2 className="shrink-0 text-[#004aad]" size={20} aria-hidden="true" />{item}</li>)}
          </ul>
          <p className="mt-8 text-xl font-bold text-[#004aad]">Understand first. Recommend later.</p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Who Should Attend</h2>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{attendees.map((attendee) => <article key={attendee} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100"><Users className="text-[#004aad]" size={23} aria-hidden="true" /><h3 className="mt-5 font-bold text-slate-800">{attendee}</h3></article>)}</div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Departments We Support</h2>
          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{departments.map(([department, track, focus]) => <article key={department} className="rounded-3xl border border-blue-100 bg-blue-50 p-6"><h3 className="text-xl font-bold text-[#004aad]">{department}</h3><p className="mt-7 text-sm font-bold uppercase tracking-wide text-slate-700">{track}</p><p className="mt-3 leading-7 text-slate-600">{focus}</p></article>)}</div>
        </div>
      </section>

      <section className="bg-[#004aad] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">Our Consulting Methodology</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">{methodology.map((item, index) => <li key={item} className="rounded-2xl border border-white/20 bg-white/10 p-5"><span className="text-sm font-bold text-orange-300">{String(index + 1).padStart(2, "0")}</span><p className="mt-4 font-semibold leading-6">{item}</p>{index < methodology.length - 1 && <ArrowRight className="mt-5 text-orange-300" size={20} aria-hidden="true" />}</li>)}</ol>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Why Vednovaa</h2>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {[[Compass, "Consulting First", "Every recommendation begins with understanding the institution."], [ClipboardList, "Outcome Based Learning", "Students learn through practical execution instead of theory alone."], [LineChart, "Industry Aligned", "Programs are continuously aligned with current industry expectations."]].map(([Icon, heading, copy]) => <article key={heading} className="rounded-3xl bg-blue-50 p-7"><Icon className="text-[#004aad]" size={28} aria-hidden="true" /><h3 className="mt-6 text-xl font-bold text-slate-900">{heading}</h3><p className="mt-3 leading-7 text-slate-600">{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Frequently Asked Questions</h2>
          <div className="mt-8 divide-y divide-slate-200 rounded-2xl bg-white px-6 shadow-sm">{faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="cursor-pointer list-none pr-8 font-bold text-slate-800 marker:hidden">{question}</summary><p className="mt-3 leading-7 text-slate-600">{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="bg-[#004aad] py-16 text-center text-white sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8"><h2 className="text-3xl font-bold sm:text-4xl">Ready to Understand Your Institution&apos;s Placement Readiness?</h2><p className="mt-6 text-lg leading-8 text-blue-100">Every successful transformation starts with the right conversation. Book a Diagnostic Call with Vednovaa and discover how your institution can build industry-ready graduates through a structured consulting-first methodology.</p><Link to="/contactus" onClick={() => trackNavigation("diagnostic_cta_click", "/contactus")} className="mt-9 inline-flex rounded-full bg-white px-7 py-3.5 font-bold text-[#004aad] transition hover:bg-blue-50 focus:outline-none focus:ring-4 focus:ring-white/30">Book Diagnostic Call</Link></div>
      </section>

      <nav aria-label="Process navigation" className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 sm:flex-row sm:justify-between sm:px-8">
          <Link to="/process/a-cysec-simulation" onClick={() => trackNavigation("previous_process_click", "/process/a-cysec-simulation")} className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-3 font-semibold text-slate-700 transition hover:border-[#004aad] hover:text-[#004aad]"><ArrowLeft size={18} aria-hidden="true" />Previous Process</Link>
          <a href="/#process-journey" onClick={() => trackNavigation("back_to_process_click", "/#process-journey")} className="inline-flex items-center justify-center rounded-full border border-[#004aad] px-5 py-3 font-semibold text-[#004aad] transition hover:bg-blue-50">Back to Process Journey</a>
          <Link to="/process/pra" onClick={() => trackNavigation("next_process_click", "/process/pra")} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#004aad] px-5 py-3 font-semibold text-white transition hover:bg-[#003b8a]">Next Process<ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </nav>
    </main>
  );
}
