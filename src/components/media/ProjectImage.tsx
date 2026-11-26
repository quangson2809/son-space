import { projectMedia } from '../../config/site-media';
import { SiteImage } from './SiteImage';
import styles from './ProjectImage.module.css';

export function ProjectImage({ slug, sizes = '(max-width: 768px) 100vw, 720px' }: { slug: string; sizes?: string }) {
  const image = projectMedia[slug];
  if (!image) return null;
  return <div className={styles.frame}><SiteImage image={image} sizes={sizes} className={styles.image} /></div>;
}
