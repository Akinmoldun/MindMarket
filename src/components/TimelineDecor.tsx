import type { CSSProperties } from "react";

/**
 * Floating SVG props and decorative pieces along the timeline.
 * Class names are the same as on the live site; they position every piece
 * with percentage offsets so the collage keeps its shape at any width.
 */

export interface TimelineDecorItem {
  file: string;
  className: string;
  width: number;
  height: number;
  /** Small parallax factor, like data-scroll-speed on the live site. */
  parallax?: number;
  /** Scroll progress driven transform (planes). */
  progress?: boolean;
  style?: CSSProperties;
}

export const timelineDecor: TimelineDecorItem[] = [
  {
    file: "clock.svg",
    className:
      "absolute z-above max-md:top-[1.5%] max-md:left-[15%] max-md:hidden max-md:w-[16%] max-md:transform-none! md:top-[5%] md:left-[13%] md:w-[10%]",
    width: 203,
    height: 210,
    parallax: 0.05,
  },
  {
    file: "clock-shape.svg",
    className: "absolute top-[2%] left-[8%] z-10 w-[30%] max-md:hidden",
    width: 533,
    height: 537,
  },
  {
    file: "clock-shape-mobile.svg",
    className: "absolute top-[1%] left-[8%] z-10 hidden w-[40%]",
    width: 222,
    height: 190,
  },
  {
    file: "folder.svg",
    className:
      "absolute z-above max-md:top-[20%] max-md:left-[16%] max-md:w-[20%] max-md:transform-none! md:top-[22%] md:left-[40%] md:w-[12%]",
    width: 256,
    height: 215,
    parallax: 0.02,
  },
  {
    file: "folder-shape.svg",
    className:
      "absolute z-above max-md:top-[17%] max-md:left-[-18%] max-md:w-[42%] md:top-[15%] md:left-[19%] md:w-[25%]",
    width: 209,
    height: 445,
  },
  {
    file: "plane-1.svg",
    className:
      "transform-element absolute z-10 max-md:top-[4.5%] max-md:left-[50%] max-md:w-[12%] max-md:transform-none! md:top-[11%] md:left-[31%] md:w-[6%]",
    width: 137,
    height: 173,
    progress: true,
    style: {
      "--tx-start": "-10px",
      "--tx-end": "10px",
      "--ty-start": "-10px",
      "--ty-end": "60px",
      "--rot-start": "-10deg",
      "--rot-end": "10deg",
    } as CSSProperties,
  },
  {
    file: "plane-2.svg",
    className:
      "transform-element absolute z-above max-md:top-[8.5%] max-md:right-[1%] max-md:w-[16%] max-md:transform-none! md:top-[19%] md:left-[46%] md:w-[8%]",
    width: 178,
    height: 122,
    progress: true,
    style: {
      "--tx-start": "-30px",
      "--tx-end": "40px",
      "--ty-start": "-40px",
      "--ty-end": "40px",
      "--rot-start": "10deg",
      "--rot-end": "-10deg",
    } as CSSProperties,
  },
  {
    file: "plane-trace.svg",
    className:
      "absolute z-10 max-md:top-[2.9%] max-md:left-[28%] max-md:w-[50%] md:top-[9%] md:left-[22%] md:w-[23%]",
    width: 430,
    height: 542,
  },
  {
    file: "sheet.svg",
    className:
      "absolute z-above max-md:top-[19%] max-md:left-[2%] max-md:w-[18%] max-md:transform-none! md:top-[20%] md:left-[32%] md:w-[10%]",
    width: 213,
    height: 167,
    parallax: 0.05,
  },
  {
    file: "composer-shape.svg",
    className:
      "absolute top-[26%] right-[9%] z-10 w-[38%] max-md:hidden max-md:transform-none!",
    width: 751,
    height: 515,
    parallax: 0.15,
  },
  {
    file: "composer-shape-2.svg",
    className:
      "absolute top-[26%] right-[9%] z-above w-[38%] max-md:hidden max-md:transform-none!",
    width: 751,
    height: 515,
  },
  {
    file: "music-note-1.svg",
    className:
      "pointer-events-none absolute max-md:top-[36.5%] max-md:left-[16%] max-md:w-[12%] max-md:transform-none! md:top-[34%] md:left-[9%] md:w-[5%] xl:w-[6.5%]",
    width: 113,
    height: 97,
    parallax: 0.05,
  },
  {
    file: "music-note-2.svg",
    className:
      "absolute z-above max-md:top-[40%] max-md:left-[46%] max-md:w-[14%] max-md:transform-none! md:top-[38%] md:left-[48%] md:w-[6%] xl:w-[7%]",
    width: 141,
    height: 172,
    parallax: 0.08,
  },
  {
    file: "music-note-3.svg",
    className:
      "absolute z-above max-md:top-[43%] max-md:left-[52%] max-md:w-[13.5%] max-md:transform-none! md:top-[42%] md:left-[52%] md:w-[6%] xl:w-[7.3%]",
    width: 157,
    height: 179,
    parallax: 0.15,
  },
  {
    file: "trumper-shape.svg",
    className:
      "absolute z-above max-md:top-[45%] max-md:right-[10%] max-md:w-[25%] md:top-[42%] md:left-[28%] md:w-[12%]",
    width: 301,
    height: 73,
  },
  {
    file: "gamer-shape.svg",
    className:
      "absolute z-above max-md:top-[57.5%] max-md:left-[-5%] max-md:w-[24%] md:top-[47%] md:left-[4%] md:w-[10%]",
    width: 194,
    height: 434,
  },
  {
    file: "joystick.svg",
    className:
      "pointer-events-none absolute z-10 max-md:top-[53%] max-md:right-[2%] max-md:w-[18%] max-md:transform-none! md:top-[55.5%] md:left-[40%] md:w-[7%]",
    width: 154,
    height: 192,
    parallax: 0.15,
  },
  {
    file: "joystick-shape.svg",
    className:
      "absolute z-above max-md:top-[56%] max-md:right-[-2%] max-md:w-[26%] md:top-[55%] md:left-[53%] md:w-[11%]",
    width: 237,
    height: 229,
  },
  {
    file: "soccer-circle.svg",
    className:
      "absolute z-above max-md:top-[78%] max-md:right-[28%] max-md:w-[9%] max-md:transform-none! md:top-[66%] md:right-[18%] md:w-[3%]",
    width: 83,
    height: 83,
    parallax: 0.15,
  },
  {
    file: "soccer-shape-1.svg",
    className:
      "absolute z-above max-md:top-[68%] max-md:right-[50%] max-md:w-[4%] md:top-[60%] md:right-[33%] md:w-[1.5%]",
    width: 31,
    height: 76,
  },
  {
    file: "soccer-shape-2.svg",
    className:
      "absolute z-above max-md:hidden max-md:transform-none! md:top-[64%] md:right-[44%] md:w-[8%]",
    width: 160,
    height: 148,
    parallax: 0.07,
  },
  {
    file: "soccer-shape-3.svg",
    className:
      "absolute z-above max-md:top-[78.5%] max-md:right-[51%] max-md:w-[16%] md:top-[66.5%] md:right-[41%] md:w-[7%]",
    width: 184,
    height: 211,
  },
  {
    file: "soccer-shape-4.svg",
    className:
      "absolute z-above max-md:top-[87.75%] max-md:right-[18%] max-md:w-[27%] md:top-[76%] md:right-[62%] md:w-[12%]",
    width: 292,
    height: 184,
  },
  {
    file: "soccer-trace.svg",
    className:
      "absolute z-above max-md:top-[83.5%] max-md:right-[-5%] max-md:w-[44%] md:top-[69%] md:right-[49%] md:w-[18%]",
    width: 409,
    height: 432,
  },
  {
    file: "soccer-circle-2.svg",
    className:
      "absolute z-above max-md:top-[84%] max-md:left-[45%] max-md:w-[3%] max-md:transform-none! md:top-[70%] md:left-[19%] md:w-[1%]",
    width: 31,
    height: 75,
    parallax: 0.1,
  },
];

