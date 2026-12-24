/**
 * Shape of the page content saved in /public/content.
 * The converter in scripts/extract-content.mjs writes these trees from the
 * live pages; the React renderer turns them back into components.
 */
export type ContentChild = string | ContentNode;

export interface RiveNode {
  t: "Rive";
  src: string;
  wrap?: string;
  inner?: string;
  canvas?: string;
  reveal?: boolean;
  delay?: number;
  tx?: string;
}

export interface VideoNode {
  t: "video";
  c?: string;
  poster?: string;
  w?: number;
  h?: number;
  loop?: boolean;
  style?: string;
  sources: { src: string; type: string }[];
}

export interface ImgNode {
  t: "img";
  src: string;
  alt?: string;
  c?: string;
  w?: number;
  h?: number;
  loading?: string;
  title?: string;
  style?: string;
}

export interface ContactFormNode {
  t: "ContactForm";
}

export interface TeamMemberNode {
  t: "TeamMemberModal";
  data: string;
}

export interface ElementNode {
  t: string;
  /** Class names. */
  c?: string;
  /** Attributes (href, id, alt, data-*, aria-*, style...). */
  a?: Record<string, string>;
  /** Children (text or nodes). */
  k?: ContentChild[];
  /** Marks the main custom elements of the site. */
  custom?: boolean;
}

export type ContentNode =
  | RiveNode
  | VideoNode
  | ImgNode
  | ContactFormNode
  | TeamMemberNode
  | ElementNode;

export interface PageContent {
  path: string;
  template: string;
  title: string;
  description: string;
  footer: { ctaHref: string; ctaLabel: string } | null;
  main: ContentChild[];
}

export function isRive(node: ContentNode): node is RiveNode {
  return node.t === "Rive";
}
export function isVideo(node: ContentNode): node is VideoNode {
  return node.t === "video";
}
export function isImg(node: ContentNode): node is ImgNode {
  return node.t === "img";
}
export function isElement(node: ContentNode): node is ElementNode {
  return "k" in node || !["Rive", "video", "img", "ContactForm", "TeamMemberModal"].includes(node.t);
}
