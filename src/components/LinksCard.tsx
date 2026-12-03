import { Phone, ExternalLink, HelpCircle } from 'lucide-react';
import { HELPLINE_LINKS } from '../data';

export function LinksCard() {
  return (
    <div className="bg-[var(--surface)] rounded-[10px] border border-[var(--line)] p-4 shadow-xs">
      <div className="flex items-center gap-1.5 pb-2.5 border-b border-[var(--line)]">
        <HelpCircle className="w-4 h-4 text-[var(--brand)]" aria-hidden="true" />
        <h3 className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider">
          Help and official links
        </h3>
      </div>

      <ul className="mt-3 space-y-2.5 list-none p-0 m-0">
        {HELPLINE_LINKS.map((link, idx) => (
          <li key={idx}>
            <a
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group block p-2 rounded-lg hover:bg-[var(--soft)] transition-colors focus-visible:outline-3"
            >
              <div className="flex items-center justify-between text-xs font-bold text-[var(--ink)] group-hover:text-[var(--brand)]">
                <span className="flex items-center gap-1.5">
                  {link.iconName === 'phone' ? (
                    <Phone className="w-3.5 h-3.5 text-[var(--ok)] shrink-0" aria-hidden="true" />
                  ) : (
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--brand)] shrink-0" aria-hidden="true" />
                  )}
                  <span>{link.name}</span>
                </span>
              </div>
              <p className="text-[11px] text-[var(--muted)] mt-0.5 leading-snug">
                {link.detail}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
