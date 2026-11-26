import './studio-button.css';

type Props = {
  href: string;
  label: string;
  shape?: 'pill' | 'tab' | 'circle';
  tone?: 'outline' | 'solid' | 'contact';
};

export function MagneticLink({ href, label, shape = 'pill', tone = 'outline' }: Props) {
  return <a href={href} className="studio-button" data-shape={shape} data-tone={tone} data-studio-magnetic>
    <span className="studio-button-surface" data-studio-surface aria-hidden="true">
      <span className="studio-button-fill" data-studio-fill />
    </span>
    <span className="studio-button-content" data-studio-content>
      <span>{label}</span>
      <svg className="studio-button-arrow" aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none">
        <path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </span>
  </a>;
}
