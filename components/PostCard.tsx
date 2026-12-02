import Link from 'next/link';
import { formatDate, readingTime, type Post } from '@/lib/blog';
import { Arrow } from './ui';

/** Blog post card. `featured` lays it out side by side, for the newest post. */
export default function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article className={`rv group relative grid content-start gap-5 ${featured ? 'items-center md:grid-cols-[1.25fr_1fr] md:gap-[clamp(28px,4vw,56px)]' : ''}`}>
      <div className={`overflow-hidden rounded-[16px] bg-paper ${featured ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
        <img
          className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.04]"
          src={`/img/${post.img}`}
          alt=""
          loading={featured ? undefined : 'lazy'}
          style={{ objectPosition: post.imgPos }}
        />
      </div>
      <div className="grid content-start gap-3">
        <p className="label flex flex-wrap gap-x-3">
          <span className="text-forest">{post.category}</span>
          <span>{formatDate(post.date)}</span>
          <span>{readingTime(post)} min read</span>
        </p>
        <h3 className={`font-serif leading-[1.08] ${featured ? 'text-[clamp(32px,3.6vw,50px)]' : 'text-[clamp(24px,2.2vw,30px)]'}`}>
          {/* the whole card is clickable through this link */}
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-forest">
            {post.title}
          </Link>
        </h3>
        <p className={`text-mute ${featured ? 'text-[16.5px]' : 'line-clamp-3 text-[15px]'}`}>{post.excerpt}</p>
        <span className="mt-1 inline-flex items-center gap-2 text-[14.5px] font-semibold text-forest transition-[gap] group-hover:gap-3">
          Read article <Arrow className="!h-4 !w-4" />
        </span>
      </div>
    </article>
  );
}
