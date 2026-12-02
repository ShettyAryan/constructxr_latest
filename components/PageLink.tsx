'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentProps, MouseEvent } from 'react';

/**
 * Link to the top of a page (Home, a service page). Navigating opens the new page at its hero;
 * clicking it while already on that page jumps back to the hero instead of doing nothing.
 */
export default function PageLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    (e.currentTarget as HTMLElement).blur();
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (href === pathname) {
      e.preventDefault();
      if (location.hash) history.replaceState(history.state, '', pathname);
      scrollTo({ top: 0, behavior: 'instant' });
    }
  };
  return <Link href={href} scroll onClick={handle} {...rest} />;
}
