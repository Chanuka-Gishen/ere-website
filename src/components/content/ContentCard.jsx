import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight, BookOpen } from "lucide-react";

export default function ContentCard({ entry, href, action = "Read Article" }) {
  return (
    <article
      className="group flex h-full min-w-0
      flex-col overflow-hidden rounded-2xl
      border border-slate-200 bg-white
      transition-all duration-300
      hover:border-primary/25 hover:shadow-xl
      motion-safe:hover:-translate-y-1"
    >
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[16/10]
        overflow-hidden bg-surface"
      >
        {entry.image ? (
          <Image
            src={entry.image}
            alt=""
            fill
            sizes="(max-width: 639px) 100vw,
            (max-width: 1023px) 50vw, 33vw"
            className="object-cover
            transition-transform duration-700
            motion-safe:group-hover:scale-105"
          />
        ) : (
          <div
            className="absolute inset-0 flex
            items-center justify-center text-primary"
          >
            <BookOpen size={48} aria-hidden="true" />
          </div>
        )}

        <span
          className="absolute top-4 left-4
          rounded-full bg-white px-3 py-2
          text-xs font-semibold text-primary shadow-sm"
        >
          {entry.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div
          className="flex flex-wrap items-center gap-2
          text-xs text-muted"
        >
          <span>EREngineers</span>

          {entry.publishedAt && (
            <>
              <span aria-hidden="true">•</span>

              <time dateTime={entry.publishedAt}>{entry.publishedAt}</time>
            </>
          )}
        </div>

        <h3
          className="mt-4 text-xl font-bold
          leading-snug tracking-tight text-secondary"
        >
          <Link href={href} className="transition-colors hover:text-primary">
            {entry.title}
          </Link>
        </h3>

        <p
          className="mt-4 flex-1 text-sm
          leading-7 text-slate-600"
        >
          {entry.description}
        </p>

        <Link
          href={href}
          aria-label={`${action}: ${entry.title}`}
          className="mt-6 flex items-center
          justify-between gap-3 border-t
          border-slate-100 pt-5 text-sm
          font-semibold text-primary"
        >
          {action}

          <ArrowUpRight size={19} className="shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
