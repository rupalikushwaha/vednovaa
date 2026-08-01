import React, { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileSearch,
  Lightbulb,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getPageParameters, trackEvent } from "../utils/analytics";

const title = "Talent Development Engine (TDE) | Student Performance Analytics | Vednovaa";
const description = "Track student problem-solving, practical performance and readiness outcomes through Vednovaa's Talent Development Engine for measurable development insights.";
const openGraphDescription =
  "Measure how students think, perform and develop through Vednovaa's Talent Development Engine and practical performance analytics.";
const twitterDescription =
  "Track student practical performance and readiness outcomes using Vednovaa's Talent Development Engine.";
const canonical = "https://www.vednovaa.com/process/tde";
const observed = [
  [
    "Problem Understanding",
    "How clearly students understand the challenge, expected outcome, constraints and available information.",
  ],
  [
    "Decision-Making",
    "What choices students make during the task and whether those decisions are connected to clear reasoning.",
  ],
  [
    "Practical Application",
    "How effectively students apply concepts, tools and techniques during execution.",
  ],
  [
    "Problem-Solving",
    "How students respond when they face errors, uncertainty, incomplete information or unexpected difficulties.",
  ],
  [
    "Team Collaboration",
    "How responsibilities are shared, how students communicate and whether the team works towards a common outcome.",
  ],
  [
    "Ownership and Participation",
    "Whether students actively contribute, take responsibility and remain involved throughout the challenge.",
  ],
  [
    "Time and Task Management",
    "How students prioritise activities, manage limited time and move from planning to execution.",
  ],
  [
    "Outcome and Explanation",
    "What the team produces and how clearly students explain their approach, decisions and final result.",
  ],
];
const faqs = [
  [
    "What is the Talent Development Engine?",
    "The Talent Development Engine is Vednovaa’s structured framework for observing student and team performance during practical tasks and Hackathon challenges. It focuses on decision-making, problem-solving, collaboration and execution.",
  ],
  [
    "Is TDE an examination?",
    "No. TDE is not a university examination or theory test. It is used during practical activities to understand how students approach and perform a challenge.",
  ],
  [
    "Is TDE an AI-based scoring platform?",
    "TDE may use digital tools to organise challenges, decision records and observations, but it should not be presented as a fully automated AI judgement system unless that capability is currently implemented and verified.",
  ],
  [
    "What does TDE observe?",
    "TDE may observe problem understanding, decision-making, practical application, problem-solving, participation, teamwork, time management and the final explanation.",
  ],
  [
    "How is TDE used during a Hackathon?",
    "Students work on a practical challenge while key decisions, team participation, execution and outcomes are observed. This gives Vednovaa a more complete view than reviewing the final submission alone.",
  ],
  [
    "Does TDE provide individual student scores?",
    "The reporting format depends on the agreed scope, activity design and available evidence. Individual observations may be provided where student contribution can be adequately observed and supported.",
  ],
  [
    "Can TDE be used for different departments?",
    "Yes. The challenges and observation areas can be adapted for Mechanical Engineering, CSE, IT, Mechatronics, Commerce, Management and other suitable departments.",
  ],
  [
    "Does TDE rank students?",
    "TDE is not designed as a public student ranking system. Its purpose is to observe practical performance and identify areas for development.",
  ],
  [
    "Can TDE guarantee placement readiness?",
    "No. TDE provides practical performance observations, but it does not guarantee employability or placements.",
  ],
  [
    "How does TDE help faculty and management?",
    "TDE can help academic leaders understand how students apply concepts, work in teams, make decisions and respond to practical challenges.",
  ],
  [
    "What are ICG, DRS and IDL?",
    "ICG refers to the Industry Content Generator used to support practical challenge creation. DRS refers to Decision Record Submission, where students may document important choices. IDL refers to the Industry Decision Library, which may support structured review of possible approaches.",
  ],
  [
    "What happens after TDE evaluation?",
    "Vednovaa may review student and team performance, identify readiness patterns and discuss observations with the institution according to the agreed program scope.",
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
          name: "Talent Development Engine",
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
        <Lightbulb className="text-[#004aad]" size={26} />
        <h3 className="mt-5 text-xl font-bold text-slate-900">{heading}</h3>
        <p className="mt-3 leading-7 text-slate-600">{copy}</p>
      </article>
    ))}
  </div>
);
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
export default function TalentDevelopmentEngine() {
  const sent = useRef(false);
  useEffect(() => {
    if (!sent.current) {
      sent.current = true;
      trackEvent("tde_page_view", {
        ...getPageParameters(),
        page_type: "process",
        process_name: "tde",
      });
    }
  }, []);
  const track = (event, text, destination, location) =>
    trackEvent(event, {
      ...getPageParameters(),
      button_text: text,
      destination,
      button_location: location,
      process_name: "tde",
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
            Step 5 of the Vednovaa Process
          </p>
          <p className="mt-4 text-lg font-bold text-orange-500">TDE</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Talent Development Engine
          </h1>
          <p className="mt-5 text-2xl font-semibold leading-snug text-[#004aad] sm:text-3xl">
            Observe How Students Think, Decide and Execute
          </p>
          <div className="mt-8 max-w-3xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              Vednovaa's Talent Development Engine, or TDE, helps institutions
              understand how students think, apply concepts and perform during
              practical activities. It captures observable performance
              indicators such as problem-solving, decision-making, execution
              quality, collaboration and learning progress to create measurable
              development insights.
            </p>
            <p>
              Vednovaa’s Talent Development Engine helps capture how students
              approach practical challenges during{" "}
              <Link
                to="/process/prap"
                className="font-bold text-[#004aad] underline"
              >
                PRAP
              </Link>{" "}
              and the{" "}
              <Link
                to="/process/hackathon"
                className="font-bold text-[#004aad] underline"
              >
                Hackathon
              </Link>
              .
            </p>
            <p>
              TDE focuses on the process behind performance, including problem
              understanding, decision-making, teamwork, practical execution and
              the reasoning used to reach an outcome.
            </p>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contactus"
              onClick={() =>
                track(
                  "tde_primary_cta_click",
                  "Discuss TDE for Your Institution",
                  "/contactus",
                  "hero",
                )
              }
              className="inline-flex justify-center rounded-full bg-[#004aad] px-7 py-3.5 font-bold text-white"
            >
              Discuss TDE for Your Institution
            </Link>
            <a
              href="#tde-observations"
              className="inline-flex justify-center rounded-full border border-[#004aad] px-7 py-3.5 font-bold text-[#004aad]"
            >
              Explore What TDE Observes
            </a>
          </div>
        </div>
      </section>
      <section className="bg-blue-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Why Final Output Alone Is Not Enough
          </h2>
          <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              In practical learning, two student teams may submit similar final
              outputs. However, the way they reached those outputs may be
              completely different.
            </p>
            <p>
              One team may understand the problem clearly, assign
              responsibilities effectively, make logical decisions, test
              different approaches, record its reasoning, adapt when something
              fails and complete the task through collaboration. Another may
              follow instructions without understanding, rely heavily on one
              participant, reach the answer through trial and error, struggle to
              explain decisions or submit an incomplete approach.
            </p>
            <p>
              A final result alone may not show these differences. TDE helps
              Vednovaa observe the process behind student performance.
            </p>
          </div>
          <p className="mt-8 rounded-2xl border-l-4 border-orange-400 bg-white p-6 text-xl font-bold text-[#004aad]">
            The final answer shows what students produced. TDE helps reveal how
            they arrived there.
          </p>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            What is the Talent Development Engine?
          </h2>
          <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              The Talent Development Engine is Vednovaa’s structured framework
              for observing student and team performance during practical tasks
              and Hackathon challenges.
            </p>
            <List
              items={[
                "Understanding of the problem.",
                "Decisions made during execution.",
                "Reasons behind those decisions.",
                "Task allocation within the team.",
                "Practical implementation.",
                "Problem-solving approach.",
                "Response to errors or obstacles.",
                "Collaboration and participation.",
                "Time management.",
                "Final solution and presentation.",
              ]}
            />
            <p>
              The objective is not to assign a single label to a student. The
              objective is to gain a clearer understanding of how students
              perform when they are required to apply knowledge in a practical
              environment. TDE supports development by making the student’s
              approach more visible.
            </p>
          </div>
        </div>
      </section>
      <section id="tde-observations" className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">What TDE Observes</h2>
          <Cards items={observed} />
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            How TDE Works During PRAP and the Hackathon
          </h2>
          <ol className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {[
              [
                "Challenge is Introduced",
                "Students receive a practical problem, scenario or task aligned with the selected department and readiness track.",
              ],
              [
                "Teams Understand and Plan",
                "Students review the problem, discuss possible approaches, divide responsibilities and prepare an execution plan.",
              ],
              [
                "Decisions are Recorded",
                "Key choices, assumptions and reasoning may be documented through structured decision records or guided submissions.",
              ],
              [
                "Execution is Observed",
                "Mentors and the TDE process observe participation, collaboration, problem-solving, practical application and response to challenges.",
              ],
              [
                "Outcome is Reviewed",
                "The final solution is reviewed alongside the team’s decisions, working process and explanation.",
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
          <p className="mt-8 rounded-2xl bg-blue-50 p-6 text-lg text-slate-700">
            Vednovaa gains a more complete view of how students think and
            perform during practical work.
          </p>
        </div>
      </section>
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">TDE Components</h2>
          <Cards
            items={[
              [
                "Industry Content Generator (ICG)",
                "The Industry Content Generator supports the creation of practical challenges, scenarios and problem statements aligned with the selected learning track. Its role is to create a clear context for student execution.",
              ],
              [
                "Decision Record Submission (DRS)",
                "Decision Record Submission allows students or teams to document important choices made during the challenge, including the decision, reasoning, alternatives, influencing information and result.",
              ],
              [
                "Industry Decision Library (IDL)",
                "The Industry Decision Library organises approved examples, approaches or reference decisions connected to practical scenarios. Different valid approaches may exist.",
              ],
            ]}
          />
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            TDE is Not a Normal Test
          </h2>
          <div className="mt-9 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-left">
              <thead className="bg-[#004aad] text-white">
                <tr>
                  <th className="px-6 py-4">Traditional Test</th>
                  <th className="px-6 py-4">Vednovaa TDE</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [
                    "Focuses mainly on the final answer.",
                    "Reviews both the final outcome and the process used.",
                  ],
                  [
                    "Usually completed individually.",
                    "Can observe individual participation within team execution.",
                  ],
                  [
                    "Measures recall or written response.",
                    "Focuses on application, reasoning, decisions and execution.",
                  ],
                  [
                    "Uses fixed correct or incorrect answers.",
                    "Can recognise different valid approaches where reasoning is clear.",
                  ],
                  [
                    "Often completed in a controlled examination format.",
                    "Used during practical tasks and Hackathon challenges.",
                  ],
                  [
                    "Produces marks or grades.",
                    "Produces structured observations and performance insights.",
                  ],
                ].map(([test, tde]) => (
                  <tr key={test} className="border-t border-slate-200">
                    <td className="px-6 py-5 text-slate-600">{test}</td>
                    <td className="px-6 py-5 font-semibold text-[#004aad]">
                      {tde}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-8 text-lg leading-8 text-slate-700">
            TDE does not replace academic assessment. It adds visibility into
            practical performance that normal tests may not capture.
          </p>
        </div>
      </section>
      <section className="bg-blue-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Individual and Team-Level Observation
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl bg-white p-7 shadow-sm">
              <Users className="text-[#004aad]" size={28} />
              <h3 className="mt-5 text-xl font-bold">
                Individual Observations
              </h3>
              <List
                items={[
                  "Participation.",
                  "Responsibility taken.",
                  "Decision contribution.",
                  "Practical execution.",
                  "Communication.",
                  "Problem-solving involvement.",
                  "Understanding of assigned work.",
                  "Ability to explain decisions.",
                ]}
              />
            </article>
            <article className="rounded-3xl bg-white p-7 shadow-sm">
              <ClipboardList className="text-[#004aad]" size={28} />
              <h3 className="mt-5 text-xl font-bold">Team Observations</h3>
              <List
                items={[
                  "Task allocation.",
                  "Collaboration.",
                  "Planning.",
                  "Shared decision-making.",
                  "Response to challenges.",
                  "Time management.",
                  "Integration of individual work.",
                  "Quality of the final outcome.",
                  "Quality of the final explanation.",
                ]}
              />
            </article>
          </div>
          <p className="mt-6 text-sm italic text-slate-600">
            The level of individual observation depends on the agreed activity
            structure, mentor visibility and information recorded during the
            challenge.
          </p>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            How TDE Connects with the Hackathon
          </h2>
          <ol className="mt-9 flex min-w-max items-center gap-3 overflow-x-auto pb-3">
            {[
              "PRAP Learning",
              "Hands-On Practice",
              "Hackathon Challenge",
              "TDE Observation",
              "Performance Insights",
            ].map((item, index, items) => (
              <React.Fragment key={item}>
                <li className="flex w-40 shrink-0 justify-center rounded-2xl bg-blue-50 px-4 py-6 text-center font-bold text-[#004aad]">
                  {item}
                </li>
                {index < items.length - 1 && (
                  <ArrowRight className="shrink-0 text-orange-500" />
                )}
              </React.Fragment>
            ))}
          </ol>
          <p className="mt-8 max-w-4xl text-lg leading-8 text-slate-700">
            The Hackathon creates the environment where students must apply what
            they have learned. TDE helps observe what happens inside that
            environment: how students interpret the challenge, plan, decide,
            execute, respond to failure, collaborate, produce and explain the
            final result.
          </p>
          <Link
            to="/process/hackathon"
            onClick={() =>
              track(
                "tde_hackathon_cta_click",
                "Explore the Hackathon",
                "/process/hackathon",
                "hackathon_flow",
              )
            }
            className="mt-8 inline-flex rounded-full bg-[#004aad] px-7 py-3.5 font-bold text-white"
          >
            Explore the Hackathon
          </Link>
        </div>
      </section>
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            What TDE Does Not Claim
          </h2>
          <div className="mt-8 max-w-4xl text-lg leading-8 text-slate-700">
            <List
              items={[
                "Guarantee student employability.",
                "Guarantee placements.",
                "Replace academic marks.",
                "Replace faculty judgement.",
                "Diagnose personality.",
                "Function as a psychological assessment.",
                "Rank students publicly.",
                "Decide whether a student should be hired.",
                "Provide a perfect measure of every student’s capability.",
                "Treat one Hackathon performance as the complete picture of a student.",
                "Automatically label students as ready or not ready without context.",
              ]}
            />
            <p className="mt-6">
              TDE observations should be considered alongside the activity
              scope, mentor observations, student participation and
              institutional context.
            </p>
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Why Vednovaa Uses TDE
          </h2>
          <Cards
            items={[
              [
                "Process Matters",
                "Vednovaa looks beyond the final answer to understand how students reached it.",
              ],
              [
                "Practical Performance",
                "TDE focuses on application, decisions, collaboration and execution in a real challenge environment.",
              ],
              [
                "Development Direction",
                "Observations help identify what students and departments may need to strengthen next.",
              ],
            ]}
          />
          <p className="mt-8 text-lg font-semibold text-[#004aad]">
            TDE does not exist to label students. It exists to make practical
            performance more visible and useful for development.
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
            See More Than the Final Answer
          </h2>
          <p className="mt-6 text-lg leading-8 text-blue-100">
            TDE helps institutions understand how students think, decide,
            collaborate and execute during practical challenges. Use structured
            observation to identify strengths, performance gaps and the
            development areas that matter most.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/contactus"
              onClick={() =>
                track(
                  "tde_primary_cta_click",
                  "Discuss TDE for Your Institution",
                  "/contactus",
                  "final_cta",
                )
              }
              className="inline-flex justify-center rounded-full bg-white px-7 py-3.5 font-bold text-[#004aad]"
            >
              Discuss TDE for Your Institution
            </Link>
            <Link
              to="/process/hackathon"
              onClick={() =>
                track(
                  "tde_hackathon_cta_click",
                  "Explore the Hackathon",
                  "/process/hackathon",
                  "final_cta",
                )
              }
              className="inline-flex justify-center rounded-full border border-white/50 px-7 py-3.5 font-bold text-white"
            >
              Explore the Hackathon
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
            to="/process/prap"
            onClick={() =>
              track(
                "previous_process_click",
                "Previous Process",
                "/process/prap",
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
            to="/process/hackathon"
            onClick={() =>
              track(
                "next_process_click",
                "Next Process",
                "/process/hackathon",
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
