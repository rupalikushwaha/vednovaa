import React, { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileSearch,
  Lightbulb,
  LineChart,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getPageParameters, trackEvent } from "../utils/analytics";

const title = "Placement Readiness Report | Student Skill Gap Analysis | Vednovaa";
const description = "Receive a detailed Placement Readiness Report with student performance insights, skill gaps, department observations and recommended improvement priorities.";
const openGraphDescription =
  "Turn assessment findings into clear student performance insights, skill-gap analysis and improvement recommendations for colleges.";
const twitterDescription =
  "Understand student readiness gaps and improvement priorities through Vednovaa's Placement Readiness Report.";
const canonical = "https://www.vednovaa.com/process/reports";
const socialImage =
  "https://res.cloudinary.com/dmjunqp6p/image/upload/f_auto,q_80,w_300/v1780596718/VEDNOVAA_-_1-removebg-preview_tszg2f.png";
const questions = [
  "Which readiness gaps are affecting students most?",
  "Which strengths should be developed further?",
  "What should be addressed immediately?",
  "Which challenges are common across the department?",
  "Which issues are limited to a smaller student group?",
  "What intervention would be suitable?",
  "Should the institution begin with PRAP, a Hackathon, a focused workshop or another action?",
  "How can the institution avoid investing in an unsuitable program?",
];
const reportIncludes = [
  [
    "Executive Summary",
    "A concise overview of the institution’s current placement readiness, major findings and key priorities.",
  ],
  [
    "Management Observations",
    "A summary of placement goals, faculty inputs, institutional concerns and current initiatives discussed during the Management Audit.",
  ],
  [
    "Student Readiness Findings",
    "Observations from the Student Audit, including conceptual clarity, practical application, problem-solving, participation and confidence.",
  ],
  [
    "Strengths Identified",
    "Areas where students, departments or existing initiatives are already performing well and can be developed further.",
  ],
  [
    "Readiness Gaps",
    "Specific areas where students or departments require stronger support, exposure or practical intervention.",
  ],
  [
    "Priority Areas",
    "The most important issues that should be addressed first based on urgency, impact and institutional objectives.",
  ],
  [
    "Department-Level Insights",
    "Findings organised according to the participating department, student level and selected readiness track.",
  ],
  [
    "Recommended Next Steps",
    "Practical recommendations that may include PRAP, a Hackathon, a focused intervention, further assessment or another suitable action.",
  ],
];
const benefits = [
  [
    "Current Student Readiness",
    "A clearer understanding of how prepared students are for practical, technical and placement expectations.",
  ],
  [
    "Skill and Application Gaps",
    "Identification of areas where students understand concepts but struggle to apply them in practical situations.",
  ],
  [
    "Placement Priorities",
    "Clarity on which student, department or institutional challenges should be addressed first.",
  ],
  [
    "Department-Specific Needs",
    "A more focused understanding of how readiness differs across departments, student groups or academic levels.",
  ],
  [
    "Suitable Interventions",
    "Evidence to decide whether the institution needs PRAP, a Hackathon, focused training or another solution.",
  ],
  [
    "Better Resource Allocation",
    "Stronger decision-making before investing time, budget and faculty effort in placement-readiness initiatives.",
  ],
];
const faqs = [
  [
    "What is a Placement Readiness Report?",
    "A Placement Readiness Report is a structured analysis of the findings collected during Vednovaa’s Placement Readiness Assessment. It identifies strengths, readiness gaps, priority areas and recommended next steps.",
  ],
  [
    "How is the report prepared?",
    "The report is prepared by reviewing management inputs, faculty observations and student performance during the Management Audit and Student Audit.",
  ],
  [
    "Is the report a student mark sheet?",
    "No. The report is not a mark sheet or examination result. It focuses on overall readiness, practical application, institutional priorities and improvement areas.",
  ],
  [
    "Does every student receive an individual report?",
    "The reporting format depends on the scope agreed with the institution. The report may focus on the institution, department, student group or selected assessment categories.",
  ],
  [
    "What information does the report include?",
    "The report may include an executive summary, management observations, student readiness findings, strengths, gaps, priority areas, department-level insights and recommended next steps.",
  ],
  [
    "Does Vednovaa recommend PRAP in every report?",
    "No. PRAP is recommended only when the assessment findings show that a structured placement-readiness intervention is required.",
  ],
  [
    "Can the report cover multiple departments?",
    "Yes. The report can include findings for one or multiple departments. The structure may be adapted according to each department’s readiness track and assessment scope.",
  ],
  [
    "Who attends the report walkthrough?",
    "The walkthrough may include the Principal, Vice Principal, Dean, HOD, TPO, placement coordinator and other relevant academic or administrative stakeholders.",
  ],
  [
    "How does the report help college management?",
    "It gives management a structured understanding of student readiness, department needs and improvement priorities before investing in a training or placement intervention.",
  ],
  [
    "What happens after the report walkthrough?",
    "The institution reviews the findings and decides the next step. Depending on the evidence, Vednovaa may recommend PRAP, a Hackathon, a focused intervention, further assessment or no immediate action.",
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
          name: "Placement Readiness Report",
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
const Cards = ({ items }) => (
  <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
    {items.map(([heading, copy]) => (
      <article
        key={heading}
        className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm"
      >
        <FileSearch className="text-[#004aad]" size={26} aria-hidden="true" />
        <h3 className="mt-5 text-xl font-bold text-slate-900">{heading}</h3>
        <p className="mt-3 leading-7 text-slate-600">{copy}</p>
      </article>
    ))}
  </div>
);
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

export default function PlacementReadinessReport() {
  const seen = useRef(false);
  useEffect(() => {
    if (!seen.current) {
      seen.current = true;
      trackEvent("report_page_view", {
        ...getPageParameters(),
        page_type: "process",
        process_name: "report",
      });
    }
  }, []);
  const track = (name, text, destination, location) =>
    trackEvent(name, {
      ...getPageParameters(),
      button_text: text,
      destination,
      button_location: location,
      process_name: "report",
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
            Step 3 of the Vednovaa Process
          </p>
          <p className="mt-4 text-lg font-bold text-orange-500">Report</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Placement Readiness Report
          </h1>
          <p className="mt-5 text-2xl font-semibold leading-snug text-[#004aad] sm:text-3xl">
            Turn Assessment Findings into Clear Institutional Priorities
          </p>
          <div className="mt-8 max-w-3xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              The Vednovaa Placement Readiness Report converts assessment
              findings into clear and usable insights for the institution. It
              highlights student performance, key readiness gaps,
              department-level observations, improvement areas and recommended
              priorities so decision-makers can understand what needs attention
              before planning the next intervention.
            </p>
            <p>
              The report helps institutions understand where students currently
              stand, which gaps require attention and what actions should be
              prioritised.
            </p>
            <p>
              It gives academic leaders a clear foundation for making informed
              placement and skill-development decisions.
            </p>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contactus"
              onClick={() =>
                track(
                  "report_primary_cta_click",
                  "Request a Placement Readiness Assessment",
                  "/contactus",
                  "hero",
                )
              }
              className="inline-flex justify-center rounded-full bg-[#004aad] px-7 py-3.5 font-bold text-white transition hover:bg-[#003b8a]"
            >
              Request a Placement Readiness Assessment
            </Link>
            <a
              href="#report-structure"
              className="inline-flex justify-center rounded-full border border-[#004aad] px-7 py-3.5 font-bold text-[#004aad] transition hover:bg-blue-50"
            >
              Explore the Report Structure
            </a>
          </div>
        </div>
      </section>
      <section className="bg-blue-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Why Institutions Need More Than Assessment Data
          </h2>
          <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              Assessment alone does not create improvement. Institutions need to
              understand what the findings mean, which issues matter most and
              what should happen next.
            </p>
            <p>
              Raw scores, participation data and faculty feedback may provide
              information, but they do not always provide direction. Without
              structured interpretation, institutions may still struggle to
              answer:
            </p>
            <CheckList items={questions} />
            <p>
              The Placement Readiness Report converts assessment observations
              into a clear and practical decision-making document.
            </p>
          </div>
          <p className="mt-8 max-w-4xl rounded-2xl border-l-4 border-orange-400 bg-white p-6 text-xl font-bold leading-8 text-[#004aad]">
            Assessment identifies what is happening. The report explains what it
            means and what should happen next.
          </p>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            What is a Placement Readiness Report?
          </h2>
          <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              A Placement Readiness Report is Vednovaa’s structured analysis of
              the findings gathered during the{" "}
              <Link
                to="/process/pra"
                className="font-bold text-[#004aad] underline"
              >
                Placement Readiness Assessment
              </Link>
              .
            </p>
            <p>
              It combines management observations, faculty inputs, placement
              concerns, student participation, practical task performance,
              problem-solving behaviour, conceptual understanding, industry
              awareness and department-specific requirements.
            </p>
            <p>
              The purpose of the report is not to judge the institution or
              students. Its purpose is to provide clarity.
            </p>
            <CheckList
              items={[
                "Existing strengths.",
                "Readiness gaps.",
                "Practical skill challenges.",
                "Placement-related concerns.",
                "Department-level patterns.",
                "Student engagement observations.",
                "Priority improvement areas.",
                "Recommended next steps.",
              ]}
            />
            <p>
              The result is a clear view of the institution’s present readiness
              and the actions that can improve future outcomes.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            How the Report is Prepared
          </h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              [
                "Compile Management Findings",
                "Vednovaa reviews the goals, concerns and observations shared by institutional leaders, HODs, TPOs and faculty members during the Management Audit.",
              ],
              [
                "Review Student Performance",
                "Student participation, practical application, decision-making, confidence and task performance are reviewed from the Student Audit.",
              ],
              [
                "Identify Patterns and Gaps",
                "The findings are compared to identify common strengths, recurring challenges, department-specific issues and priority readiness gaps.",
              ],
              [
                "Prepare Recommendations",
                "Vednovaa organises the findings into a structured report with clear observations, priority areas and practical next steps.",
              ],
            ].map(([heading, copy], index) => (
              <li
                key={heading}
                className="rounded-3xl border border-blue-100 bg-white p-6"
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
          <p className="mt-8 rounded-2xl bg-blue-50 p-6 text-lg text-slate-700">
            The institution receives an evidence-based Placement Readiness
            Report followed by a detailed walkthrough.
          </p>
        </div>
      </section>
      <section id="report-structure" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            What the Report Includes
          </h2>
          <Cards items={reportIncludes} />
        </div>
      </section>
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            What the Report Helps Institutions Understand
          </h2>
          <Cards items={benefits} />
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            From Findings to Priorities
          </h2>
          <div className="mt-10 overflow-x-auto pb-3">
            <ol className="flex min-w-max items-center gap-3 text-center">
              {[
                "Management Inputs",
                "Student Audit Observations",
                "Strengths and Gaps",
                "Priority Areas",
                "Recommendations",
                "Institutional Decision",
              ].map((item, index, items) => (
                <React.Fragment key={item}>
                  <li className="flex w-40 shrink-0 items-center justify-center rounded-2xl bg-blue-50 px-4 py-6 font-bold leading-6 text-[#004aad]">
                    {item}
                  </li>
                  {index < items.length - 1 && (
                    <ArrowRight
                      className="shrink-0 text-orange-500"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              ))}
            </ol>
          </div>
          <p className="mt-2 text-sm text-slate-500 lg:hidden">
            Swipe horizontally to view the complete process.
          </p>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              The report does not simply list observations. It connects
              assessment findings with institutional goals.
            </p>
            <p>
              This helps decision-makers understand what is working, what is not
              working, why the gap may exist, which gap has the greatest effect,
              what should be addressed first and what type of intervention may
              be appropriate.
            </p>
            <p>
              This structure allows institutions to move from scattered
              information to focused action.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-blue-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            The Report Walkthrough
          </h2>
          <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              Vednovaa does not simply email the report and end the engagement.
              After sharing the Placement Readiness Report, we conduct a
              structured walkthrough with the institution’s academic and
              placement leadership.
            </p>
            <p>
              The walkthrough is designed to explain the main findings, clarify
              how conclusions were reached, discuss student and department
              strengths, review priority readiness gaps, answer questions from
              management and faculty, discuss the practical impact of each gap,
              review recommended next steps and help the institution decide
              whether an intervention is required.
            </p>
          </div>
          <p className="mt-8 max-w-4xl rounded-2xl border-l-4 border-orange-400 bg-white p-6 text-xl font-bold leading-8 text-[#004aad]">
            A report creates value only when the institution clearly understands
            the findings and can act on them.
          </p>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            What the Report Does Not Do
          </h2>
          <div className="mt-8 max-w-4xl text-lg leading-8 text-slate-700">
            <p>The Placement Readiness Report does not:</p>
            <CheckList
              items={[
                "Rank the institution against other colleges.",
                "Publicly compare students.",
                "Guarantee placements.",
                "Replace academic evaluation.",
                "Function as a student examination result.",
                "Force the institution to purchase a program.",
                "Recommend PRAP without assessment evidence.",
                "Use unsupported statistics or assumptions.",
                "Present every department with the same recommendation.",
              ]}
            />
            <p className="mt-6">
              The report is designed to support institutional decision-making.
              The institution remains in control of what action is taken next.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Report Versus Generic Feedback
          </h2>
          <div className="mt-9 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-left">
              <thead className="bg-[#004aad] text-white">
                <tr>
                  <th className="px-6 py-4">Generic Feedback</th>
                  <th className="px-6 py-4">
                    Vednovaa Placement Readiness Report
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  [
                    "Based mainly on participant opinion.",
                    "Based on management inputs and student assessment observations.",
                  ],
                  [
                    "Provides broad comments.",
                    "Provides structured strengths, gaps and priorities.",
                  ],
                  [
                    "Often limited to satisfaction levels.",
                    "Focuses on readiness, application and institutional needs.",
                  ],
                  [
                    "May not lead to clear action.",
                    "Includes recommended next steps.",
                  ],
                  [
                    "Same format for every group.",
                    "Can be adapted by department and readiness track.",
                  ],
                  [
                    "Usually shared without explanation.",
                    "Includes a detailed walkthrough with institutional stakeholders.",
                  ],
                ].map(([generic, report]) => (
                  <tr key={generic} className="border-t border-slate-200">
                    <td className="px-6 py-5 text-slate-600">{generic}</td>
                    <td className="px-6 py-5 font-semibold text-[#004aad]">
                      {report}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-8 text-lg leading-8 text-slate-700">
            Feedback tells you how a session was received. The Placement
            Readiness Report helps you decide what should happen next.
          </p>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            What Happens After the Report?
          </h2>
          <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              Once the institution understands and reviews the report findings,
              Vednovaa discusses the most suitable next step.
            </p>
            <CheckList
              items={[
                "Placement Readiness Accelerator Program.",
                "Department-focused practical intervention.",
                "Industry-readiness workshop.",
                "Hackathon.",
                "Talent Development Engine-based evaluation.",
                "A-CySec Simulation.",
                "Further observation or assessment.",
                "No immediate intervention.",
              ]}
            />
            <p>
              Vednovaa recommends only what is supported by the findings. If a
              structured placement-readiness intervention is required, the next
              stage is usually the{" "}
              <Link
                to="/process/prap"
                className="font-bold text-[#004aad] underline"
              >
                Placement Readiness Accelerator Program
              </Link>
              .
            </p>
          </div>
          <Link
            to="/process/prap"
            onClick={() =>
              track(
                "report_prap_cta_click",
                "Explore PRAP",
                "/process/prap",
                "after_report",
              )
            }
            className="mt-8 inline-flex rounded-full bg-[#004aad] px-7 py-3.5 font-bold text-white transition hover:bg-[#003b8a]"
          >
            Explore PRAP
          </Link>
        </div>
      </section>
      <section className="bg-blue-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Why Vednovaa’s Reporting Approach is Different
          </h2>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {[
              [
                LineChart,
                "Evidence-Based",
                "Recommendations are connected to management inputs and student assessment findings.",
              ],
              [
                ClipboardList,
                "Clear and Actionable",
                "The report explains the gap, its possible impact and the action that may be required.",
              ],
              [
                Users,
                "Consulting First",
                "Vednovaa helps the institution understand the situation before recommending a program.",
              ],
            ].map(([Icon, heading, copy]) => (
              <article
                key={heading}
                className="rounded-3xl bg-white p-7 shadow-sm"
              >
                <Icon className="text-[#004aad]" size={28} />
                <h3 className="mt-6 text-xl font-bold">{heading}</h3>
                <p className="mt-3 leading-7 text-slate-600">{copy}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-lg font-semibold leading-8 text-[#004aad]">
            We do not use the report to justify a preselected solution. We use
            the report to help the institution choose the right next step.
          </p>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            What Your Institution Will Gain
          </h2>
          <div className="mt-9">
            <CheckList
              items={[
                "A structured understanding of student placement readiness.",
                "Clear identification of strengths and gaps.",
                "Department-specific observations.",
                "Practical improvement priorities.",
                "Evidence for placement and training decisions.",
                "Better alignment between management, faculty and placement teams.",
                "Reduced risk of selecting unsuitable programs.",
                "Clear recommendations before implementation.",
                "A detailed walkthrough of findings.",
                "A stronger foundation for PRAP or another intervention.",
              ]}
            />
          </div>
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
            Turn Placement Findings into the Right Action
          </h2>
          <p className="mt-6 text-lg leading-8 text-blue-100">
            A structured report helps your institution understand what students
            need, which priorities matter most and what should happen next.
            Begin with a Placement Readiness Assessment and receive clear,
            practical findings before selecting an intervention.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/contactus"
              onClick={() =>
                track(
                  "report_primary_cta_click",
                  "Request a Placement Readiness Assessment",
                  "/contactus",
                  "final_cta",
                )
              }
              className="inline-flex justify-center rounded-full bg-white px-7 py-3.5 font-bold text-[#004aad]"
            >
              Request a Placement Readiness Assessment
            </Link>
            <Link
              to="/process/prap"
              onClick={() =>
                track(
                  "report_prap_cta_click",
                  "Explore PRAP",
                  "/process/prap",
                  "final_cta",
                )
              }
              className="inline-flex justify-center rounded-full border border-white/50 px-7 py-3.5 font-bold text-white"
            >
              Explore PRAP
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
            to="/process/pra"
            onClick={() =>
              track(
                "previous_process_click",
                "Previous Process",
                "/process/pra",
                "process_navigation",
              )
            }
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-3 font-semibold text-slate-700 transition hover:border-[#004aad] hover:text-[#004aad]"
          >
            <ArrowLeft size={18} />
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
            className="inline-flex items-center justify-center rounded-full border border-[#004aad] px-5 py-3 font-semibold text-[#004aad]"
          >
            Back to Process Journey
          </a>
          <Link
            to="/process/prap"
            onClick={() =>
              track(
                "next_process_click",
                "Next Process",
                "/process/prap",
                "process_navigation",
              )
            }
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#004aad] px-5 py-3 font-semibold text-white"
          >
            Next Process
            <ArrowRight size={18} />
          </Link>
        </div>
      </nav>
    </main>
  );
}