export interface TimelineSprite {
  src: string;
  /** Absolute placement classes, relative to the timeline collage. */
  className: string;
  revealTranslateX?: string;
  /** Skip the elastic reveal (used for the first hero illustration). */
  reveal?: boolean;
}

export const timelineSprites: TimelineSprite[] = [
  {
    src: "/assets/rive/climber.riv",
    className:
      "absolute z-10 aspect-[1000/1225] max-md:top-[2.8%] max-md:left-[-16%] max-md:w-[68%] md:top-[10%] md:left-[-3.2%] md:w-[43%]",
  },
  {
    src: "/assets/rive/shrug.riv",
    className:
      "absolute z-10 aspect-[1153/1188] max-md:top-[20%] max-md:right-[-3%] max-md:w-[72%] max-sm:right-[-6.5%] md:top-[19%] md:right-[5%] md:w-[45%]",
  },
  {
    src: "/assets/rive/composer.riv",
    className:
      "absolute z-[3] aspect-[1000/1151] max-md:top-[35.5%] max-md:right-[-15.5%] max-md:w-[68%] md:top-[32%] md:right-[-5%] md:w-[40%]",
  },
  {
    src: "/assets/rive/trumpeter_1.riv",
    className:
      "pointer-events-none absolute z-10 aspect-[808/738] max-md:top-[38%] max-md:left-[-7%] max-md:w-[56%] md:top-[33.4%] md:left-[14%] md:w-[32%] xl:w-[29%]",
  },
  {
    src: "/assets/rive/trumpeter_2.riv",
    className:
      "absolute z-above aspect-square max-md:top-[41.5%] max-md:left-[-4%] max-md:w-[54%] md:top-[35.5%] md:left-[-2%] md:w-[32%] xl:w-[29%]",
  },
  {
    src: "/assets/rive/gamer.riv",
    className:
      "absolute z-10 aspect-square max-md:top-[55.5%] max-md:left-[-3%] max-md:w-[72%] md:top-[45.35%] md:left-[11.5%] md:w-[31%] xl:top-[44.7%] xl:left-[10%] xl:w-[33.5%]",
  },
  {
    src: "/assets/rive/scientist.riv",
    className:
      "absolute right-[0] z-above aspect-[1000/1271] max-md:top-[61%] max-md:w-[68%] md:top-[53%] md:w-[34%]",
    revealTranslateX: "10%",
  },
  {
    src: "/assets/rive/soccer.riv",
    className:
      "absolute z-above aspect-[1789/1438] max-md:top-[81%] max-md:right-[-5%] max-md:w-[100%] md:top-[63%] md:left-[-3.5%] md:w-[56.5%]",
  },
];

