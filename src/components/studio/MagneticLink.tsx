import './studio-button.css';

type Props = {
  href: string;
  label: string;
  shape?: 'pill' | 'tab' | 'circle';
  tone?: 'outline' | 'solid' | 'contact';
};

export function ArrowUpRightIcon({ size = 20, className, hidden = true }: { size?: number; className?: string; hidden?: boolean }) {
  return <svg className={className} aria-hidden={hidden || undefined} viewBox="0 0 24 24" width={size} height={size} fill="none">
    <path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.5" />
  </svg>;
}

export function StudioButtonBody({ label }: { label: string }) {
  return <>
    <span className="studio-button-surface" data-studio-surface aria-hidden="true">
      <span className="studio-button-fill" data-studio-fill />
    </span>
    <span className="studio-button-content" data-studio-content>
      <span>{label}</span>
      <ArrowUpRightIcon className="studio-button-arrow" />
    </span>
  </>;
}

export function MagneticLink({ href, label, shape = 'pill', tone = 'outline' }: Props) {
  return <a href={href} className="studio-button" data-shape={shape} data-tone={tone} data-studio-magnetic>
    <StudioButtonBody label={label} />
  </a>;
}
