import type { Rive as RiveInstance } from "@rive-app/canvas";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { loadRive } from "../lib/rive";

interface RiveArtProps {
  /** Local .riv file, for example "/assets/rive/climber.riv". */
  src: string;
  /** Positioning and size classes on the wrapper. */
  className?: string;
  /** Classes of the inner wrapper (defaults to the live site markup). */
  innerClassName?: string;
  /** Classes of the canvas (defaults to the live site markup). */
  canvasClassName?: string;
  /** Play the elastic entrance animation when the art enters the viewport. */
  reveal?: boolean;
  /** Delay of the entrance animation, in seconds. */
  revealDelay?: number;
  /** Horizontal start offset of the entrance animation. */
  revealTranslateX?: string;
  /** Turn off pointer events for decorative pieces. */
  pointerEventsNone?: boolean;
}

const ELASTIC: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SWING: [number, number, number, number] = [0.65, 0, 0.35, 1];

/**
 * One Rive illustration on a canvas.
 * The runtime and the artwork load only when a Rive element mounts, and the
 * artwork plays only while it is on screen to keep the page light.
 */
export function RiveArt({
  src,
  className,
  innerClassName = "h-full w-full",
  canvasClassName = "h-full w-full",
  reveal = true,
  revealDelay = 0.15,
  revealTranslateX = "0%",
  pointerEventsNone = false,
}: RiveArtProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let rive: RiveInstance | null = null;
    let observer: IntersectionObserver | null = null;
    let onResize: (() => void) | null = null;

    loadRive()
      .then(({ Rive }) => {
        if (disposed) return;
        try {
          rive = new Rive({
            src,
            canvas,
            autoplay: true,
            onLoad: () => {
              rive?.resizeDrawingSurfaceToCanvas();
            },
          });

          observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) rive?.startRendering();
              else rive?.stopRendering();
            }
          });
          observer.observe(canvas);

          onResize = () => rive?.resizeDrawingSurfaceToCanvas();
          window.addEventListener("resize", onResize);
        } catch (error) {
          console.warn("Rive illustration could not start:", src, error);
        }
      })
      .catch((error) => console.warn("Rive runtime could not load:", error));

    return () => {
      disposed = true;
      if (onResize) window.removeEventListener("resize", onResize);
      observer?.disconnect();
      rive?.cleanup();
    };
  }, [src]);

  const pointerClass = pointerEventsNone ? "pointer-events-none " : "";

  if (!reveal) {
    return (
      <div className={pointerClass + (className ?? "")}>
        <div className={innerClassName}>
          <canvas ref={canvasRef} className={canvasClassName} />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className={pointerClass + (className ?? "")}
      initial={{ opacity: 0, scale: 0.75, y: 100, x: revealTranslateX }}
      whileInView={{ opacity: 1, scale: 1, y: 0, x: "0%" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        delay: revealDelay,
        opacity: { duration: 0.15, delay: revealDelay },
        scale: { duration: 1.75, ease: ELASTIC, delay: revealDelay },
        y: { duration: 1.75, ease: ELASTIC, delay: revealDelay },
        x: { duration: 1.75, ease: SWING, delay: revealDelay },
      }}
    >
      <div className={innerClassName}>
        <canvas ref={canvasRef} className={canvasClassName} />
      </div>
    </motion.div>
  );
}
