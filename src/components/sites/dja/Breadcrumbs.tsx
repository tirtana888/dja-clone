import Link from "next/link";
import { BASE } from "./data";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="cmp_breadcrumbs" role="navigation" aria-label="You are here:">
      <ol className="breadcrumb">
        <li>
          <Link href={`${BASE}/index`}>Home</Link>
        </li>
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return isLast || !item.href ? (
            <li key={i} className="active">
              {item.label}
            </li>
          ) : (
            <li key={i}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
