import icons from '../data/icons.json';

type IconName = keyof typeof icons;

interface IconProps {
  name: IconName;
  className?: string;
}

interface SvgProps {
  className?: string;
}

function renderSvg(name: IconName, className?: string) {
  const svg = icons[name];
  if (!svg) return null;
  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: svg }}
      style={{ display: 'contents' }}
    />
  );
}

export function RawIcon({ name, className }: IconProps) {
  return renderSvg(name, className);
}

export function ArrowRight({ className }: SvgProps) {
  return renderSvg('arrow-right', className);
}

export function ChevronDown({ className }: SvgProps) {
  return renderSvg('chevron-down', className);
}

export function LogoMark({ className }: SvgProps) {
  return renderSvg('logo-icon', className);
}

export function LogoWordmark({ className }: SvgProps) {
  return renderSvg('logo', className);
}

export function MenuBurger({ className }: SvgProps) {
  return renderSvg('menu-burger', className);
}

export function MenuChevron({ className }: SvgProps) {
  return renderSvg('menu-chevron', className);
}

export function ContactIcon({ className }: SvgProps) {
  return renderSvg('contact', className);
}

export function CheckIcon({ className }: SvgProps) {
  return renderSvg('check', className);
}

export function GlobeIcon({ className }: SvgProps) {
  return renderSvg('globe', className);
}

export function HeartIcon({ className }: SvgProps) {
  return renderSvg('heart', className);
}

export function ParallaxOverlay({ className }: SvgProps) {
  return renderSvg('parallax-overlay', className);
}

export function ParallaxOverlayTop({ className }: SvgProps) {
  return renderSvg('parallax-overlay-1', className);
}
