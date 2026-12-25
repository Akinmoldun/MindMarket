import icons from '../data/icons.json';

type IconName = keyof typeof icons;

interface IconProps {
  name: IconName;
  className?: string;
}

export function RawIcon({ name, className }: IconProps) {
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
