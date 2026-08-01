import React, { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Trophy,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getPageParameters, trackEvent } from "../utils/analytics";

const title = "Industry Hackathon for Colleges | Practical Skill Evaluation | Vednovaa";
const description = "Enable students to solve real-world industry problems through Vednovaa's Hackathon while evaluating technical skills, teamwork, innovation and execution.";
const openGraphDescription =
  "Give students real-world problem-solving exposure through an industry-focused hackathon that evaluates skills, teamwork and execution.";
const twitterDescription =
  "Evaluate technical skills, teamwork and innovation through Vednovaa's industry-focused college hackathon.";
const canonical = "https://www.vednovaa.com/process/hackathon";
const faqs = [
  [
    "What is the Vednovaa Hackathon?",
    "The Vednovaa Hackathon is a structured practical challenge where students apply concepts learned during PRAP, work in teams, make decisions and present a final solution or outcome.",
  ],
  [
    "How long is the Hackathon?",
    "The Hackathon is generally conducted for approximately three to four hours during Day 2 of PRAP. The exact duration may vary according to the challenge and institution.",
  ],
  [
    "Is the Hackathon only for coding students?",
    "No. The Hackathon can include technical, AI, cybersecurity, industrial, automation, business and decision-making challenges for different departments.",
  ],
  [
    "Which departments can participate?",
    "The Hackathon can be adapted for Mechanical Engineering, CSE, IT, Engineering, Mechatronics, Commerce, Management and other suitable departments.",
  ],
  [
    "Is the Hackathon included in PRAP?",
    "Yes. A structured Hackathon is generally included as the practical evaluation stage of PRAP.",
  ],
  [
    "How are students evaluated?",
    "Evaluation may consider problem understanding, planning, decision-making, practical execution, teamwork, response to errors, final output and explanation.",
  ],
  [
    "What is the role of TDE?",
    "TDE helps Vednovaa observe student decisions, reasoning, participation, collaboration and practical execution during the Hackathon.",
  ],
  [
    "What happens if a team does not complete the challenge?",
    "The team's planning, decision-making, partial execution, teamwork and understanding may still provide meaningful performance insights. Completion is important, but it is not the only area observed.",
  ],
  [
    "Does the Hackathon guarantee placements?",
    "No. The Hackathon provides practical experience and performance visibility, but it does not guarantee placements or employability.",
  ],
  [
    "Are certificates or prizes included?",
    "Certificates, prizes or awards depend on the agreed institutional scope. They should not be displayed as guaranteed standard features unless confirmed.",
  ],
  [
    "Can the Hackathon be conducted as a standalone event?",
    "Vednovaa may design standalone Hackathons where suitable, but within the process journey the Hackathon is intended to follow assessment, reporting and practical preparation through PRAP.",
  ],
  [
    "What happens after the Hackathon?",
    "Vednovaa may review team performance, decision records and mentor observations, then share development insights or recommend continued practice, projects or A-CySec Simulation according to the agreed scope.",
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
          name: "Industry-Readiness Hackathon",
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
      <li key={item} className="flex gap-3 leading-7">
        <CheckCircle2 className="mt-1 shrink-0 text-[#004aad]" size={19} />
        {item}
      </li>
    ))}
  </ul>
);
const Cards = ({ items, columns = "lg:grid-cols-3" }) => (
  <div className={`mt-9 grid gap-5 md:grid-cols-2 ${columns}`}>
    {items.map(([heading, copy]) => (
      <article
        key={heading}
        className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm"
      >
        <Lightbulb className="text-[#004aad]" size={25} />
        <h3 className="mt-5 text-xl font-bold text-slate-900">{heading}</h3>
        <p className="mt-3 leading-7 text-slate-600">{copy}</p>
      </article>
    ))}
  </div>
);
const Section = ({ children, muted = false, id }) => (
  <section
    id={id}
    className={`${muted ? "bg-blue-50" : "bg-white"} py-16 sm:py-24`}
  >
    <div className="mx-auto max-w-7xl px-5 sm:px-8">{children}</div>
  </section>
);

