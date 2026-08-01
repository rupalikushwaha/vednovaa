import React, { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getPageParameters, trackEvent } from "../utils/analytics";

const title = "A-CySec Simulation | Cyber Security Readiness Platform | Vednovaa";
const description = "Strengthen institutional cyber awareness through Vednovaa's A-CySec Simulation with phishing scenarios, attack simulations and measurable readiness insights.";
const openGraphDescription =
  "Build practical cyber awareness through realistic phishing scenarios, attack simulations and measurable institutional cyber-readiness insights.";
const twitterDescription =
  "Strengthen student and institutional cyber awareness through Vednovaa's A-CySec Simulation platform.";
const canonical = "https://www.vednovaa.com/process/a-cysec-simulation";
const faqs = [
  [
    "What is A-CySec Simulation?",
    "A-CySec Simulation is Vednovaa's institutional cyber-readiness platform for running controlled and authorised cyber-awareness scenarios for students.",
  ],
  [
    "Is A-CySec a real phishing attack?",
    "No. A-CySec uses controlled educational simulations. It must not collect real passwords, sensitive credentials or banking information.",
  ],
  [
    "What types of simulations can be conducted?",
    "Depending on the platform capability and agreed scope, simulations may include phishing emails, recruitment scams, suspicious links, social-engineering situations and reporting exercises.",
  ],
  [
    "Who authorises the campaign?",
    "The campaign must be approved by an authorised institutional stakeholder before it is prepared or launched.",
  ],
  [
    "Are students informed before the simulation?",
    "The communication approach depends on the institution's approved campaign design. The institution should define the authorised scope, learning objective, stakeholder approval and post-simulation awareness process.",
  ],
  [
    "What happens when a student clicks a simulation link?",
    "The student should be directed to a safe learning experience that explains the warning signs, safer action and reporting process. No real credentials should be collected.",
  ],
  [
    "Does the platform collect passwords?",
    "No. A-CySec Simulation must not collect real passwords, authentication codes, banking information or sensitive credentials.",
  ],
  [
    "Can the platform be used for all departments?",
    "Yes, cyber-awareness campaigns may be relevant to students across multiple departments. The campaign scope depends on the institution's objective and agreed platform plan.",
  ],
  [
    "What can the institution see after a campaign?",
    "Depending on the implemented product capability, the institution may view campaign summaries, interaction patterns, reporting behaviour, common awareness gaps and recommended priorities.",
  ],
  [
    "Does one campaign make students cyber-ready?",
    "No. One campaign provides a practical learning opportunity, but continued awareness, reinforcement and repeated safe behaviour are important for stronger readiness.",
  ],
  [
    "Does A-CySec guarantee cybersecurity compliance?",
    "No. A-CySec is an awareness and simulation platform. It does not guarantee compliance or replace complete institutional cybersecurity controls.",
  ],
  [
    "Can campaign results be used to punish students?",
    "The platform is designed for awareness and development. Results should be handled responsibly and should not be used for public embarrassment or as the only basis for disciplinary action.",
  ],
  [
    "Is A-CySec a placement-readiness tool?",
    "A-CySec supports digital safety, cyber awareness and readiness. It may strengthen student industry awareness, but it does not guarantee placement outcomes.",
  ],
  [
    "Can institutions request a product demo?",
    "Yes. Institutions can contact Vednovaa to discuss the platform, available simulation channels, campaign scope and current product capabilities.",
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
          name: "A-CySec Simulation",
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
        <ShieldCheck className="text-[#004aad]" size={25} />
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

export default function ACySecSimulation() {
  const sent = useRef(false);
  useEffect(() => {
    if (!sent.current) {
      sent.current = true;
      trackEvent("acysec_process_page_view", {
        ...getPageParameters(),
        page_type: "process",
        process_name: "a-cysec-simulation",
      });
    }
  }, []);
  const track = (event, text, destination, location) =>
    trackEvent(event, {
      ...getPageParameters(),
      button_text: text,
      destination,
      button_location: location,
      enquiry_type: "A-CySec Simulation",
      process_name: "a-cysec-simulation",
    });
  const experiences = [
    [
      "Phishing Email Simulation",
      "A controlled email scenario designed to help students identify suspicious sender details, links, requests and urgency signals.",
    ],
    [
      "Recruitment Scam Simulation",
      "A simulated placement, internship or job-related message that helps students recognise unrealistic offers, suspicious links and credential requests.",
    ],
    [
      "Social-Engineering Scenario",
      "A message designed to test whether students verify the request before acting.",
    ],
    [
      "Suspicious Link Awareness",
      "A controlled activity that teaches students to inspect and question links before opening them.",
    ],
    [
      "Reporting Decision",
      "Students may be given a safe method to report suspicious communication instead of ignoring or interacting with it.",
    ],
    [
      "Post-Simulation Learning",
      "Students receive immediate or scheduled awareness guidance explaining the warning signs present in the scenario.",
    ],
  ];
  const observations = [
    [
      "Message Delivery",
      "Whether the authorised simulation communication was successfully delivered.",
    ],
    [
      "Message Opening",
      "Where technically supported and permitted, whether the message was opened.",
    ],
    [
      "Link Interaction",
      "Whether the student interacted with the authorised simulation link.",
    ],
    [
      "Reporting Behaviour",
      "Whether the student identified and reported the communication as suspicious.",
    ],
    [
      "Response Timing",
      "How quickly students responded to or reported the simulation.",
    ],
    [
      "Scenario Patterns",
      "Which types of simulated messages created greater confusion or risk.",
    ],
    [
      "Student Readiness Trends",
      "Broad patterns showing where awareness appears stronger or where reinforcement may be needed.",
    ],
    [
      "Campaign Improvement Areas",
      "Insights that may help the institution plan future awareness communication and simulation activity.",
    ],
  ];
  const institutionalValue = [
    [
      "Student Response Patterns",
      "How students respond when faced with realistic phishing or social-engineering situations.",
    ],
    [
      "Common Awareness Gaps",
      "Which warning signs students frequently overlook.",
    ],
    [
      "Reporting Behaviour",
      "Whether students know how and when to report suspicious communication.",
    ],
    [
      "High-Risk Scenario Types",
      "Which kinds of messages create stronger engagement or confusion.",
    ],
    [
      "Readiness Improvement Areas",
      "Which awareness topics require reinforcement through sessions, communication or repeated campaigns.",
    ],
    [
      "Campaign Progress Over Time",
      "Where repeated campaigns are part of the agreed scope, institutions may compare broad response patterns across campaigns.",
    ],
  ];
  const studentGains = [
    [
      "Practical Awareness",
      "Students experience a realistic cyber-risk situation instead of only hearing about one.",
    ],
    [
      "Better Verification Habits",
      "Students learn to check senders, requests, links and urgency before taking action.",
    ],
    [
      "Recruitment Scam Awareness",
      "Students become more alert to fake job offers, internship messages and placement-related fraud.",
    ],
    [
      "Safer Digital Decisions",
      "Students practise pausing, questioning and reporting instead of reacting immediately.",
    ],
    [
      "Immediate Learning",
      "Students understand exactly which warning signs they missed or identified.",
    ],
    [
      "Continued Readiness",
      "Repeated authorised simulations may help reinforce awareness over time.",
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
            Step 7 of the Vednovaa Process
          </p>
          <p className="mt-4 text-lg font-bold text-orange-500">
            AI-Powered Institutional Cyber Readiness Platform
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            A-CySec Simulation
          </h1>
          <p className="mt-5 text-2xl font-semibold leading-snug text-[#004aad] sm:text-3xl">
            Turn Cyber Awareness into Continuous Readiness
          </p>
          <div className="mt-8 max-w-3xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              A-CySec Simulation is Vednovaa's practical cyber-readiness platform
              designed to expose students and institutions to realistic digital
              threats in a controlled environment. Through phishing scenarios,
              simulated attacks, response tracking and readiness insights, the
              platform helps participants understand risks through experience
              rather than theory alone.
            </p>
            <p>
              A-CySec Simulation helps institutions conduct controlled and
              authorised cyber-awareness campaigns, observe student responses
              and understand where continued readiness development is required.
            </p>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contactus"
              onClick={() =>
                track(
                  "acysec_demo_cta_click",
                  "Request an A-CySec Demo",
                  "/contactus",
                  "hero",
                )
              }
              className="inline-flex justify-center rounded-full bg-[#004aad] px-7 py-3.5 font-bold text-white"
            >
              Request an A-CySec Demo
            </Link>
            <a
              href="#acysec-process"
              className="inline-flex justify-center rounded-full border border-[#004aad] px-7 py-3.5 font-bold text-[#004aad]"
            >
              Explore How the Simulation Works
            </a>
          </div>
        </div>
      </section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">
          Why Cyber Awareness Needs More Than a Workshop
        </h2>
        <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Students may understand phishing, suspicious links and social
            engineering when these topics are explained in a classroom. However,
            real cyber-risk situations do not always look obvious.
          </p>
          <p>A message may appear to come from:</p>
          <List
            items={[
              "A placement coordinator.",
              "A recruiter.",
              "A faculty member.",
              "A campus department.",
              "A familiar digital service.",
              "A student opportunity platform.",
              "A delivery or payment service.",
              "A colleague or classmate.",
            ]}
          />
          <p>
            The message may create urgency, curiosity, fear or excitement.
            Students may know the correct answer in theory but still react
            differently when the situation feels real. This is why repeated
            simulation matters.
          </p>
          <p>
            A controlled simulation allows students to experience realistic
            situations without exposing them to an actual threat.
          </p>
        </div>
        <p className="mt-8 max-w-4xl rounded-2xl border-l-4 border-orange-400 bg-white p-6 text-xl font-bold text-[#004aad]">
          Awareness explains the risk. Simulation reveals how people respond
          when the risk feels real.
        </p>
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          What is A-CySec Simulation?
        </h2>
        <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
          <p>
            A-CySec Simulation is Vednovaa's institutional cyber-readiness
            platform designed to support controlled and authorised
            cyber-awareness campaigns for college students.
          </p>
          <p>
            See Vednovaa's{" "}
            <Link
              to="/products"
              onClick={() =>
                track(
                  "product_page_click",
                  "Explore A-CySec Products",
                  "/products",
                  "platform_overview",
                )
              }
              className="font-bold text-[#004aad] underline"
            >
              Products
            </Link>{" "}
            page for the broader product context.
          </p>
          <p>The platform may help institutions simulate scenarios such as:</p>
          <List
            items={[
              "Phishing emails.",
              "Suspicious links.",
              "Social-engineering messages.",
              "Recruitment-related scams.",
              "Internship and job fraud.",
              "Credential-request attempts.",
              "Fake urgency messages.",
              "Payment or verification requests.",
              "Cybersecurity awareness situations.",
              "Reporting and response decisions.",
            ]}
          />
          <p>
            The purpose is educational. The platform helps students practise how
            to pause before reacting, check the sender, review the message
            carefully, question urgency, identify suspicious links, avoid
            sharing sensitive information, report suspicious communication and
            learn from the outcome.
          </p>
          <p>
            A-CySec Simulation is designed for institution-approved awareness
            and readiness activities. It must never be used to collect real
            passwords, banking details, private credentials or sensitive
            personal information.
          </p>
        </div>
      </Section>
      <Section id="acysec-process" muted>
        <h2 className="text-3xl font-bold sm:text-4xl">
          How A-CySec Simulation Works
        </h2>
        <ol className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {[
            [
              "Institution Confirms the Campaign",
              "The authorised institutional stakeholder confirms the campaign scope, student group, communication channel, schedule and learning objective.",
            ],
            [
              "Scenario is Prepared",
              "Vednovaa prepares an approved simulation scenario aligned with the selected cyber-awareness objective.",
            ],
            [
              "Campaign is Launched",
              "The simulation is delivered through the approved communication channel according to the agreed schedule.",
            ],
            [
              "Students Respond Naturally",
              "Students review, ignore, click, question or report the communication based on their individual judgement.",
            ],
            [
              "Responses are Recorded",
              "The platform records only the authorised campaign interactions required for awareness analysis.",
            ],
            [
              "Learning is Revealed",
              "Students who interact with the simulation are informed that it was an authorised awareness activity and receive clear learning guidance.",
            ],
            [
              "Institution Reviews the Findings",
              "Relevant stakeholders receive campaign observations, response patterns and readiness insights according to the agreed scope.",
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
          The institution gains practical visibility into how students respond
          to common cyber-risk situations.
        </p>
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          What Students May Experience
        </h2>
        <Cards items={experiences} />
        <p className="mt-7 text-sm italic leading-7 text-slate-600">
          The exact scenario depends on institutional approval, campaign
          objective, delivery channel and platform capability. It should not be
          assumed that every scenario type is available.
        </p>
      </Section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">
          What the Platform May Observe
        </h2>
        <Cards items={observations} columns="lg:grid-cols-4" />
        <p className="mt-7 text-sm italic leading-7 text-slate-600">
          Only data points supported by the current A-CySec implementation
          should be displayed. This page does not show dashboard metrics or
          sample percentages as real results.
        </p>
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          The Student Learning Journey
        </h2>
        <ol className="mt-9 flex min-w-max items-center gap-3 overflow-x-auto pb-3">
          {[
            "Receive",
            "Review",
            "Decide",
            "Interact or Report",
            "Discover",
            "Learn",
            "Improve",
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
        <div className="mt-8 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The objective is not to embarrass students who interact with a
            simulation. The objective is to create a safe learning moment.
          </p>
          <p>
            A student who clicks a simulated phishing link should receive clear
            guidance on:
          </p>
          <List
            items={[
              "Which warning signs were present.",
              "What should have been checked.",
              "Why the request was suspicious.",
              "What action would have been safer.",
              "How to report a similar message in the future.",
              "Why the same technique is used in real scams.",
            ]}
          />
          <p>
            The platform should promote learning and improvement, not fear or
            punishment.
          </p>
        </div>
      </Section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">
          Possible Simulation Channels
        </h2>
        <Cards
          columns="lg:grid-cols-2"
          items={[
            [
              "Email Simulation",
              "Authorised phishing and social-engineering scenarios delivered through controlled email campaigns. Possible learning areas include sender verification, link inspection, urgency awareness, recruitment fraud, credential-request awareness and reporting behaviour.",
            ],
            [
              "Planned or Institution-Dependent Messaging Simulation",
              "Controlled awareness scenarios may be delivered through an institution-approved messaging channel where technically, legally and operationally supported. Possible learning areas include suspicious requests, unknown senders, fake urgency, malicious-link awareness, impersonation awareness and reporting behaviour.",
            ],
          ]}
        />
        <p className="mt-7 max-w-4xl text-sm italic leading-7 text-slate-600">
          Messaging support, including WhatsApp, is not represented as live
          functionality unless implemented through an approved provider and
          compliant process. The platform does not use fake personal phone
          numbers, student-owned numbers or unauthorised accounts.
        </p>
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          Institutional Campaign Control
        </h2>
        <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
          <p>
            A-CySec Simulation campaigns must begin with authorised
            institutional approval. The institution may confirm:
          </p>
          <List
            items={[
              "Authorised stakeholder.",
              "Participating student group.",
              "Department.",
              "Number of students.",
              "Campaign objective.",
              "Simulation type.",
              "Communication channel.",
              "Campaign date and time.",
              "Awareness message after the simulation.",
              "Reporting scope.",
              "Stakeholders who can access the findings.",
              "Data retention requirements where applicable.",
            ]}
          />
          <p>
            The campaign should not be launched casually or without approval.
          </p>
          <p className="font-semibold text-[#004aad]">
            Every simulation must have a clear educational purpose, authorised
            scope and defined learning outcome.
          </p>
        </div>
      </Section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">
          Ethical and Safe Simulation Principles
        </h2>
        <Cards
          items={[
            [
              "Institutional Authorisation",
              "Campaigns are conducted only after approval from the authorised institutional stakeholder.",
            ],
            [
              "No Real Credential Collection",
              "The platform must not collect real passwords, banking details, authentication codes or sensitive credentials.",
            ],
            [
              "Controlled Learning Environment",
              "Links and landing pages used in the simulation must be safe and designed only for awareness activity.",
            ],
            [
              "Student Learning",
              "Students should receive clear guidance after the simulation so the activity results in improvement.",
            ],
            [
              "Responsible Reporting",
              "Findings should be used for awareness and development rather than public embarrassment or punishment.",
            ],
            [
              "Limited Data Use",
              "Only information required for the authorised campaign and reporting scope should be collected and retained.",
            ],
          ]}
        />
        <p className="mt-7 text-sm italic text-slate-600">
          This page does not make unverified legal or compliance claims.
        </p>
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          What Institutions Can Learn
        </h2>
        <Cards items={institutionalValue} />
        <p className="mt-7 text-sm italic text-slate-600">
          Where repeated campaigns are used, comparisons depend on the agreed
          scope and supported platform methodology; statistically valid
          improvement is not promised.
        </p>
      </Section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">What Students Gain</h2>
        <Cards items={studentGains} />
        <p className="mt-7 text-sm italic text-slate-600">
          Simulation does not make students fully secure. It provides a
          practical learning opportunity and may reinforce safer behaviour over
          time.
        </p>
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          A-CySec Simulation Versus a Normal Awareness Session
        </h2>
        <div className="mt-9 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="min-w-full text-left">
            <thead className="bg-[#004aad] text-white">
              <tr>
                <th className="px-6 py-4">Normal Awareness Session</th>
                <th className="px-6 py-4">A-CySec Simulation</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Explains phishing and social engineering.",
                  "Places students inside a controlled practical scenario.",
                ],
                [
                  "Students know they are attending a cybersecurity session.",
                  "Students respond naturally to an authorised simulation.",
                ],
                [
                  "Learning is based mainly on listening and examples.",
                  "Learning is based on experience, response and reflection.",
                ],
                [
                  "Feedback may show whether students liked the session.",
                  "Campaign findings may show response and reporting patterns.",
                ],
                [
                  "Usually conducted once.",
                  "Can support repeated awareness campaigns where agreed.",
                ],
                [
                  "Focuses on knowledge.",
                  "Focuses on knowledge, behaviour and response.",
                ],
              ].map(([session, simulation]) => (
                <tr key={session} className="border-t border-slate-200">
                  <td className="px-6 py-5 leading-7 text-slate-600">
                    {session}
                  </td>
                  <td className="px-6 py-5 font-semibold leading-7 text-[#004aad]">
                    {simulation}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-8 text-lg leading-8 text-slate-700">
          A session tells students what a suspicious message may look like. A
          simulation helps them discover whether they recognise it when it
          appears.
        </p>
      </Section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">
          Possible Institutional Dashboard Areas
        </h2>
        <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-700">
          These are illustrative platform areas — actual dashboard features
          depend on the implemented product version and agreed institutional
          scope.
        </p>
        <Cards
          columns="lg:grid-cols-4"
          items={[
            [
              "Campaign overview",
              "A possible category for approved campaign context.",
            ],
            [
              "Participating student count",
              "A possible category where supported by the agreed scope.",
            ],
            [
              "Delivery and interaction patterns",
              "Possible delivery status and authorised interaction categories.",
            ],
            [
              "Reporting patterns",
              "A possible view of awareness reporting behaviour.",
            ],
            [
              "Scenario and department view",
              "Possible categories for scenario type and department context.",
            ],
            [
              "Readiness bands",
              "Only where currently supported; no readiness scores are shown here.",
            ],
            [
              "Campaign timeline",
              "A possible category for campaign milestones.",
            ],
            [
              "Recommended awareness priorities",
              "A possible category for structured learning direction.",
            ],
          ]}
        />
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          Cyber Readiness and Institutional Value
        </h2>
        <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
          <p>
            A-CySec Simulation may support institutions seeking to strengthen:
          </p>
          <List
            items={[
              "Student cyber awareness.",
              "Digital safety behaviour.",
              "Placement scam awareness.",
              "Responsible technology use.",
              "Practical cybersecurity exposure.",
              "Department-level readiness activities.",
              "Campus awareness initiatives.",
              "Repeated learning and reinforcement.",
              "Evidence of cyber-awareness efforts.",
              "Faculty and stakeholder understanding of common student risks.",
            ]}
          />
          <p>
            The platform may support an institution's broader
            student-development, digital-awareness and industry-readiness
            initiatives.
          </p>
        </div>
      </Section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">
          How A-CySec Connects with the Vednovaa Process
        </h2>
        <ol className="mt-9 flex min-w-max items-center gap-3 overflow-x-auto pb-3">
          {[
            "Diagnostic Call",
            "Placement Readiness Assessment",
            "Placement Readiness Report",
            "PRAP",
            "TDE",
            "Hackathon",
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
            The earlier stages of the Vednovaa process identify readiness gaps,
            develop practical capability and observe student performance.
            A-CySec Simulation extends this approach into continued
            cyber-awareness development.
          </p>
          <p>It gives institutions an opportunity to move from:</p>
          <List
            items={[
              "One-time learning to repeated exposure.",
              "General awareness to practical response.",
              "Theory to behaviour.",
              "Assumptions to campaign observations.",
              "Isolated sessions to continued readiness activity.",
            ]}
          />
          <p>
            A-CySec Simulation is especially relevant where the institution
            wants ongoing exposure beyond a single PRAP or Hackathon.
          </p>
        </div>
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">Campaign Reporting</h2>
        <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
          <p>
            After an authorised simulation campaign, the institution may receive
            reporting based on the implemented platform capability and agreed
            scope.
          </p>
          <p>Possible reporting areas include:</p>
          <List
            items={[
              "Campaign summary.",
              "Participating student group.",
              "Delivery observations.",
              "Interaction patterns.",
              "Reporting behaviour.",
              "Common awareness gaps.",
              "Department-level patterns.",
              "Scenario performance.",
              "Readiness observations.",
              "Recommended next awareness priorities.",
              "Campaign timeline.",
              "Comparison with earlier campaigns where supported.",
            ]}
          />
          <p className="rounded-2xl bg-blue-50 p-6">
            Individual student scoring, complete accuracy and report screenshots
            are not promised. One click should not be treated as a complete
            judgement of a student, findings should not be used to shame
            students, and campaign results should not be the only basis for
            academic or disciplinary decisions.
          </p>
        </div>
      </Section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">Campus-Wide Approach</h2>
        <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Cyber risk is not limited to one department. Students across
            engineering, management, commerce and other streams may encounter
            fake placement messages, internship scams, suspicious payment
            requests, account verification fraud, social-media impersonation,
            malicious links, urgent credential requests and fake academic
            communication.
          </p>
          <p>
            A campus-wide approach allows institutions to build a more
            consistent awareness culture. Possible institutional scope may
            include selected department campaigns, multi-department campaigns,
            year-wise student groups, campus-wide awareness campaigns, repeated
            annual campaigns, and faculty or staff awareness where separately
            supported and agreed.
          </p>
        </div>
      </Section>
      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">
          What A-CySec Simulation Does Not Do
        </h2>
        <div className="mt-7 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
          <p>A-CySec Simulation does not:</p>
          <List
            items={[
              "Conduct real cyberattacks.",
              "Steal or collect student passwords.",
              "Install malware.",
              "Access private student accounts.",
              "Use unauthorised company identities.",
              "Guarantee complete protection from phishing.",
              "Guarantee cybersecurity compliance.",
              "Guarantee placement outcomes.",
              "Replace technical cybersecurity controls.",
              "Replace institutional security policies.",
              "Replace faculty or IT-team judgement.",
              "Publicly shame students.",
              "Provide a complete measure of student intelligence or employability.",
              "Treat one campaign as enough for permanent readiness.",
              "Operate without institutional authorisation.",
            ]}
          />
          <p>
            The platform is an educational simulation and readiness tool. It
            should be used as one part of a broader institutional
            cyber-awareness approach.
          </p>
        </div>
      </Section>
      <Section muted>
        <h2 className="text-3xl font-bold sm:text-4xl">
          Why Institutions May Choose A-CySec Simulation
        </h2>
        <Cards
          items={[
            [
              "Practical Exposure",
              "Students experience realistic, controlled cyber-risk situations instead of only learning through presentations.",
            ],
            [
              "Institutional Visibility",
              "Relevant stakeholders gain structured observations about student response and awareness patterns.",
            ],
            [
              "Continued Readiness",
              "Repeated authorised campaigns can reinforce safer digital behaviour over time.",
            ],
          ]}
        />
        <p className="mt-8 text-lg font-semibold text-[#004aad]">
          The goal is not to trick students. The goal is to help them recognise
          the tactics that real attackers use before those tactics cause harm.
        </p>
      </Section>
      <Section>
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
          <ShieldCheck className="mx-auto text-orange-300" size={34} />
          <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
            Build Cyber Awareness Through Safe, Practical Simulation
          </h2>
          <p className="mt-6 text-lg leading-8 text-blue-100">
            Help students recognise phishing, social engineering and suspicious
            digital communication before they encounter a real threat. A-CySec
            Simulation gives institutions a structured way to create practical
            awareness, observe response patterns and plan continued readiness
            development.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/contactus"
              onClick={() =>
                track(
                  "acysec_demo_cta_click",
                  "Request an A-CySec Demo",
                  "/contactus",
                  "final_cta",
                )
              }
              className="inline-flex justify-center rounded-full bg-white px-7 py-3.5 font-bold text-[#004aad]"
            >
              Request an A-CySec Demo
            </Link>
            <a
              href="/#process-journey"
              onClick={() =>
                track(
                  "back_to_process_click",
                  "Back to Process Journey",
                  "/#process-journey",
                  "final_cta",
                )
              }
              className="inline-flex justify-center rounded-full border border-white/50 px-7 py-3.5 font-bold text-white"
            >
              Back to Process Journey
            </a>
          </div>
        </div>
      </section>
      <nav
        aria-label="Process navigation"
        className="border-t border-slate-200 bg-white py-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 sm:flex-row sm:justify-between sm:px-8">
          <Link
            to="/process/hackathon"
            onClick={() => {
              track(
                "acysec_hackathon_previous_click",
                "Previous Process",
                "/process/hackathon",
                "process_navigation",
              );
              track(
                "previous_process_click",
                "Previous Process",
                "/process/hackathon",
                "process_navigation",
              );
            }}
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
            to="/contactus"
            onClick={() =>
              track(
                "acysec_demo_cta_click",
                "Request a Product Demo",
                "/contactus",
                "process_navigation",
              )
            }
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#004aad] px-5 py-3 font-semibold text-white"
          >
            Request a Product Demo
          </Link>
        </div>
      </nav>
    </main>
  );
}
