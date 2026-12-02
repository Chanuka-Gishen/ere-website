import Link from "next/link";
import { ChevronRight, House } from "lucide-react";

import JsonLd from "@/components/seo/JsonLd";
import { createBreadcrumbSchema } from "@/lib/schema";

export default function Breadcrumbs({ items = [], light = false }) {
  const breadcrumbs = [{ name: "Home", path: "/" }, ...items];

  return (
    <>
      <JsonLd data={createBreadcrumbSchema(breadcrumbs)} />

      <nav
        aria-label="Breadcrumb"
        className={`text-sm ${light ? "text-slate-300" : "text-slate-600"}`}
      >
        <ol className="flex flex-wrap items-center gap-2">
          {breadcrumbs.map((item, index) => {
            const isLast = index === breadcrumbs.length - 1;

            return (
              <li key={item.path} className="flex items-center gap-2">
                {index > 0 && <ChevronRight size={14} aria-hidden="true" />}

                {isLast ? (
                  <span
                    aria-current="page"
                    className={`font-medium ${
                      light ? "text-white" : "text-primary"
                    }`}
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className={`flex items-center gap-2
                    transition-colors ${
                      light ? "hover:text-white" : "hover:text-primary"
                    }`}
                  >
                    {index === 0 && <House size={15} aria-hidden="true" />}

                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
