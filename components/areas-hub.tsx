import Link from "next/link";
import * as Icons from "lucide-react";
import { areasForRole } from "@/lib/areas";

function AreaIcon({ name, className }: { name: string; className?: string }) {
  const C = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[name] ?? Icons.LayoutGrid;
  return <C className={className} />;
}

/** Central de áreas: todas as telas do sistema agrupadas por área, filtradas pelo perfil do usuário. */
export function AreasHub({ role }: { role?: string | null }) {
  const areas = areasForRole(role);
  return (
    <div className="space-y-8">
      {areas.map((a) => (
        <section key={a.id} aria-labelledby={`area-${a.id}`}>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <AreaIcon name={a.icon} className="h-5 w-5" />
            </span>
            <div>
              <h2 id={`area-${a.id}`} className="font-display text-lg font-semibold text-fg">{a.title}</h2>
              <p className="text-sm text-fg-muted">{a.subtitle}</p>
            </div>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {a.items.map((i) => (
              <li key={i.href + i.label}>
                <Link
                  href={i.href}
                  className="flex h-full min-h-[44px] flex-col rounded-xl border border-border bg-surface p-4 transition-colors hover:border-brand/50 hover:bg-surface-2"
                >
                  <span className="font-medium text-fg">{i.label}</span>
                  <span className="mt-1 text-sm leading-snug text-fg-muted">{i.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
export default AreasHub;
