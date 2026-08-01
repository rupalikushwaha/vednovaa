import React, { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Cpu,
  Lightbulb,
  Target,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getPageParameters, trackEvent } from "../utils/analytics";

const title = "Placement Readiness Accelerator Program (PRAP) | Vednovaa";
const description = "Convert assessment insights into practical learning through Vednovaa's PRAP, with hands-on training, industry exposure, projects and skill development.";
const openGraphDescription =
  "Accelerate student readiness through hands-on training, industry-focused learning, practical projects and outcome-based skill development.";
const twitterDescription =
  "Turn placement-readiness findings into practical learning and skill development through Vednovaa's PRAP.";
const canonical = "https://www.vednovaa.com/process/prap";
const faqs = [
  [
    "What is PRAP?",
    "PRAP is Vednovaa’s Placement Readiness Accelerator Program. It is a structured two-day practical program designed to improve student clarity, application, confidence and industry readiness.",
  ],
  [
    "How long is PRAP?",
    "PRAP is generally conducted over two days, with approximately nine hours of engagement each day including a one-hour break. The exact schedule may vary according to the institution and selected track.",
  ],
  [
    "Is PRAP a workshop?",
    "PRAP is more structured than a normal workshop. It combines industry context, concept learning, hands-on practice, real-world tasks, Hackathon participation and TDE-based observation.",
  ],
  [
    "Why is PRA conducted before PRAP?",
    "PRA helps Vednovaa understand student readiness, department priorities and institutional challenges. PRAP is recommended only when the assessment findings show that a structured intervention is required.",
  ],
  [
    "How much of PRAP is practical?",
    "PRAP is designed with approximately 80% practical participation and 20% essential theory. The exact balance may vary slightly according to the topic, student level and activity requirements.",
  ],
  [
    "Which departments can participate in PRAP?",
    "PRAP can be adapted for Mechanical Engineering, CSE, IT, Engineering, Mechatronics, Commerce, Management and other suitable departments based on the institution’s requirements.",
  ],
  [
    "Does every department receive the same program?",
    "No. The content, activities and readiness track are adapted according to the department, student level, assessment findings and institutional objectives.",
  ],
  [
    "Is a Hackathon included in PRAP?",
    "Yes. PRAP generally includes a three-to-four-hour Hackathon on Day 2, allowing students to apply what they have learned to a structured challenge.",
  ],
  [
    "What is the role of TDE in PRAP?",
    "TDE helps Vednovaa observe student and team performance during the Hackathon, including decision-making, practical execution, problem-solving and collaboration.",
  ],
  [
    "Does PRAP guarantee placements?",
    "No. PRAP does not guarantee placements. It is designed to improve practical exposure, readiness, confidence and alignment with industry expectations.",
  ],
  [
    "Do students receive certificates?",
    "Certificates may be included according to the institution’s agreed program scope.",
  ],
  [
    "Can PRAP be customised?",
    "PRAP can be adapted according to the department, readiness findings, selected technology track, student level and institutional priorities.",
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
          name: "Placement Readiness Accelerator Program",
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
const List = ({ items }) => (
  <ul className="grid gap-3 sm:grid-cols-2">
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <CheckCircle2 className="mt-1 shrink-0 text-[#004aad]" size={19} />
        {item}
      </li>
    ))}
  </ul>
);
const Cards = ({ items }) => (
  <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
    {items.map(([heading, copy]) => (
      <article
        key={heading}
        className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm"
      >
        <Lightbulb className="text-[#004aad]" size={26} />
        <h3 className="mt-5 text-xl font-bold text-slate-900">{heading}</h3>
        <p className="mt-3 leading-7 text-slate-600">{copy}</p>
      </article>
    ))}
  </div>
);

