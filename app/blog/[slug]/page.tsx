import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PostCard from '@/components/PostCard';
import Prose from '@/components/Prose';
import { Contact } from '@/components/sections';
import { Arrow } from '@/components/ui';
import { formatDate, headingId, headingsOf, postBySlug, readingTime, sortedPosts } from '@/lib/blog';
import JsonLd from '@/components/JsonLd';
import { bySlug, company } from '@/lib/data';
import { breadcrumbLd, pageMeta, postLd, snippet } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => sortedPosts().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = postBySlug[(await params).slug];
  if (!p) return {};
  return pageMeta({
    title: p.seoTitle ?? p.title,
    description: snippet(p.excerpt),
    path: `/blog/${p.slug}`,
    type: 'article',
    publishedTime: p.date,
    section: p.category,
    tags: [p.category, ...(p.service ? [bySlug[p.service].name] : [])],
  });
}

export default async function PostPage({ params }: Props) {
  const p = postBySlug[(await params).slug];
  if (!p) notFound();
  const service = p.service ? bySlug[p.service] : undefined;
  const toc = headingsOf(p);
  const more = sortedPosts()
    .filter((x) => x.slug !== p.slug)
    .sort((a, b) => Number(b.service === p.service) - Number(a.service === p.service))
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          postLd(p, p.body.split(/\s+/).length),
          breadcrumbLd([
            ['Home', '/'],
            ['Blog', '/blog'],
            [p.title, `/blog/${p.slug}`],
          ]),
        ]}
      />

      {/* Title */}
      <section className="on-dark bg-forest pt-[calc(var(--hdr)+clamp(36px,6vw,80px))] pb-[clamp(120px,14vw,200px)]" data-dark>
        <div className="wrap">
          <div className="grid max-w-[980px] justify-items-start gap-6">
            <p className="label rv flex flex-wrap gap-2.5 !text-cream/55">
              <Link className="hover:text-sand" href="/">
                Home
              </Link>
              <span>/</span>
              <Link className="hover:text-sand" href="/blog">
                Blog
              </Link>
              <span>/</span>
              <span className="text-sand">{p.category}</span>
            </p>
            <h1 className="rv font-serif text-[clamp(38px,5.2vw,72px)] leading-[1.02] tracking-[-0.01em] text-balance">{p.title}</h1>
            <p className="lede rv">{p.excerpt}</p>
            <p className="label rv flex flex-wrap gap-x-4 gap-y-1 !text-cream/60">
              <span>{p.author ?? 'ConstructXR team'}</span>
              <span>{formatDate(p.date)}</span>
              <span>{readingTime(p)} min read</span>
            </p>
          </div>
        </div>
      </section>

      {/* Cover, overlapping the title band */}
      <div className="wrap -mt-[clamp(90px,11vw,160px)]">
        <figure className="rv aspect-[16/9] overflow-hidden rounded-[18px] bg-paper shadow-[0_40px_80px_-40px_rgba(0,0,0,0.5)] md:aspect-[21/9]">
          <img className="h-full w-full object-cover" src={`/img/${p.img}`} alt="" style={{ objectPosition: p.imgPos }} />
        </figure>
      </div>

      {/* Article */}
      <section className="pt-[clamp(48px,6vw,88px)] pb-[clamp(64px,8vw,112px)]">
        <div className="wrap grid items-start gap-[clamp(40px,6vw,88px)] lg:grid-cols-[minmax(0,68ch)_1fr]">
          <article className="min-w-0">
            <Prose body={p.body} />
            <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <span className="label mr-1">Share</span>
              <a className="chip !border-line" href={`https://wa.me/?text=${encodeURIComponent(`${p.title} — ${company.url}/blog/${p.slug}`)}`} target="_blank" rel="noopener">
                WhatsApp
              </a>
              <a className="chip !border-line" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${company.url}/blog/${p.slug}`)}`} target="_blank" rel="noopener">
                LinkedIn
              </a>
              <a className="chip !border-line" href={`mailto:?subject=${encodeURIComponent(p.title)}&body=${encodeURIComponent(`${company.url}/blog/${p.slug}`)}`}>
                Email
              </a>
            </div>
          </article>

          <aside className="grid gap-6 lg:sticky lg:top-[calc(var(--hdr)+28px)]">
            {toc.length > 1 && (
              <nav aria-label="In this article" className="hidden border-t border-line pt-5 lg:block">
                <p className="label mb-3">In this article</p>
                <ol className="grid gap-2 text-[14.5px]">
                  {toc.map((t) => (
                    <li key={t}>
                      <a className="text-mute hover:text-forest" href={`#${headingId(t)}`}>
                        {t}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <div className="on-dark grid gap-4 rounded-[16px] bg-forest p-6">
              <p className="label">{service ? 'Related service' : 'Work with us'}</p>
              <p className="font-serif text-[28px] leading-[1.08]">{service ? service.name : 'Planning a project?'}</p>
              <p className="text-[14.5px] text-cream/70">{service ? service.short : 'Tell us about it and we’ll recommend the right mix of services.'}</p>
              <div className="flex flex-wrap gap-2">
                <a className="btn btn-sand btn-sm" href="#contact" data-pick={service?.name}>
                  Get a quote <Arrow />
                </a>
                {service && (
                  <Link className="btn btn-ghost btn-sm" href={`/services/${service.slug}`}>
                    Learn more
                  </Link>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {more.length > 0 && (
        <section className="sec border-t border-line bg-paper">
          <div className="wrap">
            <div className="rv mb-[clamp(32px,4vw,56px)] flex flex-wrap items-end justify-between gap-4">
              <h2 className="h2">
                Keep <em>reading.</em>
              </h2>
              <Link className="lnk font-semibold" href="/blog">
                All articles
              </Link>
            </div>
            <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {more.map((x) => (
                <PostCard key={x.slug} post={x} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Contact selected={service?.name ?? ''} />
    </>
  );
}
