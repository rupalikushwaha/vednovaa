import React, { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileSearch,
  GraduationCap,
  Lightbulb,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getPageParameters, trackEvent } from "../utils/analytics";

const title = "Placement Readiness Assessment (PRA) | Student Skill Evaluation | Vednovaa";
const description = "Evaluate student technical, practical and employability skills through Vednovaa's Placement Readiness Assessment to identify gaps before placements.";
const openGraphDescription =
  "Measure student technical, practical and employability readiness through Vednovaa's Placement Readiness Assessment for colleges.";
const twitterDescription =
  "Evaluate student skills and identify placement readiness gaps through Vednovaa's PRA.";
const canonical = "https://www.vednovaa.com/process/pra";
const socialImage =
  "https://res.cloudinary.com/dmjunqp6p/image/upload/f_auto,q_80,w_300/v1780596718/VEDNOVAA_-_1-removebg-preview_tszg2f.png";
const concerns = [
  "Are students ready for current industry expectations?",
  "Which skills are holding them back?",
  "Do students understand concepts but struggle to apply them?",
  "Are placement activities aligned with actual student needs?",
  "Which department requires immediate intervention?",
  "What should the institution prioritise first?",
];
const identifies = [
  "Existing strengths.",
  "Student readiness gaps.",
  "Practical application challenges.",
  "Placement-related concerns.",
  "Department-specific priorities.",
  "Industry alignment opportunities.",
  "Areas where focused intervention can improve outcomes.",
];
const assessmentAreas = [
  [
    "Conceptual Clarity",
    "Whether students understand the core ideas required for their department and career path.",
  ],
  [
    "Practical Application",
    "Whether students can apply classroom concepts to tasks, situations and real-world problems.",
  ],
  [
    "Problem-Solving",
    "How students approach unfamiliar challenges, analyse information and make decisions.",
  ],
  [
    "Industry Awareness",
    "Whether students understand current industry expectations, roles, tools and workplace requirements.",
  ],
  [
    "Placement Confidence",
    "How prepared students are to communicate, participate, present their thinking and face placement processes.",
  ],
  [
    "Institutional Alignment",
    "How well current academic, skill-development and placement initiatives align with student needs and industry expectations.",
  ],
];
const gains = [
  "Clear visibility into current student readiness.",
  "Better understanding of practical skill gaps.",
  "Department-specific observations.",
  "Evidence to support training and placement decisions.",
  "Identification of immediate and long-term priorities.",
  "Better alignment between academic efforts and industry expectations.",
  "Reduced risk of investing in generic programs.",
  "A structured foundation for the Placement Readiness Report.",
  "Clear direction before implementing PRAP.",
  "Stronger communication between management, faculty and placement teams.",
];
const tracks = [
  [
    "Mechanical Engineering",
    "Artificial Intelligence and OT Security",
    [
      "Application of AI in mechanical and industrial environments.",
      "Awareness of connected machines and industrial systems.",
      "Practical thinking.",
      "Industry and manufacturing readiness.",
    ],
  ],
  [
    "CSE / IT / Engineering",
    "Artificial Intelligence and Cyber Security",
    [
      "Technical understanding.",
      "Practical implementation.",
      "Problem-solving.",
      "Cybersecurity awareness.",
      "AI application readiness.",
    ],
  ],
  [
    "Mechatronics",
    "Artificial Intelligence and IoT Security",
    [
      "Connected devices.",
      "Automation thinking.",
      "AI applications.",
      "IoT security awareness.",
      "Practical system understanding.",
    ],
  ],
  [
    "Commerce and Management",
    "Artificial Intelligence",
    [
      "AI awareness.",
      "Business applications.",
      "Decision-making.",
      "Data understanding.",
      "Use of AI in modern business roles.",
    ],
  ],
];
const faqs = [
  [
    "What is a Placement Readiness Assessment?",
    "A Placement Readiness Assessment is a structured process used to understand how prepared students and departments are for placement and industry expectations. Vednovaa’s PRA combines management discussions with a practical student assessment.",
  ],
  [
    "Is PRA a training program?",
    "No. PRA is an assessment process. Its purpose is to identify strengths, gaps and priorities before any training or intervention is recommended.",
  ],
  [
    "What are the two parts of PRA?",
    "PRA includes a Management Audit and a two-hour Student Audit. The Management Audit captures institutional and faculty perspectives, while the Student Audit observes student readiness through practical activities.",
  ],
  [
    "How long does PRA take?",
    "The duration depends on the number of departments, stakeholders and students involved. The Student Audit is designed as a two-hour session, while the Management Audit is scheduled separately with relevant institutional representatives.",
  ],
  [
    "Who should participate in the Management Audit?",
    "The Management Audit may include the Principal, Vice Principal, Dean, HOD, TPO, placement coordinator and relevant faculty members.",
  ],
  [
    "How are students assessed?",
    "Students may participate in concept-based activities, practical tasks, problem-solving exercises, situational questions and department-specific assignments. The purpose is to observe readiness, not to conduct a traditional examination.",
  ],
  [
    "Does every department receive the same assessment?",
    "No. PRA can be adapted according to the department, student level, institution’s priorities and selected readiness track.",
  ],
  [
    "What does the institution receive after PRA?",
    "The institution receives a Placement Readiness Report containing key findings, readiness observations, identified gaps, improvement priorities and recommended next steps.",
  ],
  [
    "Does PRA automatically lead to PRAP?",
    "No. PRAP is recommended only when the assessment findings show that a structured intervention is required and the institution agrees with the recommendation.",
  ],
  [
    "Can multiple departments participate in PRA?",
    "Yes. Vednovaa can conduct PRA for one or multiple departments. The assessment structure and activities can be adapted for each participating department.",
  ],
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", name: title, description, url: canonical },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.vednovaa.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Process Journey",
          item: "https://www.vednovaa.com/#process-journey",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Placement Readiness Assessment",
          item: canonical,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ],
};
const CheckList = ({ items }) => (
  <ul className="grid gap-3 sm:grid-cols-2">
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <CheckCircle2
          className="mt-1 shrink-0 text-[#004aad]"
          size={19}
          aria-hidden="true"
        />
        {item}
      </li>
    ))}
  </ul>
);
const Card = ({ icon: Icon, heading, children }) => (
  <article className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm">
    <Icon className="text-[#004aad]" size={27} aria-hidden="true" />
    <h3 className="mt-5 text-xl font-bold text-slate-900">{heading}</h3>
    <div className="mt-3 leading-7 text-slate-600">{children}</div>
  </article>
);

