import Link from 'next/link';
import type { ReactNode } from 'react';
import { headingId } from '@/lib/blog';

/* Renders the small formatting set described in lib/blog.ts. Output is plain React
   elements (no raw HTML), so post text can never inject markup.                    */

function inline(text: string, key = 0): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${m.index}`;
    if (m[1]) out.push(<strong key={k}>{inline(m[1], key * 1000 + m.index)}</strong>); // bold may contain a link
    else {
      const href = m[3];
      const cls = 'lnk font-medium text-forest';
      out.push(
        href.startsWith('/') ? (
          <Link key={k} href={href} className={cls}>
            {m[2]}
          </Link>
        ) : href.startsWith('#') ? (
          <a key={k} href={href} className={cls}>
            {m[2]}
          </a>
        ) : (
          <a key={k} href={href} className={cls} target="_blank" rel="noopener">
            {m[2]}
          </a>
        )
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function Prose({ body }: { body: string }) {
  const blocks: ReactNode[] = [];
  const lines = body.trim().split('\n');
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }
    if (line.startsWith('## ')) {
      const t = line.slice(3).trim();
      blocks.push(
        <h2 key={i} id={headingId(t)} className="mt-14 mb-5 scroll-mt-[calc(var(--hdr)+24px)] font-serif text-[clamp(30px,3vw,40px)] leading-[1.08] first:mt-0">
          {t}
        </h2>
      );
      i++;
    } else if (line.startsWith('> ')) {
      blocks.push(
        <blockquote key={i} className="my-10 border-l-2 border-sand py-1 pl-6 font-serif text-[clamp(24px,2.4vw,32px)] leading-[1.2] text-forest italic">
          {inline(line.slice(2), i)}
        </blockquote>
      );
      i++;
    } else if (/^(- |\d+\. )/.test(line)) {
      const ordered = /^\d+\. /.test(line);
      const items: string[] = [];
      while (i < lines.length && (ordered ? /^\d+\. /.test(lines[i].trim()) : lines[i].trim().startsWith('- '))) {
        items.push(lines[i].trim().replace(/^(- |\d+\. )/, ''));
        i++;
      }
      const List = ordered ? 'ol' : 'ul';
      blocks.push(
        <List key={i} className="my-6 grid gap-3">
          {items.map((it, k) => (
            <li key={k} className="relative grid grid-cols-[32px_1fr] items-baseline">
              {ordered ? <span className="font-mono text-xs text-mute">{String(k + 1).padStart(2, '0')}</span> : <span className="mt-[0.7em] h-px w-3 self-start bg-forest" />}
              <span>{inline(it, i * 100 + k)}</span>
            </li>
          ))}
        </List>
      );
    } else {
      const para: string[] = [];
      while (i < lines.length && lines[i].trim() && !/^(## |> |- |\d+\. )/.test(lines[i].trim())) {
        para.push(lines[i].trim());
        i++;
      }
      blocks.push(
        <p key={i} className="my-5">
          {inline(para.join(' '), i)}
        </p>
      );
    }
  }
  return <div className="text-[17.5px] leading-[1.75] text-ink/85 [&_strong]:font-semibold [&_strong]:text-ink">{blocks}</div>;
}
