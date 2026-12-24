import type { Rive as RiveInstance } from "@rive-app/canvas";
import { useEffect, useRef } from "react";
import { loadRive } from "../lib/rive";

interface QuoteButtonProps {
  href: string;
  label: string;
  className?: string;
}

/**
 * The floating "Get a quote" pill.
 * Its round icon is a small Rive animation of a smiling blue face
 * that follows the cursor, exactly like the live site.
 */
export function QuoteButton({ href, label, className }: QuoteButtonProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const anchorRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const anchor = anchorRef.current;
    if (!canvas || !anchor) return;

    let disposed = false;
    let rive: RiveInstance | null = null;
    let frame = 0;
    const HOME_X = -34;
    const HOME_Y = -15;

    const onDocumentMouseLeave = () => {
      const instance = rive?.viewModelInstance;
      const posx = instance?.number("posx");
      const posy = instance?.number("posy");
      if (!posx || !posy) return;
      const ease = () => {
        posx.value += (HOME_X - posx.value) * 0.1;
        posy.value += (HOME_Y - posy.value) * 0.1;
        if (Math.abs(posx.value - HOME_X) < 0.5 && Math.abs(posy.value - HOME_Y) < 0.5) {
          posx.value = HOME_X;
          posy.value = HOME_Y;
          frame = 0;
          return;
        }
        frame = requestAnimationFrame(ease);
      };
      frame = requestAnimationFrame(ease);
    };

    const onMouseMove = (event: MouseEvent) => {
      const instance = rive?.viewModelInstance;
      const posx = instance?.number("posx");
      const posy = instance?.number("posy");
      if (!posx || !posy || !rive) return;
      const rect = canvas.getBoundingClientRect();
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      posx.value = -90 + ((event.clientX - rect.left) / rect.width) * 110;
      posy.value = -90 + ((event.clientY - rect.top) / rect.height) * 110;
    };

    canvas.addEventListener("mousemove", onMouseMove);

    loadRive()
      .then(({ Rive }) => {
        if (disposed) return;
        try {
          rive = new Rive({
            src: "/assets/rive/mindmarket_cursor_crop.riv",
            canvas,
            stateMachines: "State Machine 1",
            autoplay: true,
            autoBind: true,
            onLoad: () => {
              rive?.resizeDrawingSurfaceToCanvas();
              const instance = rive?.viewModelInstance;
              const posx = instance?.number("posx");
              const posy = instance?.number("posy");
              if (posx) posx.value = HOME_X;
              if (posy) posy.value = HOME_Y;

              const smiling = rive
                ?.stateMachineInputs("State Machine 1")
                ?.find((input) => input.name === "isSmiling");

              anchor.addEventListener("mouseenter", () => {
                if (smiling) smiling.value = true;
              });
              anchor.addEventListener("mouseleave", () => {
                if (smiling) smiling.value = false;
              });
              document.addEventListener("mouseleave", onDocumentMouseLeave);
            },
          });
        } catch (error) {
          console.warn("Quote button animation could not start:", error);
        }
      })
      .catch((error) => console.warn("Rive runtime could not load:", error));

    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      canvas.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onDocumentMouseLeave);
      rive?.cleanup();
    };
  }, []);

  return (
    <a ref={anchorRef} className={"c-button-quote " + (className ?? "")} href={href}>
      <span className="c-button-quote_label">{label}</span>
      <span className="c-button-quote_icon">
        <canvas ref={canvasRef} className="c-button-quote_icon_canvas" />
      </span>
    </a>
  );
}