export default function PlacementReadinessAssessment() {
  const hasTracked = useRef(false);
  useEffect(() => {
    if (!hasTracked.current) {
      hasTracked.current = true;
      trackEvent("pra_page_view", {
        ...getPageParameters(),
        page_type: "process",
        process_name: "pra",
      });
    }
  }, []);
  const track = (eventName, buttonText, destination, buttonLocation) =>
    trackEvent(eventName, {
      ...getPageParameters(),
      button_text: buttonText,
      destination,
      button_location: buttonLocation,
      process_name: "pra",
    });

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
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#004aad]">
            Step 2 of the Vednovaa Process
          </p>
          <p className="mt-4 text-lg font-bold text-orange-500">PRA</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Placement Readiness Assessment
          </h1>
          <p className="mt-5 text-2xl font-semibold leading-snug text-[#004aad] sm:text-3xl">
            Measure Readiness Before Planning the Intervention
          </p>
          <div className="mt-8 max-w-3xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              Vednovaa's Placement Readiness Assessment, or PRA, evaluates how
              prepared students are for real placement and industry
              expectations. The assessment identifies gaps in technical
              understanding, practical application, problem-solving,
              communication and employability readiness so colleges can take
              focused action instead of relying on assumptions.
            </p>
            <p>
              PRA brings together management observations and student
              performance to identify readiness gaps, practical skill
              challenges, industry alignment issues and improvement priorities.
            </p>
            <p>
              It gives institutions evidence before they invest in a training
              program or placement intervention.
            </p>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contactus"
              onClick={() =>
                track(
                  "pra_primary_cta_click",
                  "Request a PRA",
                  "/contactus",
                  "hero",
                )
              }
              className="inline-flex justify-center rounded-full bg-[#004aad] px-7 py-3.5 font-bold text-white transition hover:bg-[#003b8a] focus:outline-none focus:ring-4 focus:ring-[#004aad]/20"
            >
              Request a PRA
            </Link>
            <a
              href="#pra-process"
              onClick={() =>
                track(
                  "pra_report_cta_click",
                  "View the Assessment Process",
                  "#pra-process",
                  "hero",
                )
              }
              className="inline-flex justify-center rounded-full border border-[#004aad] px-7 py-3.5 font-bold text-[#004aad] transition hover:bg-blue-50 focus:outline-none focus:ring-4 focus:ring-[#004aad]/20"
            >
              View the Assessment Process
            </a>
          </div>
        </div>
      </section>

      <section className="bg-blue-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Why Colleges Need a Placement Readiness Assessment
          </h2>
          <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              Colleges conduct workshops, aptitude sessions, technical training
              and placement activities throughout the academic year. However,
              institutions may still find it difficult to answer important
              questions:
            </p>
            <CheckList items={concerns} />
            <p>
              Without clear answers, institutions may spend time and budget on
              programs that do not address the actual gap. PRA helps colleges
              move from assumptions to evidence. It gives academic leaders a
              structured view of student readiness, institutional priorities and
              the areas that require focused improvement.
            </p>
          </div>
          <p className="mt-8 max-w-4xl rounded-2xl border-l-4 border-orange-400 bg-white p-6 text-xl font-bold leading-8 text-[#004aad]">
            Do not begin with another program. Begin by understanding what your
            students actually need.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            What is a Placement Readiness Assessment?
          </h2>
          <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              Placement Readiness Assessment, or PRA, is Vednovaa’s structured
              process for evaluating how prepared students and departments are
              for industry and placement expectations.
            </p>
            <p>
              It is not an examination. It is not a ranking exercise. It is not
              designed to judge the institution, faculty or students.
            </p>
            <p>PRA is designed to identify:</p>
            <CheckList items={identifies} />
            <p>
              The assessment combines two important perspectives:{" "}
              <strong>Management and Faculty Perspective</strong> and{" "}
              <strong>Student Readiness Perspective</strong>. Together, these
              provide a more complete view of the institution than relying only
              on student scores, placement data or individual opinions.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            The Two Parts of PRA
          </h2>
          <div className="mt-9 grid gap-6 lg:grid-cols-2">
            <Card icon={Users} heading="Management Audit">
              <p>
                The Management Audit is a structured discussion with
                institutional leaders, HODs, TPOs, placement coordinators and
                relevant faculty members.
              </p>
              <p className="mt-4 font-bold text-slate-800">
                It helps Vednovaa understand:
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                <li>Institutional placement goals.</li>
                <li>Department priorities.</li>
                <li>Existing placement initiatives.</li>
                <li>Faculty observations.</li>
                <li>Student participation levels.</li>
                <li>Recruiter feedback.</li>
                <li>Skill-development challenges.</li>
                <li>Current training efforts.</li>
                <li>Management expectations.</li>
                <li>Areas requiring immediate attention.</li>
              </ul>
              <p className="mt-5 rounded-xl bg-blue-50 p-4 font-semibold text-[#004aad]">
                Outcome: A clear institutional view of the current placement and
                industry-readiness situation.
              </p>
            </Card>
            <Card
              icon={GraduationCap}
              heading="Student Audit – 2-Hour Assessment Session"
            >
              <p>
                The Student Audit is a practical two-hour session designed to
                observe how students understand, approach and perform tasks.
              </p>
              <p className="mt-4 font-bold text-slate-800">
                Instead of relying only on multiple-choice questions, the
                session may include:
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                <li>Short concept-based activities.</li>
                <li>Practical problem-solving tasks.</li>
                <li>Situational questions.</li>
                <li>Decision-making exercises.</li>
                <li>Technical or department-specific tasks.</li>
                <li>Participation and communication observations.</li>
                <li>Practical application of concepts.</li>
                <li>Student confidence and clarity.</li>
              </ul>
              <p className="mt-5 rounded-xl bg-blue-50 p-4 font-semibold text-[#004aad]">
                Outcome: Evidence of how students think, apply concepts, solve
                problems and respond to practical challenges.
              </p>
              <p className="mt-4 text-sm italic">
                The exact activity may vary according to the department, student
                level and selected readiness track.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section id="pra-process" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            How PRA Works
          </h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              [
                "Review the Diagnostic Call",
                "Vednovaa reviews the concerns, priorities and goals discussed during the Diagnostic Call.",
              ],
              [
                "Conduct the Management Audit",
                "We speak with relevant academic and placement stakeholders to understand the institution’s current system, expectations and challenges.",
              ],
              [
                "Conduct the Student Audit",
                "Students participate in a structured two-hour activity designed to observe readiness, practical application, confidence and problem-solving ability.",
              ],
              [
                "Analyse the Findings",
                "Vednovaa combines management inputs and student observations to identify strengths, gaps and recommended priorities.",
              ],
            ].map(([heading, copy], index) => (
              <li
                key={heading}
                className="rounded-3xl border border-blue-100 p-6"
              >
                <span className="font-bold text-orange-500">
                  STEP {index + 1}
                </span>
                <h3 className="mt-5 text-xl font-bold text-[#004aad]">
                  {heading}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">{copy}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-4xl rounded-2xl bg-blue-50 p-6 text-lg leading-8 text-slate-700">
            The findings are organised into the{" "}
            <Link
              to="/process/reports"
              className="font-bold text-[#004aad] underline"
            >
              Placement Readiness Report
            </Link>
            , which is the next stage of the Vednovaa process.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            What We Assess
          </h2>
          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {assessmentAreas.map(([heading, copy]) => (
              <Card key={heading} icon={Lightbulb} heading={heading}>
                {copy}
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            What Your Institution Will Gain
          </h2>
          <div className="mt-9">
            <CheckList items={gains} />
          </div>
          <p className="mt-8 max-w-4xl text-lg leading-8 text-slate-700">
            PRA does not force the institution into a program. It gives the
            institution enough clarity to decide what action is required and
            whether Vednovaa is the right partner for the next stage.
          </p>
        </div>
      </section>

      <section className="bg-blue-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Departments and Readiness Tracks
          </h2>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-700">
            PRA can be adapted according to the department, student level and
            institutional objective.
          </p>
          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {tracks.map(([department, trackName, focus]) => (
              <article
                key={department}
                className="rounded-3xl bg-white p-6 shadow-sm"
              >
                <h3 className="text-xl font-bold text-[#004aad]">
                  {department}
                </h3>
                <p className="mt-5 font-bold text-slate-800">Readiness Track</p>
                <p className="mt-1 text-slate-600">{trackName}</p>
                <p className="mt-5 font-bold text-slate-800">
                  Assessment Focus
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-600">
                  {focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-7 text-slate-700">
            These are department-focused readiness tracks, not fixed courses.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            PRA is Not a Training Program
          </h2>
          <div className="mt-9 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-left">
              <thead className="bg-[#004aad] text-white">
                <tr>
                  <th className="px-6 py-4">Normal Training Approach</th>
                  <th className="px-6 py-4">Vednovaa PRA Approach</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [
                    "Training starts with a fixed topic.",
                    "PRA starts by understanding the actual need.",
                  ],
                  [
                    "Same program for every student.",
                    "PRA observes department and student-specific readiness.",
                  ],
                  [
                    "Focus on attendance and content delivery.",
                    "PRA focuses on readiness, participation and application.",
                  ],
                  [
                    "Results are often limited to feedback.",
                    "PRA leads to structured findings and recommendations.",
                  ],
                  [
                    "Program is selected before assessment.",
                    "Intervention is recommended only after assessment.",
                  ],
                ].map(([normal, pra]) => (
                  <tr key={normal} className="border-t border-slate-200">
                    <td className="px-6 py-5 text-slate-600">{normal}</td>
                    <td className="px-6 py-5 font-semibold text-[#004aad]">
                      {pra}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-8 max-w-4xl text-lg leading-8 text-slate-700">
            The purpose of PRA is not to deliver content. The purpose is to help
            the institution decide what should happen next.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            What Happens After PRA?
          </h2>
          <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              After completing the Management Audit and Student Audit, Vednovaa
              studies the observations and prepares the Placement Readiness
              Report.
            </p>
            <p>The report provides:</p>
            <CheckList
              items={[
                "Key findings.",
                "Student readiness observations.",
                "Department-level gaps.",
                "Strengths identified during the assessment.",
                "Priority improvement areas.",
                "Recommended next steps.",
                "Suggested interventions where required.",
              ]}
            />
            <p>
              The report is then shared with the institution, followed by a
              detailed walkthrough. Only after this discussion may Vednovaa
              recommend{" "}
              <Link
                to="/process/prap"
                className="font-bold text-[#004aad] underline"
              >
                PRAP
              </Link>
              , a{" "}
              <Link
                to="/process/hackathon"
                className="font-bold text-[#004aad] underline"
              >
                Hackathon
              </Link>
              , a department-focused program or another suitable intervention.
            </p>
          </div>
          <Link
            to="/process/reports"
            onClick={() =>
              track(
                "pra_report_cta_click",
                "Explore the Placement Readiness Report",
                "/process/reports",
                "after_pra",
              )
            }
            className="mt-8 inline-flex rounded-full bg-[#004aad] px-7 py-3.5 font-bold text-white transition hover:bg-[#003b8a]"
          >
            Explore the Placement Readiness Report
          </Link>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Why Institutions Choose Vednovaa’s PRA
          </h2>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            <Card icon={FileSearch} heading="Evidence Before Recommendation">
              We assess the situation before suggesting a solution.
            </Card>
            <Card icon={Users} heading="Institution and Student Perspective">
              PRA combines management observations with actual student
              participation.
            </Card>
            <Card
              icon={ClipboardList}
              heading="Practical and Department-Focused"
            >
              The assessment is adapted according to department goals, student
              level and industry-readiness requirements.
            </Card>
          </div>
          <p className="mt-8 max-w-4xl text-lg font-semibold leading-8 text-[#004aad]">
            Vednovaa does not begin by asking what program you want. We begin by
            understanding what outcome your institution needs.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 divide-y divide-slate-200 rounded-2xl bg-white px-6 shadow-sm">
            {faqs.map(([question, answer]) => (
              <details key={question} className="py-5">
                <summary className="cursor-pointer list-none pr-8 font-bold text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004aad]">
                  {question}
                </summary>
                <p className="mt-3 leading-7 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#004aad] py-16 text-center text-white sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Understand Readiness Before Choosing the Solution
          </h2>
          <p className="mt-6 text-lg leading-8 text-blue-100">
            PRA gives your institution a structured view of student readiness,
            placement challenges and improvement priorities. Begin with
            evidence, gain clarity and make better decisions for your students
            and institution.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/contactus"
              onClick={() =>
                track(
                  "pra_primary_cta_click",
                  "Request a PRA",
                  "/contactus",
                  "final_cta",
                )
              }
              className="inline-flex justify-center rounded-full bg-white px-7 py-3.5 font-bold text-[#004aad] transition hover:bg-blue-50"
            >
              Request a PRA
            </Link>
            <Link
              to="/process/reports"
              onClick={() =>
                track(
                  "pra_report_cta_click",
                  "View the Placement Readiness Report",
                  "/process/reports",
                  "final_cta",
                )
              }
              className="inline-flex justify-center rounded-full border border-white/50 px-7 py-3.5 font-bold text-white transition hover:bg-white/10"
            >
              View the Placement Readiness Report
            </Link>
          </div>
        </div>
      </section>

      <nav
        aria-label="Process navigation"
        className="border-t border-slate-200 bg-white py-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 sm:flex-row sm:justify-between sm:px-8">
          <Link
            to="/process/diagnostic-call"
            onClick={() =>
              track(
                "previous_process_click",
                "Previous Process",
                "/process/diagnostic-call",
                "process_navigation",
              )
            }
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-3 font-semibold text-slate-700 transition hover:border-[#004aad] hover:text-[#004aad]"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Previous Process
          </Link>
          <a
            href="/#process-journey"
            onClick={() =>
              track(
                "back_to_process_click",
                "Back to Process Journey",
                "/#process-journey",
                "process_navigation",
              )
            }
            className="inline-flex items-center justify-center rounded-full border border-[#004aad] px-5 py-3 font-semibold text-[#004aad] transition hover:bg-blue-50"
          >
            Back to Process Journey
          </a>
          <Link
            to="/process/reports"
            onClick={() =>
              track(
                "next_process_click",
                "Next Process",
                "/process/reports",
                "process_navigation",
              )
            }
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#004aad] px-5 py-3 font-semibold text-white transition hover:bg-[#003b8a]"
          >
            Next Process
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </main>
  );
}
