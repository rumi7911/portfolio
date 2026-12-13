import { newsletterLatestIssueUrl, newsletterLink } from '@/content/links';

const sections = [
  {
    title: 'Top stories',
    description: 'The two or three stories that matter to small businesses, with sources.',
  },
  {
    title: 'Exploited this week',
    description: 'Flaws attackers are already using, and the question to ask your IT person.',
  },
  {
    title: 'Fix this week',
    description: 'One practical change you can make before Friday.',
  },
];

const buttonClass =
  'inline-flex min-h-11 min-w-max items-center justify-center rounded border border-accent bg-accent px-5 text-center font-mono text-xs font-semibold uppercase leading-none tracking-wider text-white transition-transform hover:-translate-y-0.5';

type NewsletterSignupProps = {
  /** Where the block sits; becomes utm_medium so signups can be attributed. */
  placement: string;
  /** Optional line tying the newsletter to the page it appears on. */
  lead?: string;
};

/** Small card that matches the homepage profile card. */
export function NewsletterCard({ placement }: { placement: string }) {
  return (
    <div className="border border-border bg-surface p-5">
      <p className="font-mono text-xs uppercase tracking-wider text-muted">
        Newsletter
      </p>
      <p className="mt-4 font-mono text-base font-semibold">BrightCert Brief</p>
      <p className="mt-1 text-sm leading-6 text-muted">
        The cyber security news that matters each week, and what I&apos;d
        actually do about it. Every Monday, 7am UK.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a
          href={newsletterLink(placement)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass}
        >
          <span className="whitespace-nowrap">Subscribe free</span>
        </a>
        <a
          href={newsletterLatestIssueUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-link"
        >
          Read issue #1
        </a>
      </div>
    </div>
  );
}

/** Full-width block for the writing index and security posts. */
export function NewsletterSignup({ placement, lead }: NewsletterSignupProps) {
  return (
    <section
      aria-labelledby={`newsletter-heading-${placement}`}
      className="border border-border bg-surface p-8 sm:p-10"
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
            Newsletter · BrightCert Brief
          </p>
          <h2
            id={`newsletter-heading-${placement}`}
            className="mt-3 font-mono text-2xl font-semibold leading-tight"
          >
            The cyber security news that matters each week, and what I&apos;d
            actually do about it.
          </h2>
          {lead ? (
            <p className="mt-4 text-sm leading-6 text-muted">{lead}</p>
          ) : null}
          <ul className="mt-6 space-y-3">
            {sections.map((section) => (
              <li key={section.title} className="text-sm leading-6 text-muted">
                <span className="font-mono font-semibold text-ink dark:text-paper">
                  {section.title}:
                </span>{' '}
                {section.description}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3 lg:items-end">
          <a
            href={newsletterLink(placement)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass}
          >
            <span className="whitespace-nowrap">Subscribe free</span>
          </a>
          <p className="text-xs text-muted lg:text-right">
            One email every Monday, 7am UK. Unsubscribe any time.
          </p>
          <a
            href={newsletterLatestIssueUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-link"
          >
            Read issue #1 first
          </a>
        </div>
      </div>
    </section>
  );
}
