import { useEffect } from "react";

// ---- Fill these in before you publish ----
const OPERATOR_NAME = "Shiv Singh";
const CONTACT_EMAIL = "singhshiv0402.com";
const LAST_UPDATED = "December 26, 2026";
const DISPUTE_CITY = "Lucknow, Uttar Pradesh, India";
const PRIVACY_POLICY_PATH = "/privacy-policy";

// ---- Switch this to match what Hiremap really does ----
const HAS_RESUME_REVIEWER = true;

// A block is a paragraph or a list. A paragraph can use `parts` to mix plain
// text with links: a string, { href, label }, or { email: true }.
function buildSections() {
  return [
    {
      id: "who-we-are",
      title: "Who we are",
      blocks: [
        {
          text: `Hiremap is operated by ${OPERATOR_NAME}, based in India ("we", "us", "our"). You can contact us at ${CONTACT_EMAIL}.`,
        },
      ],
    },
    {
      id: "who-can-use-hiremap",
      title: "Who can use Hiremap",
      blocks: [
        {
          text: "You must be at least 18 years old to create an account. By signing up, you confirm that the information you give us is accurate and that you have the legal capacity to agree to these Terms.",
        },
      ],
    },
    {
      id: "your-account",
      title: "Your account",
      blocks: [
        {
          text: "You are responsible for keeping your password safe and for everything that happens under your account. Tell us at once if you think someone else has accessed it. You may keep only one account, and you may not share it or sell access to it.",
        },
      ],
    },
    {
      id: "what-hiremap-provides",
      title: "What Hiremap provides",
      blocks: [
        {
          text: "Hiremap lets you browse a directory of companies, save favourites, and track your job applications. Hiremap is a discovery and organisation tool. We are not a recruitment agency or employer, we do not place candidates, and we do not guarantee that you will get an interview, an offer or a job.",
        },
      ],
    },
    {
      id: "company-information",
      title: "Company information",
      blocks: [
        {
          text: "Company details come from publicly available sources and may be incomplete, outdated or wrong. Check important details, such as hiring status and location, on the company's own website before you act on them. Hiremap is not affiliated with, endorsed by or sponsored by the companies listed, unless we say so. Company names and logos belong to their owners.",
        },
      ],
    },
    ...(HAS_RESUME_REVIEWER
      ? [
          {
            id: "ai-resume-reviewer",
            title: "AI Resume Reviewer",
            blocks: [
              {
                text: "When the AI Resume Reviewer is available, its feedback is generated automatically and may contain mistakes. Treat it as a suggestion, not professional advice, and use your own judgement. We do not promise that following its feedback will improve your chances of being hired.",
              },
            ],
          },
        ]
      : []),
    {
      id: "your-content",
      title: "Your content",
      blocks: [
        {
          text: `You own the content you add to Hiremap, such as tracker notes, messages${
            HAS_RESUME_REVIEWER ? " and resumes" : ""
          }. You give us a limited licence to store, process and display that content only as needed to run the service for you. Do not add content that you do not have the right to share, or that includes other people's private information.`,
        },
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      blocks: [
        { text: "When using Hiremap, you agree not to:" },
        {
          list: [
            "break the law or violate anyone's rights;",
            "use bots, scrapers or other automated tools to copy the company directory or overload the service, without our written permission;",
            "try to access other users' accounts or data, or probe the service for security weaknesses;",
            "upload malware or anything meant to disrupt or damage the service;",
            "send spam, or use the Contact form to harass or mislead us;",
            "pretend to be another person or company.",
          ],
        },
      ],
    },
    {
      id: "intellectual-property",
      title: "Our intellectual property",
      blocks: [
        {
          text: "The Hiremap name, logo, design and code belong to us or our licensors. You may use Hiremap for your own personal job search, but you may not copy, modify, resell or build a competing product from it without our permission.",
        },
      ],
    },
    {
      id: "third-party",
      title: "Third-party sites and services",
      blocks: [
        {
          text: "Hiremap links to company websites and relies on third-party services such as Supabase and Vercel. We do not control other websites or services and are not responsible for their content or practices. Your use of them is at your own risk.",
        },
      ],
    },
    {
      id: "availability",
      title: "Availability and changes to the service",
      blocks: [
        {
          text: `Hiremap is an early-stage product. We may add, change or remove features, including features marked "Coming soon", and the service may sometimes be unavailable because of maintenance or technical problems. We do not promise it will always run without interruption or errors.`,
        },
      ],
    },
    {
      id: "termination",
      title: "Suspension and termination",
      blocks: [
        {
          parts: [
            "You can stop using Hiremap and delete your account at any time. We may suspend or close your account if you break these Terms, misuse the service, or if we have to by law. If your account is closed, your data will be handled as described in our ",
            { href: PRIVACY_POLICY_PATH, label: "Privacy Policy" },
            ".",
          ],
        },
      ],
    },
    {
      id: "disclaimer",
      title: "Disclaimer of warranties",
      blocks: [
        {
          text: `Hiremap is provided "as is" and "as available". To the fullest extent the law allows, we do not give any promise or warranty, express or implied, about the accuracy of company information, the results of using the service, or that it will meet your needs.`,
        },
      ],
    },
    {
      id: "liability",
      title: "Limitation of liability",
      blocks: [
        {
          text: "To the fullest extent the law allows, we are not liable for any indirect or consequential loss, or for loss of opportunity, income or data, arising from your use of Hiremap. Where the law allows us to limit liability, our total liability to you for any claim is limited to the amount you paid us for Hiremap in the 12 months before the claim, which is zero for a free service. Nothing in these Terms limits any liability that cannot legally be limited.",
        },
      ],
    },
    {
      id: "privacy",
      title: "Privacy",
      blocks: [
        {
          parts: [
            "Our ",
            { href: PRIVACY_POLICY_PATH, label: "Privacy Policy" },
            " explains how we collect and use your personal data. By using Hiremap, you also agree to the Privacy Policy.",
          ],
        },
      ],
    },
    {
      id: "governing-law",
      title: "Governing law and disputes",
      blocks: [
        {
          text: `These Terms are governed by the laws of India. If a dispute arises, please contact us first so we can try to resolve it informally. If that fails, the courts at ${DISPUTE_CITY}, India, will have jurisdiction.`,
        },
      ],
    },
    {
      id: "changes",
      title: "Changes to these Terms",
      blocks: [
        {
          text: `We may update these Terms from time to time. When we do, we will change the "Last updated" date above, and for significant changes we will notify you on the site or by email. If you keep using Hiremap after the changes take effect, you accept the updated Terms.`,
        },
      ],
    },
    {
      id: "contact",
      title: "Contact us",
      blocks: [
        {
          parts: [
            "If you have questions about these Terms, write to us at ",
            { email: true },
            ".",
          ],
        },
      ],
    },
  ];
}

const linkClass =
  "text-blue-600 underline-offset-2 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";

function Part({ part }) {
  if (typeof part === "string") return part;
  if (part.email) {
    return (
      <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
        {CONTACT_EMAIL}
      </a>
    );
  }
  return (
    <a href={part.href} className={linkClass}>
      {part.label}
    </a>
  );
}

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
      {block.parts
        ? block.parts.map((part, i) => <Part key={i} part={part} />)
        : block.text}
    </p>
  );
}

export default function TermsOfService() {
  // Numbers come from the position, so hiding a section never leaves a gap.
  const sections = buildSections().map((section, index) => ({
    ...section,
    heading: `${index + 1}. ${section.title}`,
  }));

  useEffect(() => {
    document.title = "Terms of Service | Hiremap";
  }, []);

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
        <header className="max-w-4xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Last updated: {LAST_UPDATED}
          </p>
          <p className="mt-6 leading-7 text-slate-700">
            These Terms govern your use of Hiremap, a website that helps people
            discover and track startup companies. Please read them carefully.
            By creating an account or using Hiremap, you agree to these Terms.
            If you do not agree, please do not use Hiremap.
          </p>
        </header>

        <div className="mt-12 flex gap-16">
          <nav
            aria-label="Terms of service sections"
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
                      {section.heading}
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
                  {section.heading}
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