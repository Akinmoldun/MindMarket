import { useEffect } from "react";

/**
 * The live site fades images in: `.c-image_img` starts at opacity 0 and the
 * image script sets opacity 1 when the file has loaded. This hook does the
 * same for every image on the page, including images added by later routes.
 */
export function useImageReveal(): void {
  useEffect(() => {
    const reveal = (img: HTMLImageElement) => {
      if (img.complete && img.naturalWidth > 0) img.style.opacity = "1";
    };
    const onLoad = (event: Event) => {
      const target = event.target;
      if (target instanceof HTMLImageElement && target.classList.contains("c-image_img")) reveal(target);
    };
    document.addEventListener("load", onLoad, true);
    const observer = new MutationObserver(() => {
      document.querySelectorAll<HTMLImageElement>("img.c-image_img").forEach(reveal);
    });
    observer.observe(document.body, { childList: true, subtree: true });
    document.querySelectorAll<HTMLImageElement>("img.c-image_img").forEach(reveal);
    return () => {
      document.removeEventListener("load", onLoad, true);
      observer.disconnect();
    };
  }, []);
}
