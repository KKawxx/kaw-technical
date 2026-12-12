import Link from "next/link";

interface ContentCardProps {
  href: string;
  eyebrow: string;
  title: string;
  description: string;
  date?: string;
  tags?: string[];
}

export function ContentCard({
  href,
  eyebrow,
  title,
  description,
  date,
  tags = [],
}: ContentCardProps) {
  return (
    <article className="content-card">
      <div className="card-meta">
        <span>{eyebrow}</span>
        {date ? <time>{date}</time> : null}
      </div>

      <h2>
        <Link href={href}>{title}</Link>
      </h2>

      <p>{description}</p>

      {tags.length > 0 ? (
        <div className="tag-list">
          {tags.slice(0, 5).map((tag) => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </div>
      ) : null}

      <Link className="card-link" href={href}>
        Read more <span aria-hidden="true">↗</span>
      </Link>
    </article>
  );
}
