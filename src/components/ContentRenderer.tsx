import { createElement, Fragment, type CSSProperties, type ReactNode } from "react";
import type { ContentChild, ContentNode, ImgNode, RiveNode, TeamMemberNode, VideoNode } from "../content/types";
import { AutoVideo } from "./AutoVideo";
import { ContactForm } from "./ContactForm";
import { RiveArt } from "./RiveArt";
import { TeamMemberModal } from "./TeamMemberModal";

/** SVG / HTML attributes that React expects in camelCase. */
const CAMEL: Record<string, string> = {
  viewbox: "viewBox",
  preserveaspectratio: "preserveAspectRatio",
  gradientunits: "gradientUnits",
  gradienttransform: "gradientTransform",
  patternunits: "patternUnits",
  patterntransform: "patternTransform",
  clippathunits: "clipPathUnits",
  maskunits: "maskUnits",
  maskcontentunits: "maskContentUnits",
  filterunits: "filterUnits",
  primitiveunits: "primitiveUnits",
  spreadmethod: "spreadMethod",
  stddeviation: "stdDeviation",
  basefrequency: "baseFrequency",
  numoctaves: "numOctaves",
  stopcolor: "stopColor",
  stopopacity: "stopOpacity",
  floodcolor: "floodColor",
  floodopacity: "floodOpacity",
  pathlength: "pathLength",
  textanchor: "textAnchor",
  fontfamily: "fontFamily",
  fontsize: "fontSize",
  fontweight: "fontWeight",
  dominantbaseline: "dominantBaseline",
  clippath: "clipPath",
  markerwidth: "markerWidth",
  markerheight: "markerHeight",
  markerunits: "markerUnits",
  refx: "refX",
  refy: "refY",
  startoffset: "startOffset",
  lengthadjust: "lengthAdjust",
  textlength: "textLength",
  attributename: "attributeName",
  calcmode: "calcMode",
  keytimes: "keyTimes",
  keysplines: "keySplines",
  repeatcount: "repeatCount",
  "xlink:href": "xlinkHref",
  "xml:space": "xmlSpace",
  "xml:lang": "xmlLang",
  viewtarget: "viewTarget",
  colormatrix: "colorMatrix",
};

const RENAME: Record<string, string> = {
  for: "htmlFor",
  tabindex: "tabIndex",
  colspan: "colSpan",
  rowspan: "rowSpan",
  readonly: "readOnly",
  maxlength: "maxLength",
  minlength: "minLength",
  autocomplete: "autoComplete",
  autofocus: "autoFocus",
  novalidate: "noValidate",
  srcset: "srcSet",
  crossorigin: "crossOrigin",
  datetime: "dateTime",
  contenteditable: "contentEditable",
  spellcheck: "spellCheck",
  inputmode: "inputMode",
  enterkeyhint: "enterKeyHint",
};

const BOOL = new Set([
  "open",
  "disabled",
  "hidden",
  "muted",
  "loop",
  "autoplay",
  "playsinline",
  "controls",
  "required",
  "selected",
  "multiple",
  "allowfullscreen",
  "reversed",
  "default",
  "inert",
  "checked",
  "novalidate",
]);

const DROP = new Set(["xmlns:xlink", "fetchpriority", "decoding"]);

export function parseStyle(style: string): CSSProperties {
  const out: Record<string, string> = {};
  for (const decl of style.split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    const value = decl.slice(i + 1).trim();
    if (!prop) continue;
    if (prop.startsWith("--")) out[prop] = value;
    else out[prop.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase())] = value;
  }
  return out as CSSProperties;
}

function buildProps(node: { c?: string; a?: Record<string, string> }, tag: string): Record<string, unknown> {
  const props: Record<string, unknown> = {};
  if (node.c) props.className = node.c;
  const a = node.a;
  if (!a) return props;
  for (const [rawKey, value] of Object.entries(a)) {
    if (rawKey === "class") continue;
    if (DROP.has(rawKey)) continue;
    if (rawKey === "style") {
      props.style = parseStyle(value);
      continue;
    }
    if (rawKey === "onclick") {
      /* The live site opens team member modals with window.dispatchEvent(new CustomEvent(name)). */
      const eventName = /new CustomEvent\(['"]([^'"]+)['"]\)/.exec(value)?.[1];
      if (eventName) {
        props.onClick = () => window.dispatchEvent(new CustomEvent(eventName));
      }
      continue;
    }
    if (rawKey.startsWith("on")) continue;
    const key = CAMEL[rawKey] || RENAME[rawKey] || rawKey;
    if (BOOL.has(rawKey)) {
      props[key] = value === "" ? true : value !== "false";
      continue;
    }
    props[key] = value;
  }
  if (tag === "input" && "value" in props && !props.readOnly) {
    const type = String(props.type || "text");
    if (type !== "checkbox" && type !== "radio") props.readOnly = true;
  }
  return props;
}

function renderChildren(children: ContentChild[] | undefined, keyPrefix: string): ReactNode[] {
  if (!children) return [];
  return children.map((child, index) => renderChild(child, `${keyPrefix}-${index}`));
}

export function renderChild(node: ContentChild, key: string): ReactNode {
  if (typeof node === "string") return node;
  return renderNode(node, key);
}

export function renderNode(node: ContentNode, key: string): ReactNode {
  switch (node.t) {
    case "Rive": {
      const rive = node as RiveNode;
      return (
        <RiveArt
          key={key}
          src={rive.src}
          className={rive.wrap}
          innerClassName={rive.inner}
          canvasClassName={rive.canvas}
          reveal={rive.reveal !== false}
          revealDelay={rive.delay ?? 0.15}
          revealTranslateX={rive.tx ?? "0%"}
          pointerEventsNone={false}
        />
      );
    }
    case "video":
      return <AutoVideo key={key} {...(node as VideoNode)} />;
    case "img": {
      const img = node as ImgNode;
      return (
        <img
          key={key}
          src={img.src}
          alt={img.alt ?? ""}
          className={img.c}
          width={img.w}
          height={img.h}
          loading={img.loading === "eager" ? "eager" : "lazy"}
          decoding="async"
          title={img.title}
          style={img.style ? parseStyle(img.style) : undefined}
        />
      );
    }
    case "ContactForm":
      return <ContactForm key={key} />;
    case "TeamMemberModal":
      return <TeamMemberModal key={key} data={(node as TeamMemberNode).data} />;
    default: {
      const el = node as { t: string; c?: string; a?: Record<string, string>; k?: ContentChild[] };
      const props = buildProps(el, el.t);
      props.key = key;
      const children = el.k ? renderChildren(el.k, key) : [];
      return createElement(el.t, props, ...(children.length ? children : []));
    }
  }
}

/** Renders a list of content nodes (one page section or the whole page body). */
export function ContentRenderer({ nodes }: { nodes: ContentChild[] }) {
  return <Fragment>{renderChildren(nodes, "n")}</Fragment>;
}
