import { ArrowUpRight, Lock } from 'lucide-react';

export const PAGES = '/images/docs';

/** Four pages spread out like paper on a table. With `href` the whole table is one large link. The third page lies on top. */
export function Fan({ pics, href, label, alt = '' }: { pics: string[]; href?: string; label?: string; alt?: string }) {
  const sheets = (
    <div>
      {pics.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} src={src} alt={!href && i === 2 ? alt : ''} loading="lazy" />
      ))}
    </div>
  );
  if (!href) return <div className="gk-papers">{sheets}</div>;
  return (
    <a className="gk-papers" data-link="" href={href} target="_blank" rel="noreferrer">
      {sheets}
      <span>
        {label}
        <ArrowUpRight size={30} aria-hidden="true" />
      </span>
    </a>
  );
}

export interface Sheet {
  t: string;
  d: string;
  img: string;
  /** without a link the card says `soon` instead */
  href?: string;
  soon?: string;
}

/** Smaller cards under a fan, each with its first page. A card without a link is a placeholder. */
export function Sheets({ items }: { items: Sheet[] }) {
  return (
    <ul className="gk-sheets" data-n={items.length}>
      {items.map((x) => {
        const body = (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={x.img} alt="" loading="lazy" />
            <strong>
              {x.t}
              {x.href && <ArrowUpRight size={22} aria-hidden="true" />}
            </strong>
            <span>{x.d}</span>
            {!x.href && (
              <em>
                <Lock size={15} aria-hidden="true" />
                {x.soon}
              </em>
            )}
          </>
        );
        return (
          <li key={x.t}>
            {x.href ? (
              <a href={x.href} target="_blank" rel="noreferrer">
                {body}
              </a>
            ) : (
              <div>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
