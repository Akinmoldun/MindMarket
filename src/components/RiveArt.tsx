import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { loadRive } from '../lib/rive';

export interface RiveArtProps {
  src: string;
  wrap?: string;
  className?: string;
  inner?: string;
  canvas?: string;
  reveal?: boolean;
  delay?: number;
  revealDelay?: number;
  tx?: string;
  revealTranslateX?: string;
  pointerEventsNone?: boolean;
  autoplay?: boolean;
}

export function RiveArt({
  src,
  wrap = '',
  className = '',
  inner = 'h-full w-full',
  canvas = 'h-full w-full',
  reveal = false,
  delay,
  revealDelay,
  tx,
  revealTranslateX,
  pointerEventsNone = false,
  autoplay = true,
}: RiveArtProps) {
  const effectiveDelay = revealDelay ?? delay ?? 0;
  const effectiveTx = revealTranslateX ?? tx;
  const wrapClass = [wrap, className, pointerEventsNone ? 'pointer-events-none' : '']
    .filter(Boolean)
    .join(' ');

  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(!reveal);

  useEffect(() => {
    const wrapEl = wrapRef.current;
    const canvasEl = canvasRef.current;
    if (!wrapEl || !canvasEl) return;

    let disposed = false;
    let instance: {
      play?: () => void;
      pause?: () => void;
      cleanup?: () => void;
      resizeDrawingSurfaceToCanvas?: () => void;
    } | null = null;
    let isVisible = false;
    let revealTimer: ReturnType<typeof setTimeout> | null = null;

    const triggerReveal = () => {
      if (!reveal || revealed) return;
      if (revealTimer) clearTimeout(revealTimer);
      revealTimer = setTimeout(() => {
        if (!disposed) setRevealed(true);
      }, Math.max(0, effectiveDelay * 1000));
    };

    const ensureRive = async () => {
      if (instance || disposed) return;
      try {
        const mod = await loadRive();
        if (disposed || !canvasRef.current) return;
        instance = new mod.Rive({
          src,
          canvas: canvasRef.current,
          autoplay: autoplay && isVisible,
          onLoad: () => {
            if (disposed) return;
            instance?.resizeDrawingSurfaceToCanvas?.();
            if (isVisible && autoplay) instance?.play?.();
            triggerReveal();
          },
          onLoadError: () => {
            if (!disposed) setRevealed(true);
          },
        });
      } catch {
        if (!disposed) setRevealed(true);
      }
    };

    const ro = new ResizeObserver(() => {
      instance?.resizeDrawingSurfaceToCanvas?.();
    });
    ro.observe(wrapEl);

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            void ensureRive();
            if (autoplay) instance?.play?.();
            triggerReveal();
          } else {
            instance?.pause?.();
          }
        }
      },
      { rootMargin: '250px 0px' }
    );
    io.observe(wrapEl);

    return () => {
      disposed = true;
      if (revealTimer) clearTimeout(revealTimer);
      io.disconnect();
      ro.disconnect();
      instance?.cleanup?.();
      instance = null;
    };
  }, [src, autoplay, reveal, effectiveDelay, revealed]);

  const wrapStyle: CSSProperties = {
    ...(effectiveTx
      ? {
          transform: revealed ? 'none' : `translateX(${effectiveTx})`,
          opacity: revealed ? 1 : 0,
          transition: 'transform 0.65s cubic-bezier(0.22,1,0.36,1), opacity 0.55s ease',
        }
      : reveal
        ? {
            opacity: revealed ? 1 : 0,
            transition: 'opacity 0.55s ease',
          }
        : {}),
    ...(pointerEventsNone ? { pointerEvents: 'none' } : {}),
  };

  return (
    <div ref={wrapRef} className={`c-rive ${wrapClass}`.trim()} data-src={src} style={wrapStyle}>
      <div className={inner}>
        <canvas ref={canvasRef} className={canvas} />
      </div>
    </div>
  );
}
