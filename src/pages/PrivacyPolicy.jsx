import { useEffect } from "react";

// ---- Fill these in before you publish ----
const OPERATOR_NAME = "Shiv Singh";
const CONTACT_EMAIL = "singhshiv0402@gmail.com.com";
const LAST_UPDATED = "December 26, 2026";
const CONTACT_FORM_PROVIDER = "Formspree"; // change to the service you actually use
const AI_PROVIDER = "[AI model provider]";
const ACCOUNT_DELETION_DAYS = 30;
const MESSAGE_RETENTION_MONTHS = 12;

// ---- Switch these to match what Hiremap really does ----
const HAS_GOOGLE_SIGN_IN = true;
const HAS_VISITOR_COUNT = true;
const RESUME_REVIEWER_IS_LIVE = false;

function buildSections() {
  return [
    {
      id: "who-we-are",
      title: "1. Who we are",
      blocks: [
        {
          text: `Hiremap is operated by ${OPERATOR_NAME}, based in India. You can reach us at ${CONTACT_EMAIL}.`,
        },
      ],
    },
    {
      id: "information-we-collect",
      title: "2. Information we collect",
      blocks: [
        {
          lead: "Account information.",
          text:
            "When you sign up, we collect your full name, email address and a password. Your password is handled by our authentication provider and is stored in hashed form. We never see or store it in plain text." +
            (HAS_GOOGLE_SIGN_IN
              ? " If you sign in with Google, we receive your name and email address from Google."
              : ""),
        },
        {
          lead: "Information you create on Hiremap.",
          text: "This includes the companies you save as favourites and the entries you add to the Application Tracker, such as company, status and any notes you write.",
        },
        {
          lead: "Messages you send us.",
          text: "If you use the Contact form, we collect your name, email address and message so we can reply.",
        },
        ...(RESUME_REVIEWER_IS_LIVE
          ? [
              {
                lead: "Resumes.",
                text: "If you choose to submit a resume to the AI Resume Reviewer, we process its contents only to generate your feedback.",
              },
            ]
          : []),
        {
          lead: "Basic technical information.",
          text:
            "We may collect limited usage data, such as pages visited and browser type." +
            (HAS_VISITOR_COUNT
              ? " We also store an anonymous random identifier in your browser so a returning visitor is not counted twice."
              : ""),
        },
        {
          text: "We do not ask for your phone number, government ID or payment details.",
        },
      ],
    },
    {
      id: "how-we-use-it",
      title: "3. How we use your information",
      blocks: [
        {
          list: [
            "To create and secure your account and let you log in.",
            "To save your favourites and application tracker so they are available on any device.",
            "To reply to your messages and provide support.",
            ...(RESUME_REVIEWER_IS_LIVE
              ? ["To generate resume feedback when you request it."]
              : []),
            "To understand how Hiremap is used and to fix bugs and improve the product.",
            "To protect the service against spam, abuse and security threats.",
          ],
        },
        {
          text: "We do not sell your personal data, and we do not use it for third-party advertising.",
        },
      ],
    },
    {
      id: "consent",
      title: "4. Consent and legal basis",
      blocks: [
        {
          text: "We process your personal data based on your consent, which you give when you create an account, submit a form or use a feature that needs your data. You can withdraw consent at any time by deleting your account or contacting us. We handle personal data in line with applicable Indian law, including the Digital Personal Data Protection Act, 2023.",
        },
      ],
    },
    {
      id: "sharing",
      title: "5. Who we share data with",
      blocks: [
        {
          text: "We use trusted service providers to run Hiremap. They process data only to provide their service to us:",
        },
        {
          list: [
            "Supabase, for authentication and database storage.",
            "Vercel, for hosting the website.",
            `${CONTACT_FORM_PROVIDER}, for delivering Contact form messages to us.`,
            ...(RESUME_REVIEWER_IS_LIVE
              ? [
                  `${AI_PROVIDER}, to generate feedback on resumes you submit.`,
                ]
              : []),
          ],
        },
        {
          text: "We may also disclose information if required by law or to protect our rights and the safety of users.",
        },
      ],
    },
    {
      id: "cookies",
      title: "6. Cookies and local storage",
      blocks: [
        {
          text:
            "Hiremap uses cookies or browser local storage to keep you logged in and to remember basic preferences." +
            (HAS_VISITOR_COUNT
              ? " We also store an anonymous identifier to count visitors."
              : "") +
            " You can clear these at any time in your browser settings, though you may need to log in again.",
        },
      ],
    },
    {
      id: "company-information",
      title: "7. Company information",
      blocks: [
        {
          text: `Company details shown on Hiremap come from publicly available sources. If you represent a company and want information corrected or removed, contact us at ${CONTACT_EMAIL}.`,
        },
      ],
    },
    {
      id: "retention",
      title: "8. Data retention",
      blocks: [
        {
          text: `We keep your account data, favourites and tracker entries for as long as your account is active. If you delete your account, we delete or anonymise your personal data within ${ACCOUNT_DELETION_DAYS} days, except where we must keep it to meet a legal obligation. Contact form messages are kept for up to ${MESSAGE_RETENTION_MONTHS} months.`,
        },
      ],
    },
    {
      id: "security",
      title: "9. Security",
      blocks: [
        {
          text: "We use reasonable safeguards to protect your data, including encrypted connections (HTTPS), hashed passwords and access controls on our database so that users can only access their own records. No system is completely secure, so we cannot guarantee absolute security.",
        },
      ],
    },
    {
      id: "your-rights",
      title: "10. Your rights",
      blocks: [
        { text: "You can ask us to:" },
        {
          list: [
            "give you a copy of the personal data we hold about you;",
            "correct data that is wrong or incomplete;",
            "delete your account and personal data;",
            "withdraw your consent.",
          ],
        },
        {
          text: `To make a request, email ${CONTACT_EMAIL}. We will respond within a reasonable time.`,
        },
      ],
    },
    {
      id: "children",
      title: "11. Children",
      blocks: [
        {
          text: "Hiremap is meant for people aged 18 and over. We do not knowingly collect personal data from children. If you believe a child has given us data, contact us and we will delete it.",
        },
      ],
    },
    {
      id: "other-websites",
      title: "12. Links to other websites",
      blocks: [
        {
          text: "Hiremap links to company websites and other third-party sites. We do not control them and are not responsible for their privacy practices. Please read their policies.",
        },
      ],
    },
    {
      id: "changes",
      title: "13. Changes to this policy",
      blocks: [
        {
          text: 'We may update this policy from time to time. When we do, we will change the "Last updated" date above, and for significant changes we will notify you on the site or by email.',
        },
      ],
    },
    {
      id: "contact",
      title: "14. Contact us",
      blocks: [
        {
          text: "If you have questions or concerns about this policy, write to us at ",
          email: true,
          after: ".",
        },
      ],
    },
  ];
}

