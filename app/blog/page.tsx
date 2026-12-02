import type { Metadata } from 'next';
import Link from 'next/link';
import PostCard from '@/components/PostCard';
import { Contact, CtaBand } from '@/components/sections';
import JsonLd from '@/components/JsonLd';
import { sortedPosts } from '@/lib/blog';
import { blogLd, breadcrumbLd, pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Blog — Real Estate Visualization & Marketing',
  description: 'Practical guides for developers, architects and property brands on VR walkthroughs, digital sales kits, drone shoots and launching projects that sell.',
  path: '/blog',
});

export default function BlogPage() {
  const all = sortedPosts();
  const [featured, ...rest] = all;
  return (
    <>
      <JsonLd
        data={[
          blogLd(all),
          breadcrumbLd([
            ['Home', '/'],
            ['Blog', '/blog'],
          ]),
        ]}
      />
      <section className="on-dark bg-forest pt-[calc(var(--hdr)+clamp(36px,6vw,80px))] pb-[clamp(48px,6vw,80px)]" data-dark>
        <div className="wrap grid items-end gap-x-[clamp(24px,6vw,96px)] gap-y-6 md:grid-cols-[1.3fr_1fr]">
          <div className="grid gap-5">
            <p className="label rv flex gap-2.5 !text-cream/55">
              <Link className="hover:text-sand" href="/">
                Home
              </Link>
              <span>/</span>
              Blog
            </p>
            <h1 className="h1 rv">
              Ideas for projects that <em className="text-sand">sell.</em>
            </h1>
          </div>
          <p className="lede rv">Practical guides on VR, interactive 3D, sales kits, aerial film and launch marketing — for developers, architects and property brands.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid gap-[clamp(56px,7vw,96px)]">
          {featured && <PostCard post={featured} featured />}
          {rest.length > 0 && (
            <div className="grid gap-x-6 gap-y-14 border-t border-line pt-[clamp(40px,5vw,64px)] md:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand
        title={
          <>
            Have a project in <em>mind?</em>
          </>
        }
        text="Tell us where it is and what you want buyers to experience — we’ll recommend a scope and send a tailored quote."
      />
      <Contact selected="" />
    </>
  );
}
