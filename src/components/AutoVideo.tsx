import { useEffect, useRef, type CSSProperties } from "react";
import type { VideoNode } from "../content/types";

/**
 * Small looping product video (used in the strategy and pricing pages).
 * It is muted and plays only while it is on screen, like on the live site.
 */
export function AutoVideo({ c, poster, w, h, loop = true, sources, style }: Omit<VideoNode, "t">) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) void video.play().catch(() => undefined);
          else video.pause();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  let cssStyle: CSSProperties | undefined;
  if (style) {
    cssStyle = {};
    for (const part of style.split(";")) {
      const i = part.indexOf(":");
      if (i < 0) continue;
      const key = part.slice(0, i).trim();
      const value = part.slice(i + 1).trim();
      if (key.startsWith("--")) (cssStyle as Record<string, string>)[key] = value;
      else (cssStyle as Record<string, string>)[key.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase())] = value;
    }
  }

  return (
    <video
      ref={ref}
      className={c}
      poster={poster}
      width={w}
      height={h}
      muted
      loop={loop}
      playsInline
      autoPlay
      preload="metadata"
      disablePictureInPicture
      aria-hidden="true"
      style={cssStyle}
    >
      {sources.map((source) => (
        <source key={source.src} src={source.src} type={source.type} />
      ))}
    </video>
  );
}