export const timelineEndSprites: TimelineSprite[] = [
  {
    src: "/assets/rive/binoculars.riv",
    className:
      "absolute z-10 aspect-[1789/1438] max-md:right-[-16%] max-md:bottom-[2%] max-md:w-[73%] md:right-[-8.5%] md:bottom-[2%] md:w-[60%]",
  },
  {
    src: "/assets/rive/unicycle.riv",
    className:
      "absolute z-10 aspect-[1694/1594] max-md:bottom-[8%] max-md:left-[16%] max-md:w-[70%] md:bottom-[5%] md:left-[22%] md:w-[54%]",
  },
  {
    src: "/assets/rive/basketball_player.riv",
    className:
      "absolute z-10 aspect-[1608/1608] max-md:bottom-[4%] max-md:left-[-15%] max-md:w-[58%] md:bottom-[10%] md:left-[-5%] md:w-[44%]",
  },
];

export interface CloudItem {
  file: string;
  className: string;
  width: number;
  height: number;
  parallax?: number;
}

export const timelineEndClouds: CloudItem[] = [
  {
    file: "timeline_end_cloud_1.svg",
    className: "c-homepage-timeline_end_cloud_1",
    width: 517,
    height: 104,
  },
  {
    file: "timeline_end_cloud_2.svg",
    className: "c-homepage-timeline_end_cloud_2",
    width: 247,
    height: 58,
  },
  {
    file: "timeline_end_cloud_3.svg",
    className: "c-homepage-timeline_end_cloud_3",
    width: 372,
    height: 75,
  },
  {
    file: "timeline_end_cloud_4.svg",
    className: "c-homepage-timeline_end_cloud_4",
    width: 173,
    height: 40,
  },
  {
    file: "timeline_end_cloud_5.svg",
    className: "c-homepage-timeline_end_cloud_5",
    width: 108,
    height: 34,
  },
];

export const timelineEndHills: CloudItem[] = [
  {
    file: "timeline-end-green-back.svg",
    className: "c-homepage-timeline_end_green_back z-0 max-md:transform-none!",
    width: 1512,
    height: 432,
    parallax: -0.15,
  },
  {
    file: "timeline-end-green-middle.svg",
    className: "c-homepage-timeline_end_green_middle z-20 max-md:transform-none!",
    width: 1512,
    height: 215,
    parallax: -0.075,
  },
  {
    file: "timeline-end-green-front.svg",
    className: "c-homepage-timeline_end_green_front z-30",
    width: 1512,
    height: 285,
  },
];
