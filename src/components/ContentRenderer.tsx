import { createElement, Fragment, type CSSProperties, type ReactNode } from 'react';
import { RiveArt } from './RiveArt';
import { TeamMemberModal } from './TeamMemberModal';
import { ContactForm } from './ContactForm';
import { handleAnchorClick } from '../lib/router';

export interface ContentNode {
  t: string;
  c?: string;
  a?: Record<string, string>;
  k?: ContentChild[];
  src?: string;
  alt?: string;
  loading?: string;
  title?: string;
  style?: string;
  w?: number | string;
  h?: number | string;
  custom?: boolean;
  wrap?: string;
  inner?: string;
  canvas?: string;
  reveal?: boolean;
  delay?: number;
  tx?: string;
  loop?: boolean;
  poster?: string;
  sources?: { src: string; type?: string }[];
  data?: string;
}

export type ContentChild = string | ContentNode;

const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

const ATTR_MAP: Record<string, string> = {
  class: 'className',
  for: 'htmlFor',
  tabindex: 'tabIndex',
  readonly: 'readOnly',
  maxlength: 'maxLength',
  minlength: 'minLength',
  colspan: 'colSpan',
  rowspan: 'rowSpan',
  autocomplete: 'autoComplete',
  autofocus: 'autoFocus',
  novalidate: 'noValidate',
  crossorigin: 'crossOrigin',
  referrerpolicy: 'referrerPolicy',
  srcset: 'srcSet',
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset',
  'stroke-miterlimit': 'strokeMiterlimit',
  'stroke-opacity': 'strokeOpacity',
  'fill-rule': 'fillRule',
  'fill-opacity': 'fillOpacity',
  'clip-rule': 'clipRule',
  'clip-path': 'clipPath',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  'gradient-units': 'gradientUnits',
  gradientunits: 'gradientUnits',
  gradienttransform: 'gradientTransform',
  preserveaspectratio: 'preserveAspectRatio',
  viewbox: 'viewBox',
  'xml:space': 'xmlSpace',
  'xmlns:xlink': 'xmlnsXlink',
  'xlink:href': 'xlinkHref',
};

const TAG_MAP: Record<string, string> = {
  lineargradient: 'linearGradient',
  radialgradient: 'radialGradient',
  clippath: 'clipPath',
  textpath: 'textPath',
  foreignobject: 'foreignObject',
  fecolormatrix: 'feColorMatrix',
  fegaussianblur: 'feGaussianBlur',
};

const BOOLEAN_ATTRS = new Set([
  'checked',
  'disabled',
  'required',
  'multiple',
  'selected',
  'readOnly',
  'autoFocus',
  'noValidate',
  'open',
  'loop',
  'muted',
  'playsInline',
  'autoPlay',
  'controls',
]);

function parseStyle(raw: string): CSSProperties {
  const out: Record<string, string> = {};
  for (const part of raw.split(';')) {
    const colon = part.indexOf(':');
    if (colon === -1) continue;
    const prop = part.slice(0, colon).trim();
    const val = part.slice(colon + 1).trim();
    if (!prop || !val) continue;
    if (prop.startsWith('--')) {
      out[prop] = val;
    } else {
      const camel = prop.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
      out[camel] = val;
    }
  }
  return out as CSSProperties;
}

function renderNode(node: ContentChild, key: number | string): ReactNode {
  if (typeof node === 'string') return node;
  if (!node || typeof node !== 'object' || !node.t) return null;

  if (node.t === 'Rive' && node.src) {
    return (
      <RiveArt
        key={key}
        src={node.src}
        wrap={node.wrap}
        inner={node.inner}
        canvas={node.canvas}
        reveal={node.reveal}
        delay={node.delay}
        tx={node.tx}
      />
    );
  }

  if (node.t === 'TeamMemberModal') {
    return <TeamMemberModal key={key} data={node.data} />;
  }

  if (node.t === 'ContactForm') {
    return <ContactForm key={key} />;
  }

  const tag = TAG_MAP[node.t] ?? node.t;
  const isCustom = node.custom || tag.includes('-');
  const props: Record<string, unknown> = { key };

  if (node.c) {
    props.className = node.c;
  }

  if (node.style) {
    props.style = parseStyle(node.style);
  }

  if (node.t === 'img') {
    if (node.src) props.src = node.src;
    props.alt = node.alt ?? '';
    if (node.loading === 'lazy' || node.loading === 'eager') props.loading = node.loading;
    if (node.title) props.title = node.title;
    if (node.w !== undefined) props.width = node.w;
    if (node.h !== undefined) props.height = node.h;
  }

  if (node.t === 'video') {
    if (node.poster) props.poster = node.poster;
    if (node.w !== undefined) props.width = node.w;
    if (node.h !== undefined) props.height = node.h;
    if (node.loop) {
      props.loop = true;
      props.muted = true;
      props.playsInline = true;
      props.autoPlay = true;
    }
  }

  if (node.a) {
    for (const [rawKey, rawVal] of Object.entries(node.a)) {
      if (rawKey === 'style') {
        props.style = { ...(props.style as object | undefined), ...parseStyle(String(rawVal)) };
        continue;
      }
      if (rawKey === 'onclick') {
        const m = String(rawVal).match(/open-team-member-modal-([^'"]+)/);
        if (m) {
          const eventName = `open-team-member-modal-${m[1]}`;
          props.onClick = () => window.dispatchEvent(new CustomEvent(eventName));
        }
        continue;
      }
      if (rawKey === 'class') {
        props.className = rawVal;
        continue;
      }
      if (rawKey === 'focusable' && isCustom) continue;

      const mapped = ATTR_MAP[rawKey] ?? rawKey;
      if (BOOLEAN_ATTRS.has(mapped)) {
        props[mapped] = rawVal === '' || rawVal === 'true' || rawVal === mapped;
        // Avoid React controlled input warning for checked checkboxes inside rendered filter forms
        if (mapped === 'checked' && tag === 'input') {
          delete props.checked;
          props.defaultChecked = rawVal === '' || rawVal === 'true' || rawVal === 'checked';
        }
        continue;
      }
      if (mapped === 'value' && (tag === 'input' || tag === 'textarea' || tag === 'select')) {
        if (node.a.type === 'checkbox' || node.a.type === 'radio') {
          props.value = rawVal;
        } else {
          props.defaultValue = rawVal;
        }
        continue;
      }
      props[mapped] = rawVal;
    }
  }

  if (tag === 'a') {
    const href = typeof props.href === 'string' ? props.href : undefined;
    const target = typeof props.target === 'string' ? props.target : undefined;
    props.onClick = (e: React.MouseEvent<HTMLAnchorElement>) => handleAnchorClick(e, href, target);
  }

  if (tag === 'video' && node.sources?.length) {
    const sourceEls = node.sources.map((s, idx) =>
      createElement('source', { key: idx, src: s.src, type: s.type })
    );
    return createElement(tag, props, sourceEls);
  }

  if (VOID_TAGS.has(tag)) {
    return createElement(tag, props);
  }

  const children = node.k?.length
    ? node.k.map((child, idx) => renderNode(child, idx))
    : undefined;

  return createElement(tag, props, children);
}

export function ContentRenderer({ nodes }: { nodes: ContentChild | ContentChild[] }) {
  if (!nodes) return null;
  if (Array.isArray(nodes)) {
    return <Fragment>{nodes.map((n, i) => renderNode(n, i))}</Fragment>;
  }
  return <Fragment>{renderNode(nodes, 0)}</Fragment>;
}