const linkClass =
  "text-blue-600 underline-offset-2 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";

function Block({ block }) {
  if (block.list) {
    return (
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700 marker:text-slate-400">
        {block.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  return (
    <p className="mt-3 leading-7 text-slate-700">
      {block.lead && (
        <strong className="font-semibold text-slate-900">{block.lead} </strong>
      )}
      {block.text}
      {block.email && (
        <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
          {CONTACT_EMAIL}
        </a>
      )}
      {block.after}
    </p>
  );
}

export default function PrivacyPolicy() {
  const sections = buildSections();

  useEffect(() => {
    document.title = "Privacy Policy | Hiremap";
  }, []);

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
        <header className="max-w-4xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Last updated: {LAST_UPDATED}
          </p>
          <p className="mt-6 leading-7 text-slate-700">
            Hiremap helps people discover and track startup companies. This
            policy explains what personal data we collect, why we collect it,
            who we share it with, and the choices you have. By creating an
            account or using Hiremap, you agree to the practices described
            here.
          </p>
        </header>

        <div className="mt-12 flex gap-16">
          <nav
            aria-label="Privacy policy sections"
            className="hidden w-56 shrink-0 lg:block"
          >
            <div className="sticky top-24">
              <p className="text-sm font-semibold text-slate-900">
                On this page
              </p>
              <ul className="mt-3 space-y-2 border-l border-slate-200 text-sm">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="-ml-px block border-l border-transparent py-0.5 pl-4 text-slate-600 hover:border-blue-600 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <article className="min-w-0 max-w-2xl flex-1 space-y-10">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="scroll-mt-24"
              >
                <h2
                  id={`${section.id}-title`}
                  className="text-xl font-semibold text-slate-900"
                >
                  {section.title}
                </h2>
                {section.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </section>
            ))}
          </article>
        </div>
      </div>
    </main>
  );
}