export default function Hackathon() {
  const sent = useRef(false);
  useEffect(() => {
    if (!sent.current) {
      sent.current = true;
      trackEvent("hackathon_page_view", {
        ...getPageParameters(),
        page_type: "process",
        process_name: "hackathon",
      });
    }
  }, []);
  const track = (event, text, destination, location) =>
    trackEvent(event, {
      ...getPageParameters(),
      button_text: text,
      destination,
      button_location: location,
      process_name: "hackathon",
    });
  const capabilities = [
    [
      "Problem Understanding",
      "The ability to identify the real issue, expected result and important constraints.",
    ],
    [
      "Planning",
      "The ability to convert the challenge into smaller tasks and prepare a practical execution approach.",
    ],
    [
      "Technical or Business Application",
      "The ability to apply concepts, tools and methods relevant to the selected challenge.",
    ],
    [
      "Decision-Making",
      "The ability to select an approach, consider alternatives and explain why a decision was taken.",
    ],
    [
      "Problem-Solving",
      "The ability to respond to errors, incomplete information and unexpected obstacles.",
    ],
    [
      "Teamwork",
      "The ability to communicate, divide responsibilities and integrate individual contributions.",
    ],
    [
      "Time Management",
      "The ability to prioritise work and produce a meaningful outcome within the available time.",
    ],
    [
      "Explanation and Presentation",
      "The ability to explain the solution, process, limitations and reasoning clearly.",
    ],
  ];
  const institutionInsights = [
    [
      "Student Application Ability",
      "Whether students can use concepts and tools beyond guided classroom practice.",
    ],
    [
      "Common Readiness Gaps",
      "Whether students struggle with problem understanding, execution, teamwork, decision-making or explanation.",
    ],
    [
      "Team Performance",
      "How students collaborate, divide responsibilities and work towards a shared result.",
    ],
    [
      "Practical Confidence",
      "How students respond when asked to work independently under a defined timeline.",
    ],
    [
      "Department-Level Patterns",
      "Common strengths and challenges that may require further development or faculty attention.",
    ],
    [
      "Future Development Priorities",
      "Which practical skills, concepts or behaviours should be strengthened after the program.",
    ],
  ];
  const studentGains = [
    [
      "Practical Experience",
      "Students work on a real or simulated challenge instead of only studying an example.",
    ],
    [
      "Decision Confidence",
      "Students practise selecting and explaining an approach.",
    ],
    [
      "Team Responsibility",
      "Students experience task ownership, collaboration and shared accountability.",
    ],
    [
      "Problem-Solving Experience",
      "Students learn how to respond when the first approach does not work.",
    ],
    [
      "Time-Bound Execution",
      "Students experience the need to prioritise and complete meaningful work within a deadline.",
    ],
    [
      "Presentation Practice",
      "Students explain their process, solution, limitations and learning.",
    ],
    [
      "Performance Awareness",
      "Students gain a clearer understanding of their strengths and improvement areas.",
    ],
    [
      "Industry Context",
      "Students see how concepts connect with practical workplace challenges.",
    ],
  ];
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
            Step 6 of the Vednovaa Process
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Industry-Readiness Hackathon
          </h1>
          <p className="mt-5 text-2xl font-semibold leading-snug text-[#004aad] sm:text-3xl">
            Where Learning Turns into Performance
          </p>
          <div className="mt-8 max-w-3xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              Vednovaa's Industry Hackathon gives students an opportunity to
              apply their learning to realistic problems under time-bound
              conditions. It evaluates technical understanding, problem-solving,
              teamwork, decision-making, execution and innovation while giving
              institutions evidence of how students perform beyond classroom
              theory.
            </p>
            <p>
              Students work in teams, understand an industry-focused challenge,
              make decisions, build a solution and explain their approach within
              a defined timeline.
            </p>
            <p>
              The Hackathon does not only evaluate what students produce. It
              helps reveal how they think, collaborate, solve problems and
              perform under practical conditions.
            </p>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contactus"
              onClick={() =>
                track(
                  "hackathon_primary_cta_click",
                  "Discuss a Hackathon for Your Institution",
                  "/contactus",
                  "hero",
                )
              }
              className="inline-flex justify-center rounded-full bg-[#004aad] px-7 py-3.5 font-bold text-white"
            >
              Discuss a Hackathon for Your Institution
            </Link>
            <a
              href="#hackathon-process"
              className="inline-flex justify-center rounded-full border border-[#004aad] px-7 py-3.5 font-bold text-[#004aad]"
            >
              Explore the Hackathon Process
            </a>
          </div>
        </div>
      </section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">
          Why the Hackathon is Part of the Vednovaa Process
        </h2>
        <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Learning becomes meaningful when students are required to apply it.
          </p>
          <p>
            During{" "}
            <Link
              to="/process/prap"
              className="font-bold text-[#004aad] underline"
            >
              PRAP
            </Link>
            , students understand concepts, observe demonstrations, complete
            hands-on activities and practise real-world applications. The
            Hackathon is the stage where students must bring those elements
            together.
          </p>
          <p>
            It helps Vednovaa and the institution observe whether students can:
          </p>
          <List
            items={[
              "Understand a practical challenge.",
              "Convert information into an action plan.",
              "Apply the concepts introduced during PRAP.",
              "Make decisions under limited time.",
              "Work effectively in a team.",
              "Respond when their first approach fails.",
              "Build or present a practical solution.",
              "Explain the reasoning behind their decisions.",
            ]}
          />
          <p>
            The Hackathon transforms learning from guided practice into
            independent execution.
          </p>
        </div>
        <p className="mt-8 max-w-4xl rounded-2xl border-l-4 border-orange-400 bg-white p-6 text-xl font-bold text-[#004aad]">
          PRAP helps students learn and practise. The Hackathon asks them to
          apply and perform.
        </p>
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          What is the Vednovaa Hackathon?
        </h2>
        <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The Vednovaa Hackathon is a structured three-to-four-hour practical
            challenge generally conducted during Day 2 of PRAP. Students work
            individually or in teams, depending on the challenge design.
          </p>
          <p>The activity may involve:</p>
          <List
            items={[
              "Understanding a problem statement.",
              "Identifying the main objective.",
              "Reviewing constraints.",
              "Selecting an approach.",
              "Dividing responsibilities.",
              "Building or preparing a solution.",
              "Recording important decisions.",
              "Testing the output.",
              "Responding to errors.",
              "Presenting the final outcome.",
              "Explaining the team's reasoning.",
            ]}
          />
          <p>
            The exact format varies according to department, student level,
            selected readiness track, program scope, available infrastructure,
            challenge complexity and institutional objective.
          </p>
          <p>
            The Hackathon is not limited to coding. It can include technical,
            business, security, AI, industrial, automation and decision-making
            challenges.
          </p>
        </div>
      </Section>
      <Section id="hackathon-process" muted>
        <h2 className="text-3xl font-bold sm:text-4xl">
          How the Hackathon Works
        </h2>
        <ol className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[
            [
              "Challenge Briefing",
              "Students receive the problem statement, expected outcome, available resources, constraints and submission requirements.",
            ],
            [
              "Problem Understanding",
              "Teams review the challenge, identify the main issue, ask relevant questions and clarify what must be solved.",
            ],
            [
              "Planning and Task Allocation",
              "Students decide their approach, divide responsibilities, identify priorities and prepare an execution plan.",
            ],
            [
              "Practical Execution",
              "Teams build, test, analyse or prepare their solution using the concepts, tools and activities introduced during PRAP.",
            ],
            [
              "Decision Recording and Review",
              "Important choices, assumptions, changes and reasoning may be recorded through the TDE process.",
            ],
            [
              "Final Submission and Explanation",
              "Teams present or submit their outcome and explain what they did, why they selected the approach and what they learned.",
            ],
          ].map(([heading, copy], index) => (
            <li
              key={heading}
              className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm"
            >
              <span className="font-bold text-orange-500">
                STEP {index + 1}
              </span>
              <h3 className="mt-4 text-xl font-bold text-[#004aad]">
                {heading}
              </h3>
              <p className="mt-3 leading-7 text-slate-600">{copy}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 rounded-2xl bg-blue-50 p-6 text-lg font-semibold text-[#004aad]">
          Students demonstrate practical application, teamwork, decision-making
          and execution under a structured challenge.
        </p>
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          What Students Are Expected to Demonstrate
        </h2>
        <Cards items={capabilities} columns="lg:grid-cols-4" />
      </Section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">
          The Role of TDE During the Hackathon
        </h2>
        <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <Link
              to="/process/tde"
              className="font-bold text-[#004aad] underline"
            >
              TDE
            </Link>
            , the Talent Development Engine, supports structured observation
            during the Hackathon. The final solution alone may not reveal how
            students worked.
          </p>
          <p>TDE helps provide visibility into:</p>
          <List
            items={[
              "How the team understood the challenge.",
              "Which decisions were made.",
              "Why a particular approach was selected.",
              "How responsibilities were divided.",
              "How students responded to problems.",
              "Which students contributed to different stages.",
              "Whether the team tested or reviewed its work.",
              "How clearly the team explained the outcome.",
            ]}
          />
          <p>
            Possible TDE components used during the Hackathon include Industry
            Content Generator for challenge creation, Decision Record Submission
            for recording student choices, Industry Decision Library for
            structured mentor review, mentor observations, final output review
            and team explanation.
          </p>
        </div>
        <Link
          to="/process/tde"
          onClick={() =>
            track(
              "hackathon_tde_cta_click",
              "Explore the Talent Development Engine",
              "/process/tde",
              "tde_section",
            )
          }
          className="mt-8 inline-flex rounded-full bg-[#004aad] px-7 py-3.5 font-bold text-white"
        >
          Explore the Talent Development Engine
        </Link>
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          Department-Focused Hackathon Tracks
        </h2>
        <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-700">
          The Hackathon is adapted according to the department, selected
          readiness track and institutional objective.
        </p>
        <Cards
          columns="lg:grid-cols-4"
          items={[
            [
              "Mechanical Engineering — Artificial Intelligence and OT Security",
              "Possible directions include AI applications in manufacturing, industrial process improvement, connected machine scenarios, OT cybersecurity risks, predictive maintenance concepts, industrial decision-making, safety and operational continuity.",
            ],
            [
              "CSE / IT / Engineering — Artificial Intelligence and Cyber Security",
              "Possible directions include AI-based applications, cybersecurity incident scenarios, secure application tasks, threat identification, phishing or social-engineering analysis, vulnerability-related challenges, practical coding or system tasks and security decision-making.",
            ],
            [
              "Mechatronics — Artificial Intelligence and IoT Security",
              "Possible directions include connected device scenarios, automation workflows, IoT security risks, sensor-data interpretation, smart-system design, AI-enabled automation, device and network decision-making.",
            ],
            [
              "Commerce and Management — Artificial Intelligence",
              "Possible directions include AI in business operations, customer or market analysis, AI-supported decision-making, business process improvement, data interpretation, responsible AI use, strategy and implementation scenarios.",
            ],
          ]}
        />
        <p className="mt-7 text-sm italic leading-7 text-slate-600">
          These are possible challenge directions. The exact problem statement
          must be designed according to the department, student level, available
          infrastructure and agreed scope.
        </p>
      </Section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">Hackathon Formats</h2>
        <Cards
          columns="lg:grid-cols-4"
          items={[
            [
              "Technical Build Challenge",
              "Students create, configure, analyse or improve a technical solution within the defined challenge scope.",
            ],
            [
              "Industry Scenario Challenge",
              "Students respond to a practical situation involving risk, operations, technology, security or business decisions.",
            ],
            [
              "Problem-Solving Challenge",
              "Students analyse a problem, compare possible approaches and propose a structured solution.",
            ],
            [
              "Simulation-Based Challenge",
              "Students respond to a simulated event or environment where decisions affect the final outcome.",
            ],
          ]}
        />
        <p className="mt-8 text-lg text-slate-700">
          The format is selected according to the institution, department,
          student level and available resources.
        </p>
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          A Hackathon is More Than a Competition
        </h2>
        <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Competition can encourage participation, but the Vednovaa Hackathon
            is designed primarily for learning and evaluation. The objective is
            not only to identify the fastest or most technically advanced team.
          </p>
          <p>
            The process also helps observe how students interpret a challenge,
            whether they plan before acting, how they communicate, whether all
            team members participate, how they make decisions, how they handle
            uncertainty, whether they can explain their work and what they learn
            from the outcome.
          </p>
          <p>
            A team may not complete the full solution and still demonstrate
            strong planning, decision-making and collaboration. Another team may
            submit a working output but struggle to explain its approach. The
            Hackathon considers the process as well as the result.
          </p>
        </div>
        <p className="mt-8 max-w-4xl rounded-2xl border-l-4 border-orange-400 bg-blue-50 p-6 text-xl font-bold text-[#004aad]">
          Winning is one possible outcome. Learning, application and performance
          visibility are the larger purpose.
        </p>
      </Section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">
          Hackathon Versus a Normal Coding Competition
        </h2>
        <div className="mt-9 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="min-w-full text-left">
            <thead className="bg-[#004aad] text-white">
              <tr>
                <th className="px-6 py-4">Normal Coding Competition</th>
                <th className="px-6 py-4">
                  Vednovaa Industry-Readiness Hackathon
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Primarily focused on coding speed and output.",
                  "Can include technical, business, security, AI and industry scenarios.",
                ],
                [
                  "Often open to students with existing advanced skills.",
                  "Designed according to the selected student group and PRAP learning.",
                ],
                [
                  "Usually evaluated mainly on the final submission.",
                  "Reviews decisions, teamwork, execution and final outcome.",
                ],
                [
                  "May be separate from the learning program.",
                  "Connected directly to PRAP and TDE.",
                ],
                [
                  "Often focused on winners and rankings.",
                  "Focused on practical application and development insights.",
                ],
                [
                  "Usually suitable mainly for technical departments.",
                  "Can be adapted for engineering, mechanical, mechatronics, commerce and management students.",
                ],
              ].map(([normal, vednovaa]) => (
                <tr key={normal} className="border-t border-slate-200">
                  <td className="px-6 py-5 leading-7 text-slate-600">
                    {normal}
                  </td>
                  <td className="px-6 py-5 font-semibold leading-7 text-[#004aad]">
                    {vednovaa}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-8 text-lg leading-8 text-slate-700">
          The Vednovaa Hackathon is not designed only to test who can code
          fastest. It is designed to observe how students use knowledge in a
          practical challenge.
        </p>
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          What Institutions Can Learn from the Hackathon
        </h2>
        <Cards items={institutionInsights} />
      </Section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">
          What Students Gain from the Hackathon
        </h2>
        <Cards items={studentGains} columns="lg:grid-cols-4" />
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          How Teams Are Evaluated
        </h2>
        <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
          <p>Evaluation may consider a combination of:</p>
          <List
            items={[
              "Problem understanding.",
              "Relevance of the selected approach.",
              "Planning.",
              "Practical execution.",
              "Decision quality.",
              "Team participation.",
              "Creativity where relevant.",
              "Use of available resources.",
              "Response to errors.",
              "Final output.",
              "Explanation and presentation.",
              "Learning demonstrated.",
            ]}
          />
          <p className="rounded-2xl bg-blue-50 p-6 text-slate-700">
            Evaluation criteria must be adjusted according to the challenge. A
            fixed scoring percentage is not displayed unless the scoring method
            is already approved and implemented for the specific Hackathon.
          </p>
        </div>
      </Section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">
          What Happens if a Team Does Not Complete the Challenge?
        </h2>
        <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Incomplete output does not automatically mean the team gained no
            value. A team may still demonstrate:
          </p>
          <List
            items={[
              "Strong problem understanding.",
              "Logical planning.",
              "Clear decision-making.",
              "Effective collaboration.",
              "Useful partial execution.",
              "Awareness of limitations.",
              "Ability to explain what failed.",
              "Understanding of what should be improved.",
            ]}
          />
          <p>
            The Hackathon is designed to observe the complete working process.
            Failure, errors and incomplete attempts can also provide meaningful
            development insights when students understand and explain them.
          </p>
          <p className="font-semibold text-[#004aad]">
            The objective is not to remove failure. It is to help students learn
            how to respond to it.
          </p>
        </div>
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          Mentor Role During the Hackathon
        </h2>
        <div className="mt-7 grid gap-8 lg:grid-cols-2">
          <article>
            <h3 className="text-xl font-bold text-[#004aad]">
              Mentors support the Hackathon by:
            </h3>
            <div className="mt-5">
              <List
                items={[
                  "Explaining the challenge rules.",
                  "Clarifying the expected outcome.",
                  "Answering permitted questions.",
                  "Observing student participation.",
                  "Reviewing decision records.",
                  "Ensuring teams follow the activity structure.",
                  "Preventing unfair external assistance.",
                  "Encouraging students to explain their reasoning.",
                  "Reviewing final submissions.",
                  "Supporting the evaluation discussion.",
                ]}
              />
            </div>
          </article>
          <article>
            <h3 className="text-xl font-bold text-[#004aad]">
              Mentors should not:
            </h3>
            <div className="mt-5">
              <List
                items={[
                  "Complete the solution for students.",
                  "Provide the exact answer.",
                  "Make decisions on behalf of the team.",
                  "Allow one student to complete all work without team participation.",
                  "Change evaluation criteria during the challenge.",
                  "Publicly embarrass students for incomplete work.",
                ]}
              />
            </div>
          </article>
        </div>
      </Section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">
          How the Hackathon Connects the Vednovaa Process
        </h2>
        <ol className="mt-9 flex min-w-max items-center gap-3 overflow-x-auto pb-3">
          {[
            "Diagnostic Call",
            "Placement Readiness Assessment",
            "Placement Readiness Report",
            "PRAP Learning",
            "TDE Observation",
            "Hackathon Execution",
            "Continued Readiness Development",
            "A-CySec Simulation",
          ].map((item, index, items) => (
            <React.Fragment key={item}>
              <li className="flex w-44 shrink-0 justify-center rounded-2xl bg-white px-4 py-6 text-center font-bold text-[#004aad]">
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
            The Hackathon is not an isolated event. It is the practical
            performance stage of Vednovaa's consulting and learning process.
          </p>
          <p>
            The earlier stages identify the need. PRAP develops knowledge and
            practical confidence. TDE observes the process. The Hackathon
            creates the environment where students must perform. The next stage
            may continue readiness development through projects, repeated
            simulations or A-CySec Simulation.
          </p>
        </div>
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          What Happens After the Hackathon?
        </h2>
        <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
          <p>
            After the challenge, Vednovaa may review team submissions, decision
            records, mentor observations, practical execution, student
            explanations, common strengths, common errors, teamwork patterns and
            department-level development needs.
          </p>
          <p>
            Depending on the agreed scope, the institution may receive Hackathon
            observations, team-level insights, individual observations where
            sufficiently supported, mentor feedback, readiness patterns,
            recommended development areas, post-program project direction and a
            stakeholder walkthrough.
          </p>
          <p>
            For institutions seeking continued cyber-readiness exposure, the
            next stage may include A-CySec Simulation.
          </p>
        </div>
        <Link
          to="/process/a-cysec-simulation"
          onClick={() =>
            track(
              "hackathon_acysec_cta_click",
              "Explore A-CySec Simulation",
              "/process/a-cysec-simulation",
              "post_hackathon",
            )
          }
          className="mt-8 inline-flex rounded-full bg-[#004aad] px-7 py-3.5 font-bold text-white"
        >
          Explore A-CySec Simulation
        </Link>
      </Section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">
          What the Hackathon Does Not Claim
        </h2>
        <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
          <p>The Vednovaa Hackathon does not:</p>
          <List
            items={[
              "Guarantee placements.",
              "Guarantee employability.",
              "Replace university examinations.",
              "Rank the institution publicly.",
              "Provide a complete judgement of a student's ability from one activity.",
              "Treat coding speed as the only measure of performance.",
              "Guarantee a production-ready solution.",
              "Guarantee that every team will complete the challenge.",
              "Replace faculty evaluation.",
              "Function as a recruitment selection test unless separately designed and agreed.",
              "Guarantee certificates, prizes or awards.",
              "Guarantee individual reports for every student.",
            ]}
          />
          <p>
            Hackathon findings should be understood within the context of the
            challenge, time available, student level and program scope.
          </p>
        </div>
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          Why Institutions Choose Vednovaa Hackathons
        </h2>
        <Cards
          items={[
            [
              "Connected to Learning",
              "The Hackathon is aligned with the concepts and practical activities covered during PRAP.",
            ],
            [
              "Focused on the Process",
              "Vednovaa looks at decisions, teamwork and execution, not only the final output.",
            ],
            [
              "Adapted by Department",
              "Challenges are designed according to the selected readiness track, student level and institutional objective.",
            ],
          ]}
        />
        <p className="mt-8 text-lg font-semibold text-[#004aad]">
          We do not run Hackathons only to create excitement. We use them to
          create application, visibility and development direction.
        </p>
      </Section>
      <Section muted>
        <div className="mx-auto max-w-4xl">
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
      </Section>
      <section className="bg-[#004aad] py-16 text-center text-white sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Trophy className="mx-auto text-orange-300" size={34} />
          <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
            Give Students a Challenge That Reveals How They Perform
          </h2>
          <p className="mt-6 text-lg leading-8 text-blue-100">
            The Vednovaa Hackathon helps students apply learning, make
            decisions, work in teams and demonstrate practical readiness. Move
            beyond attendance and theory by creating an environment where
            students must understand, build, respond and explain.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/contactus"
              onClick={() =>
                track(
                  "hackathon_primary_cta_click",
                  "Discuss a Hackathon for Your Institution",
                  "/contactus",
                  "final_cta",
                )
              }
              className="inline-flex justify-center rounded-full bg-white px-7 py-3.5 font-bold text-[#004aad]"
            >
              Discuss a Hackathon for Your Institution
            </Link>
            <Link
              to="/process/a-cysec-simulation"
              onClick={() =>
                track(
                  "hackathon_acysec_cta_click",
                  "Explore A-CySec Simulation",
                  "/process/a-cysec-simulation",
                  "final_cta",
                )
              }
              className="inline-flex justify-center rounded-full border border-white/50 px-7 py-3.5 font-bold text-white"
            >
              Explore A-CySec Simulation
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
            to="/process/tde"
            onClick={() =>
              track(
                "previous_process_click",
                "Previous Process",
                "/process/tde",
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
            to="/process/a-cysec-simulation"
            onClick={() =>
              track(
                "next_process_click",
                "Next Process",
                "/process/a-cysec-simulation",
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