export default function PlacementReadinessAcceleratorProgram() {
  const sent = useRef(false);
  useEffect(() => {
    if (!sent.current) {
      sent.current = true;
      trackEvent("prap_page_view", {
        ...getPageParameters(),
        page_type: "process",
        process_name: "prap",
      });
    }
  }, []);
  const track = (event, text, destination, location) =>
    trackEvent(event, {
      ...getPageParameters(),
      button_text: text,
      destination,
      button_location: location,
      process_name: "prap",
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
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={twitterDescription} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
        <div className="max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-[#004aad]">
            Step 4 of the Vednovaa Process
          </p>
          <p className="mt-4 text-lg font-bold text-orange-500">PRAP</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Placement Readiness Accelerator Program
          </h1>
          <p className="mt-5 text-2xl font-semibold leading-snug text-[#004aad] sm:text-3xl">
            Move Students from Understanding to Practical Readiness
          </p>
          <div className="mt-8 max-w-3xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              Vednovaa's Placement Readiness Accelerator Program, or PRAP, turns
              identified readiness gaps into focused practical learning. The
              program combines industry-relevant concepts, hands-on execution,
              mentor guidance, real-world application and outcome-based
              activities to improve student confidence, capability and placement
              readiness.
            </p>
            <p>
              Instead of delivering another generic workshop, PRAP focuses on
              practical application, decision-making, participation, confidence
              and real-world execution.
            </p>
            <p>
              Students do not only listen. They understand, practise, apply,
              build and perform.
            </p>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contactus"
              onClick={() =>
                track(
                  "prap_primary_cta_click",
                  "Discuss PRAP for Your Institution",
                  "/contactus",
                  "hero",
                )
              }
              className="inline-flex justify-center rounded-full bg-[#004aad] px-7 py-3.5 font-bold text-white"
            >
              Discuss PRAP for Your Institution
            </Link>
            <a
              href="#prap-structure"
              className="inline-flex justify-center rounded-full border border-[#004aad] px-7 py-3.5 font-bold text-[#004aad]"
            >
              Explore the Two-Day Structure
            </a>
          </div>
        </div>
      </section>
      <section className="bg-blue-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Why PRAP Begins After Assessment
          </h2>
          <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              Vednovaa does not recommend PRAP before understanding the
              institution. The process begins with a{" "}
              <Link
                to="/process/diagnostic-call"
                className="font-bold text-[#004aad] underline"
              >
                Diagnostic Call
              </Link>
              , followed by PRA and the Placement Readiness Report.
            </p>
            <p>
              These stages help identify student readiness gaps, department
              priorities, practical skill challenges, faculty observations,
              placement concerns, industry alignment issues and improvement
              areas that require focused intervention.
            </p>
            <p>
              Only when the findings indicate a clear need for structured
              practical development is PRAP recommended. This prevents
              institutions from investing in a program that may not address the
              actual problem.
            </p>
          </div>
          <p className="mt-8 max-w-4xl rounded-2xl border-l-4 border-orange-400 bg-white p-6 text-xl font-bold text-[#004aad]">
            PRAP is not selected first and justified later. It is recommended
            only when the evidence supports it.
          </p>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">What is PRAP?</h2>
          <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              PRAP stands for Placement Readiness Accelerator Program. It is
              Vednovaa’s intensive two-day on-campus learning experience
              designed to help students become more confident, practical and
              industry-ready.
            </p>
            <p>
              The program combines industry context, concept clarity, practical
              execution, real-world tasks, team participation, decision-making,
              problem-solving, Hackathon-based evaluation and structured
              observation through{" "}
              <Link
                to="/process/tde"
                className="font-bold text-[#004aad] underline"
              >
                TDE
              </Link>
              .
            </p>
            <p>
              PRAP is designed to close the gap between what students know and
              what they can actually do. The aim is not to complete the maximum
              number of topics. The aim is to help students understand important
              concepts, apply them practically and demonstrate their thinking in
              a real challenge.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Why Normal Workshops Often Fail to Create Readiness
          </h2>
          <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              Many workshops focus mainly on presentation, topic coverage and
              attendance. Students may understand the session but still struggle
              when asked to apply the concept independently, solve an unfamiliar
              problem, make a technical decision, work under time limits,
              present their reasoning, collaborate with a team, convert theory
              into a working output or respond to industry-style challenges.
            </p>
            <p>
              This creates a gap between learning and performance. PRAP is
              designed to reduce that gap by making practical execution a
              central part of the program.
            </p>
          </div>
          <p className="mt-8 rounded-2xl bg-white p-6 text-xl font-bold text-[#004aad]">
            A workshop may explain the concept. PRAP asks the student to
            understand it, use it and demonstrate it.
          </p>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            The CORE Learning Framework
          </h2>
          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              [
                "C",
                "Concept",
                "Students first understand the essential idea, its purpose and where it is used in the real world.",
              ],
              [
                "O",
                "Operation",
                "Students observe how the concept works through guided examples, demonstrations and practical exercises.",
              ],
              [
                "R",
                "Real-World Execution",
                "Students apply the concept to tasks, scenarios and practical challenges related to industry situations.",
              ],
              [
                "E",
                "Evaluation",
                "Student participation, decision-making, execution and performance are observed through activities, Hackathon and TDE.",
              ],
            ].map(([letter, heading, copy]) => (
              <article key={letter} className="rounded-3xl bg-blue-50 p-6">
                <p className="text-3xl font-black text-orange-500">{letter}</p>
                <h3 className="mt-5 text-xl font-bold text-[#004aad]">
                  {heading}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">{copy}</p>
              </article>
            ))}
          </div>
          <p className="mt-7 text-lg leading-8 text-slate-700">
            CORE ensures that learning does not stop at explanation. Every
            important concept moves towards practical use and observable
            performance.
          </p>
        </div>
      </section>
      <section id="prap-structure" className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Two-Day PRAP Structure
          </h2>
          <div className="mt-9 grid gap-6 lg:grid-cols-2">
            {[
              [
                "DAY 1",
                "Build Understanding and Practical Confidence",
                "Approximately 9 hours including a one-hour break",
                "Day 1 introduces students to the selected industry-readiness track and builds the foundation required for practical participation.",
                [
                  "Industry and role context.",
                  "Current workplace expectations.",
                  "Core concept introduction.",
                  "Guided demonstrations.",
                  "Hands-on activities.",
                  "Practical exercises.",
                  "Tool or platform familiarisation.",
                  "Problem-solving tasks.",
                  "Team interaction.",
                  "Short checkpoints and discussions.",
                  "Preparation for the advanced activities on Day 2.",
                ],
                "Students move from basic awareness to guided practical application.",
              ],
              [
                "DAY 2",
                "Apply, Build and Perform",
                "Approximately 9 hours including a one-hour break",
                "Day 2 strengthens practical application and prepares students for a real challenge.",
                [
                  "Advanced concepts.",
                  "Practical implementation.",
                  "Industry scenarios.",
                  "Team-based tasks.",
                  "Decision-making exercises.",
                  "Applied problem-solving.",
                  "Hackathon briefing.",
                  "Three-to-four-hour Hackathon.",
                  "TDE-based observation.",
                  "Final review and reflection.",
                ],
                "Students demonstrate how they think, apply concepts, collaborate and perform under a structured challenge.",
              ],
            ].map(([day, heading, duration, intro, items, outcome]) => (
              <article key={day} className="rounded-3xl bg-white p-7 shadow-sm">
                <p className="font-bold text-orange-500">{day}</p>
                <h3 className="mt-4 text-2xl font-bold text-[#004aad]">
                  {heading}
                </h3>
                <p className="mt-3 font-semibold text-slate-700">
                  Suggested Duration: {duration}
                </p>
                <p className="mt-5 leading-7 text-slate-600">{intro}</p>
                <ul className="mt-5 list-disc space-y-1 pl-5 text-slate-600">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-5 rounded-xl bg-blue-50 p-4 font-semibold text-[#004aad]">
                  Day {day.slice(-1)} Outcome: {outcome}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm italic text-slate-600">
            The exact schedule may vary according to department, student level,
            readiness findings and selected program track.
          </p>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            How Students Learn During PRAP
          </h2>
          <Cards
            items={[
              [
                "Industry Context",
                "Students understand where the selected skill is used, which roles require it and why it matters in the workplace.",
              ],
              [
                "Guided Learning",
                "Mentors simplify concepts and demonstrate practical use before students begin independent execution.",
              ],
              [
                "Hands-On Practice",
                "Students work directly on tasks, tools, scenarios or environments instead of only watching demonstrations.",
              ],
              [
                "Real-World Scenarios",
                "Activities are connected to practical industry situations so students can understand the purpose behind each task.",
              ],
              [
                "Team-Based Execution",
                "Students collaborate, communicate, divide responsibilities and make decisions under defined timelines.",
              ],
              [
                "Performance Evaluation",
                "The Hackathon and TDE help observe how students think, participate, execute and respond to challenges.",
              ],
            ]}
          />
        </div>
      </section>
      <section className="bg-blue-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            80% Practical. 20% Essential Theory.
          </h2>
          <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              PRAP is designed around practical participation. Theory is
              included only where it helps students understand the concept,
              tool, task or scenario.
            </p>
            <List
              items={[
                "Live demonstrations.",
                "Hands-on tasks.",
                "Guided practice.",
                "Real examples.",
                "Student participation.",
                "Team execution.",
                "Problem-solving.",
                "Practical application.",
                "Hackathon performance.",
              ]}
            />
            <p>
              The purpose is not to reduce the importance of theory. The purpose
              is to ensure that students can use what they learn.
            </p>
          </div>
          <p className="mt-8 rounded-2xl bg-white p-6 text-xl font-bold text-[#004aad]">
            Students remember more when they practise, apply and perform.
          </p>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            PRAP Versus a Generic Workshop
          </h2>
          <div className="mt-9 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-left">
              <thead className="bg-[#004aad] text-white">
                <tr>
                  <th className="px-6 py-4">Generic Workshop</th>
                  <th className="px-6 py-4">Vednovaa PRAP</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [
                    "Selected before understanding the institution.",
                    "Recommended after Diagnostic Call, PRA and Report.",
                  ],
                  [
                    "Mostly presentation and topic delivery.",
                    "Focused on practical participation and execution.",
                  ],
                  [
                    "Same structure for every group.",
                    "Adapted according to department and readiness findings.",
                  ],
                  [
                    "Learning often ends with the session.",
                    "Includes Hackathon, TDE and post-program direction.",
                  ],
                  [
                    "Success measured by attendance or feedback.",
                    "Focuses on participation, application and observable performance.",
                  ],
                  [
                    "Students mainly listen.",
                    "Students understand, practise, apply and perform.",
                  ],
                ].map(([generic, prap]) => (
                  <tr key={generic} className="border-t border-slate-200">
                    <td className="px-6 py-5 text-slate-600">{generic}</td>
                    <td className="px-6 py-5 font-semibold text-[#004aad]">
                      {prap}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-8 text-lg leading-8 text-slate-700">
            PRAP is not designed to fill two days. It is designed to use those
            two days to create visible movement in student readiness.
          </p>
        </div>
      </section>
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            How PRAP Connects with TDE and the Hackathon
          </h2>
          <ol className="mt-9 flex min-w-max items-center gap-3 overflow-x-auto pb-3">
            {[
              "PRAP Learning",
              "Guided Practice",
              "Real-World Tasks",
              "Hackathon Challenge",
              "TDE Observation",
              "Student and Group Insights",
            ].map((item, index, items) => (
              <React.Fragment key={item}>
                <li className="flex w-40 shrink-0 justify-center rounded-2xl bg-white px-4 py-6 text-center font-bold text-[#004aad]">
                  {item}
                </li>
                {index < items.length - 1 && (
                  <ArrowRight className="shrink-0 text-orange-500" />
                )}
              </React.Fragment>
            ))}
          </ol>
          <div className="mt-8 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              The Hackathon is not a separate entertainment activity added at
              the end. It is the practical evaluation stage of PRAP. Students
              use the concepts, tools and thinking developed during the program
              to respond to a structured challenge.
            </p>
            <p>
              TDE helps Vednovaa observe how students understand the problem,
              make decisions, divide responsibilities, apply concepts, record
              their reasoning, execute under time limits, collaborate with the
              team and present the final outcome.
            </p>
          </div>
          <Link
            to="/process/tde"
            onClick={() =>
              track(
                "prap_tde_cta_click",
                "Explore the Talent Development Engine",
                "/process/tde",
                "tde_flow",
              )
            }
            className="mt-8 inline-flex rounded-full bg-[#004aad] px-7 py-3.5 font-bold text-white"
          >
            Explore the Talent Development Engine
          </Link>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Why Institutions Choose Vednovaa’s PRAP
          </h2>
          <Cards
            items={[
              [
                "Assessment-Led",
                "The program is recommended after understanding the institution’s actual readiness gaps.",
              ],
              [
                "Practical by Design",
                "Students spend most of the program practising, applying and solving rather than only listening.",
              ],
              [
                "Outcome-Focused",
                "PRAP connects learning with the Hackathon, TDE and observable student performance.",
              ],
            ]}
          />
          <p className="mt-8 text-lg font-semibold text-[#004aad]">
            Vednovaa does not measure success by how much content was delivered.
            We focus on what students understood, applied and demonstrated.
          </p>
        </div>
      </section>
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 divide-y divide-slate-200 rounded-2xl bg-white px-6 shadow-sm">
            {faqs.map(([question, answer]) => (
              <details key={question} className="py-5">
                <summary className="cursor-pointer list-none pr-8 font-bold text-slate-800">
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
            Build Readiness Through Practical Execution
          </h2>
          <p className="mt-6 text-lg leading-8 text-blue-100">
            PRAP helps students move beyond awareness and classroom
            understanding. Through structured learning, hands-on tasks,
            real-world scenarios, Hackathon participation and TDE-based
            observation, students receive the opportunity to understand, apply
            and demonstrate their capability.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/contactus"
              onClick={() =>
                track(
                  "prap_primary_cta_click",
                  "Discuss PRAP for Your Institution",
                  "/contactus",
                  "final_cta",
                )
              }
              className="inline-flex justify-center rounded-full bg-white px-7 py-3.5 font-bold text-[#004aad]"
            >
              Discuss PRAP for Your Institution
            </Link>
            <Link
              to="/process/tde"
              onClick={() =>
                track(
                  "prap_tde_cta_click",
                  "Explore TDE",
                  "/process/tde",
                  "final_cta",
                )
              }
              className="inline-flex justify-center rounded-full border border-white/50 px-7 py-3.5 font-bold text-white"
            >
              Explore TDE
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
            to="/process/reports"
            onClick={() =>
              track(
                "previous_process_click",
                "Previous Process",
                "/process/reports",
                "process_navigation",
              )
            }
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-3 font-semibold text-slate-700"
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
            to="/process/tde"
            onClick={() =>
              track(
                "next_process_click",
                "Next Process",
                "/process/tde",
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
