import PageLink from './PageLink';

/** ConstructXR logo mark — the hexagonal "C" with the cube inside. Inherits text colour. */
export const MARK_PATHS = {
  outer: 'M287 0 574 166 505 205 287 81 69 204V448L287 571 505 447 574 486 287 652 0 486V166Z',
  inner: [
    'M287 139 413 210 287 282 161 210Z',
    'M287 370 413 442 287 513 161 442Z',
    'M117 233 176 267V391L117 424Z',
    'M457 233V424L398 391V267Z',
  ],
};

export function Mark({ className = '' }: { className?: string }) {
  return (
    <svg className={`mark ${className}`} viewBox="0 0 574 652" aria-hidden="true">
      <path className="mark__o" d={MARK_PATHS.outer} />
      {MARK_PATHS.inner.map((d) => (
        <path key={d} className="mark__i" d={d} />
      ))}
    </svg>
  );
}

/** Logo + "ConstructXR" wordmark in Poppins Bold, as in the brand logo. */
export function Brand() {
  return (
    <PageLink href="/" aria-label="ConstructXR home" className="inline-flex items-center gap-2.5">
      <Mark className="h-[30px] w-auto flex-none fill-current" />
      <span className="font-brand text-xl leading-none font-bold tracking-[-0.01em]">ConstructXR</span>
    </PageLink>
  );
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg className={`arr ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.7 15L2 22l5.200-1.300A10 10 0 1 0 12 2Zm0 1.800a8.200 8.200 0 1 1-4.300 15.200l-.3-.2-2.800.7.8-2.700-.2-.3A8.200 8.200 0 0 1 12 3.800Z" />
      <path d="M8.500 7.500h1.300l.9 2.200-.8 1c.6 1.200 1.600 2.200 2.900 2.900l1-.9 2.200 1v1.300c0 .6-.5 1-1.100 1C11.300 15.800 8 12.600 7.600 8.600c0-.6.400-1.100.9-1.100Z" />
    </svg>
  );
}

/** Two-part headline: plain first part, italic second part. */
export function Head({ parts }: { parts: string[] }) {
  return (
    <>
      {parts[0]} <em>{parts[1]}</em>
    </>
  );
}
