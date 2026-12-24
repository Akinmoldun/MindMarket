import { useCallback, useEffect, useState } from "react";

interface TeamMemberImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

interface TeamMember {
  firstName: string;
  lastName: string;
  role: string;
  biography: string;
  linkedinUrl: string;
  image: TeamMemberImage;
}

/** Decodes the Astro "island props" format: [type, value] pairs. */
function decodeAstro(value: unknown): unknown {
  if (Array.isArray(value) && value.length === 2 && (value[0] === 0 || value[0] === 1)) {
    const inner = value[1];
    if (value[0] === 1) return (inner as unknown[]).map(decodeAstro);
    if (inner && typeof inner === "object") {
      const out: Record<string, unknown> = {};
      for (const [key, val] of Object.entries(inner as Record<string, unknown>)) {
        out[key] = decodeAstro(val);
      }
      return out;
    }
    return inner;
  }
  return value;
}

function parseMember(raw: string): TeamMember | null {
  try {
    const parsed = JSON.parse(raw) as { member?: unknown };
    const member = decodeAstro(parsed.member) as {
      firstName: string;
      lastName: string;
      role: string;
      biography: string;
      linkedinUrl: string;
      image?: { responsiveImage?: { src: string; width: number; height: number; alt?: string } };
    };
    if (!member || !member.firstName) return null;
    const img = member.image?.responsiveImage;
    return {
      firstName: member.firstName,
      lastName: member.lastName,
      role: member.role,
      biography: member.biography,
      linkedinUrl: member.linkedinUrl,
      image: {
        src: img?.src ? `/assets/media/${img.src.split("?")[0].split("/").pop()}` : "",
        width: img?.width ?? 900,
        height: img?.height ?? 1080,
        alt: img?.alt ?? `${member.firstName} ${member.lastName}`,
      },
    };
  } catch {
    return null;
  }
}

function LinkedInIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="15"
      viewBox="0 0 16 15"
      fill="none"
      className="-mt-0.5 -mr-0.5"
    >
      <path
        d="M7.71991 6.58803H5.16005V14H7.72032C7.72032 13.9484 7.72033 13.9018 7.72033 13.8551C7.72033 13.0919 7.71981 12.3287 7.72049 11.5655C7.72104 10.9502 7.72435 10.3348 7.72396 9.71951C7.72369 9.28699 7.91142 8.93813 8.24427 8.66019C8.98256 8.04369 10.0801 8.35624 10.3224 9.26105C10.3939 9.5284 10.4208 9.81306 10.423 10.0901C10.4334 11.3447 10.4276 12.5994 10.4276 13.8541C10.4276 13.9007 10.4276 13.9472 10.4276 13.9982H12.9924C12.9951 13.957 12.9993 13.9221 12.9993 13.8872C12.9995 12.5047 13.0012 11.1221 12.9983 9.7396C12.9973 9.24632 12.9381 8.75986 12.7802 8.28718C12.2888 6.81571 10.9942 6.30334 9.75137 6.42914C9.14431 6.49059 8.64711 6.78468 8.19779 7.16343C8.03324 7.30214 7.86652 7.43849 7.71991 7.56006L7.71991 6.58803ZM3.71898 13.9985V6.58561H1.16228V13.9985H3.71898ZM3.89193 4.29386C3.89287 3.70184 3.51405 3.21885 2.92151 3.06206C2.62273 2.983 2.31977 2.97845 2.02068 3.05432C1.51448 3.18272 1.16029 3.47687 1.04231 3.97601C0.923873 4.47711 1.04999 4.92386 1.4725 5.26063C1.84296 5.55591 2.28238 5.60828 2.74507 5.5435C3.41896 5.44916 3.89092 4.93487 3.89193 4.29386Z"
        fill="#2C2E2A"
      />
      <path
        d="M7.71991 6.58803H5.16005V14H7.72032C7.72032 13.9484 7.72033 13.9018 7.72033 13.8551C7.72033 13.0919 7.71981 12.3287 7.72049 11.5655C7.72104 10.9502 7.72435 10.3348 7.72396 9.71951C7.72369 9.28699 7.91142 8.93813 8.24427 8.66019C8.98256 8.04369 10.0801 8.35624 10.3224 9.26105C10.3939 9.5284 10.4208 9.81306 10.423 10.0901C10.4334 11.3447 10.4276 12.5994 10.4276 13.8541C10.4276 13.9007 10.4276 13.9472 10.4276 13.9982H12.9924C12.9951 13.957 12.9993 13.9221 12.9993 13.8872C12.9995 12.5047 13.0012 11.1221 12.9983 9.7396C12.9973 9.24632 12.9381 8.75986 12.7802 8.28718C12.2888 6.81571 10.9942 6.30334 9.75137 6.42914C9.14431 6.49059 8.64711 6.78468 8.19779 7.16343C8.03324 7.30214 7.86652 7.43849 7.71991 7.56006L7.71991 6.58803ZM3.71898 13.9985V6.58561H1.16228V13.9985H3.71898ZM3.89193 4.29386C3.89287 3.70184 3.51405 3.21885 2.92151 3.06206C2.62273 2.983 2.31977 2.97845 2.02068 3.05432C1.51448 3.18272 1.16029 3.47687 1.04231 3.97601C0.923873 4.47711 1.04999 4.92386 1.4725 5.26063C1.84296 5.55591 2.28238 5.60828 2.74507 5.5435C3.41896 5.44916 3.89092 4.93487 3.89193 4.29386Z"
        fill="black"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 19" className="h-4.5 w-4.5">
      <path
        fill="#2C2E2A"
        d="M15.6.4c.5-.5 1.4-.5 2 0 .5.6.5 1.5 0 2L11 9.3l6.6 6.7c.5.5.5 1.4 0 2-.6.6-1.5.6-2 0L9 11.2 2.4 18c-.5.6-1.4.6-2 0-.5-.6-.5-1.5 0-2L7 9.2.4 2.5C0 1.9 0 1 .4.5 1-.2 2-.2 2.4.4L9 7 15.6.4Z"
      />
    </svg>
  );
}

