import { useEffect } from "react";

// ---- Fill these in before you publish ----
const CONTACT_EMAIL = "singhshiv0402.com";
const LAST_UPDATED = "December 26, 2026";
const PRIVACY_POLICY_PATH = "/privacy-policy";

// ---- Switch these to match what Hiremap really stores ----
const HAS_GOOGLE_SIGN_IN = true;
const HAS_VISITOR_COUNT = true;

// A block is a paragraph or a list. A paragraph can use `lead` (bold start),
// `text`, or `parts` to mix text with links: a string, { bold }, { href, label }
// or { email: true }.
function buildSections() {
  return [
    {
      id: "what-are-cookies",
      title: "What are cookies and local storage?",
      blocks: [
        {
          parts: [
            { bold: "Cookies" },
            " are small text files that a website saves in your browser. ",
            { bold: "Local storage" },
            ` is a similar feature that lets a website keep small pieces of data in your browser. In this policy, we use "cookies" to mean both, unless we say otherwise.`,
          ],
        },
      ],
    },
    {
      id: "how-we-use-them",
      title: "How we use them",
      blocks: [
        {
          text:
            "Hiremap uses only the cookies it needs to work" +
            (HAS_VISITOR_COUNT
              ? ", plus a small amount of anonymous usage counting"
              : "") +
            ". We do not use advertising cookies, and we do not track you across other websites.",
        },
      ],
    },
    {
      id: "what-we-store",
      title: "What we store in your browser",
      blocks: [
        {
          lead: "Login session (essential).",
          text: "When you log in, our authentication provider, Supabase, stores a session token in your browser so you stay logged in as you move between pages. Without it, you would have to log in on every page. It is kept until you log out or clear your browser data.",
        },
        {
          lead: "Preferences (essential).",
          text: "We may remember basic choices you make on the site, such as the state of a menu or a filter. This data stays in your browser and is not sent to us.",
        },
        ...(HAS_VISITOR_COUNT
          ? [
              {
                lead: "Anonymous visitor identifier (analytics).",
                text: "We store a random identifier in your browser so that a returning visitor is not counted twice in our visitor numbers. It does not contain your name or email address, and we do not use it to identify you. It is kept until you clear your browser data.",
              },
            ]
          : []),
      ],
    },
    {
      id: "third-party-cookies",
      title: "Third-party cookies",
      blocks: [
        {
          text: "Some services we use may set their own cookies or similar data:",
        },
        {
          list: [
            ...(HAS_GOOGLE_SIGN_IN
              ? [
                  "Google, if you choose to sign in with Google. Google may set cookies on its own sign-in pages. Their use is covered by Google's own privacy and cookie policies.",
                ]
              : []),
            "Vercel, which hosts Hiremap. It may use technical data, such as logs, to deliver and protect the site.",
          ],
        },
        {
          text: "We do not control these third parties. Please read their policies to learn more.",
        },
      ],
    },
    {
      id: "your-choices",
      title: "Your choices",
      blocks: [
        {
          text: "You can control and delete cookies and local storage through your browser settings. How you do this depends on your browser, and you can usually find the steps in its help pages. Please note:",
        },
        {
          list: [
            "Blocking essential cookies may stop you from logging in or using features such as favourites and the Application Tracker.",
            HAS_VISITOR_COUNT
              ? "Clearing your browser data will log you out and remove your anonymous visitor identifier, so you may be counted as a new visitor next time."
              : "Clearing your browser data will log you out.",
          ],
        },
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      blocks: [
        {
          text: `We may update this Cookie Policy from time to time, for example if we add a new feature that uses cookies. When we do, we will change the "Last updated" date above.`,
        },
      ],
    },
    {
      id: "contact",
      title: "Contact us",
      blocks: [
        {
          parts: [
            "If you have questions about how we use cookies, write to us at ",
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
  if (part.bold) {
    return (
      <strong className="font-semibold text-slate-900">{part.bold}</strong>
    );
  }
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
      {block.lead && (
        <strong className="font-semibold text-slate-900">{block.lead} </strong>
      )}
      {block.parts
        ? block.parts.map((part, i) => <Part key={i} part={part} />)
        : block.text}
    </p>
  );
}

export default function CookiePolicy() {
  // Numbers come from the position, so hiding a section never leaves a gap.
  const sections = buildSections().map((section, index) => ({
    ...section,
    heading: `${index + 1}. ${section.title}`,
  }));

  useEffect(() => {
    document.title = "Cookie Policy | Hiremap";
  }, []);

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
        <header className="max-w-4xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Cookie Policy
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Last updated: {LAST_UPDATED}
          </p>
          <p className="mt-6 leading-7 text-slate-700">
            This policy explains how Hiremap uses cookies and similar
            technologies, such as your browser&apos;s local storage, when you
            visit our website. It should be read together with our{" "}
            <a href={PRIVACY_POLICY_PATH} className={linkClass}>
              Privacy Policy
            </a>
            .
          </p>
        </header>

        <div className="mt-12 flex gap-16">
          <nav
            aria-label="Cookie policy sections"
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