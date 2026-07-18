import { Link } from "wouter";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function PageBreadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="bg-slate-50 border-b border-slate-100">
      <div className="container mx-auto px-4 max-w-6xl py-2.5">
        <ol className="flex items-center flex-wrap gap-1" itemScope itemType="https://schema.org/BreadcrumbList">
          {items.map((item, i) => (
            <li
              key={i}
              className="flex items-center gap-1"
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/ListItem"
            >
              {i > 0 && <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />}
              {i === 0 && <Home className="w-3 h-3 text-slate-400 shrink-0" />}
              {item.href ? (
                <Link
                  href={item.href}
                  className="text-xs text-slate-500 hover:text-[#E1306C] transition-colors"
                  itemProp="item"
                >
                  <span itemProp="name">{item.label}</span>
                </Link>
              ) : (
                <span className="text-xs text-slate-700 font-medium" itemProp="name">
                  {item.label}
                </span>
              )}
              <meta itemProp="position" content={String(i + 1)} />
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
