import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface MemberData {
  firstName?: string;
  lastName?: string;
  role?: string;
  biography?: string;
  photo?: { url?: string; alt?: string };
  favoriteQuote?: string;
  [key: string]: unknown;
}

function unwrapAstro(val: unknown): unknown {
  if (Array.isArray(val)) {
    if (val.length === 2 && (val[0] === 0 || val[0] === 1)) {
      if (val[0] === 0) return unwrapAstro(val[1]);
      if (val[0] === 1 && Array.isArray(val[1])) return val[1].map(unwrapAstro);
    }
    return val.map(unwrapAstro);
  }
  if (val && typeof val === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val)) {
      out[k] = unwrapAstro(v);
    }
    return out;
  }
  return val;
}

export function TeamMemberModal({ data }: { data?: string }) {
  const [open, setOpen] = useState(false);

  let member: MemberData | null = null;
  if (data) {
    try {
      const parsed = unwrapAstro(JSON.parse(data)) as { member?: MemberData };
      member = parsed?.member ?? null;
    } catch {
      member = null;
    }
  }

  const firstName = member?.firstName?.trim() || '';
  const eventName = firstName ? `open-team-member-modal-${firstName}` : '';

  useEffect(() => {
    if (!eventName) return;
    const onOpen = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener(eventName, onOpen);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener(eventName, onOpen);
      window.removeEventListener('keydown', onKey);
    };
  }, [eventName]);

  if (!open || !member) return null;

  const fullName = [member.firstName, member.lastName].filter(Boolean).join(' ');

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(44, 46, 42, 0.55)', backdropFilter: 'blur(4px)' }}
      role="dialog"
      aria-modal="true"
      aria-label={fullName}
      onClick={() => setOpen(false)}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-beige-400 p-6 sm:p-10 text-charcoal shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent=""
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close modal"
          className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-charcoal/10 text-charcoal transition hover:bg-charcoal hover:text-beige-400"
        >
          <X size={20} />
        </button>

        <div className="pr-10">
          {member.role && (
            <p className="body-xs mb-2 font-medium uppercase tracking-wider opacity-70">{member.role}</p>
          )}
          <h3 className="heading-md mb-6">{fullName}</h3>
        </div>

        {member.biography && (
          <div
            className="c-wysiwyg body-md space-y-4 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: member.biography }}
          />
        )}
      </div>
    </div>
  );
}