/**
 * Team member card modal on /about-us.
 * The "Read more" button in the team card sends "open-team-member-modal-<name>";
 * the modal slides up from the bottom with the photo, role, LinkedIn link
 * and biography, like the live site.
 */
export function TeamMemberModal({ data }: { data: string }) {
  const [open, setOpen] = useState(false);
  const member = parseMember(data);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!member) return;
    const eventName = `open-team-member-modal-${member.firstName}`;
    const onOpen = () => setOpen(true);
    window.addEventListener(eventName, onOpen);
    return () => window.removeEventListener(eventName, onOpen);
  }, [member]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, close]);

  if (!member || !open) {
    return (
      <>
        <h2 className="sr-only">{member ? `${member.firstName} ${member.lastName}` : ""}</h2>
        <p className="sr-only">{member ? `${member.firstName} ${member.lastName}` : ""}</p>
      </>
    );
  }

  return (
    <>
      <h2 className="sr-only">{`${member.firstName} ${member.lastName}`}</h2>
      <p className="sr-only">{`${member.firstName} ${member.lastName}`}</p>
      <div
        className="fixed inset-0 z-modal bg-black/40"
        data-state="open"
        onClick={close}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${member.firstName} ${member.lastName}`}
        data-state="open"
        className="fixed right-0 bottom-0 left-0 z-modal flex h-[85%] flex-col overflow-hidden rounded-t-lg bg-beige-400 duration-1000 outline-none 2xl:right-[grid-space(2/16,2)] 2xl:left-[grid-space(2/16,2)]"
      >
        <div className="mt-5 mb-5 w-15! bg-charcoal! md:hidden!">
          <span />
        </div>
        <button
          type="button"
          className="c-button button-yellow button-secondary button-rounded absolute top-5 right-5 z-above [--button-height:80px] [--button-icon-background-hover:var(--color-white)] [--button-icon-width:40px] [--button-width:80px] max-md:hidden"
          onClick={close}
        >
          <span className="c-button_icon -hover">
            <span className="c-icon">
              <CloseIcon />
            </span>
          </span>
          <span className="c-button_label"> Close </span>
          <span className="c-button_icon -default">
            <span className="c-icon">
              <CloseIcon />
            </span>
          </span>
        </button>

        <div className="relative grid flex-1 gap-gutter overflow-y-auto p-4 py-fluid-2xl md:grid-cols-2">
          <div className="md:px-fluid-2xl">
            <img
              src={member.image.src}
              alt={member.image.alt}
              width={member.image.width}
              height={member.image.height}
              loading="lazy"
              className="mx-auto w-full overflow-hidden rounded-md max-md:max-w-[300px] md:sticky md:top-0"
            />
          </div>
          <div className="md:px-fluid-2xl">
            <div className="flex flex-col gap-8">
              <h3 className="heading-lg md:max-w-[60%]">{`${member.firstName} ${member.lastName}`}</h3>
              <div className="flex items-center justify-between gap-gutter">
                <p className="body-lg">{member.role}</p>
                <a
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.firstName} ${member.lastName} on LinkedIn`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white transition-all duration-300 hover:bg-white/50"
                >
                  <LinkedInIcon />
                </a>
              </div>
            </div>
            <div className="c-wysiwyg mt-10" dangerouslySetInnerHTML={{ __html: member.biography }} />
          </div>
        </div>
      </div>
    </>
  );
}
