import Link from 'next/link';

/** ConstructXR logo mark — traced from the brand logo, inherits text colour. */
export function Mark({ className = '' }: { className?: string }) {
  return (
    <svg className={`mark ${className}`} viewBox="0 0 843 1107" aria-hidden="true">
      <path className="mark__o" d="M421 0 843 223V886L722 821V293L421 133 121 293V815L421 973V1107L0 886V223Z" />
      <path className="mark__i" d="M421 213 610 314 421 416 233 314Z" />
      <path className="mark__i" d="M194 333 312 398V711L194 776Z" />
      <path className="mark__i" d="M648 333V776L530 711V398Z" />
      <path className="mark__i" d="M421 694 610 796 421 896 233 796Z" />
    </svg>
  );
}

/** Logo + "ConstructXR" wordmark in Poppins. */
export function Brand({ accent = false }: { accent?: boolean }) {
  return (
    <Link href="/" aria-label="ConstructXR home" className="inline-flex items-center gap-2.5">
      <Mark className="h-[30px] w-auto flex-none fill-current" />
      <span className="font-brand text-xl leading-none font-semibold tracking-[-0.01em]">
        Construct<b className={`font-bold ${accent ? 'text-sand' : ''}`}>XR</b>
      </span>
    </Link>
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
