import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '@/components/ui';
import { services } from '@/lib/data';

// Next.js adds noindex to 404 responses itself.
export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="on-dark grid min-h-[100svh] items-center bg-forest pt-[var(--hdr)]" data-dark>
      <div className="wrap grid justify-items-start gap-6 py-20">
        <p className="label">Error 404</p>
        <h1 className="h1">
          This page isn’t <em>built yet.</em>
        </h1>
        <p className="lede">The link may be old or mistyped. Try one of our services, or head back to the home page.</p>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => (
            <Link key={s.slug} className="chip" href={`/services/${s.slug}`}>
              {s.name}
            </Link>
          ))}
        </div>
        <Link className="btn btn-sand mt-2" href="/">
          Back to home <Arrow />
        </Link>
      </div>
    </section>
  );
}
