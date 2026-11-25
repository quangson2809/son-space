import Image from 'next/image';
import type { SiteImage as ImageDefinition } from '../../config/site-media';

type Props = {
  image: ImageDefinition;
  className?: string;
  sizes: string;
  priority?: boolean;
};

export function SiteImage({ image, className, sizes, priority = false }: Props) {
  return <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
    className={className} sizes={sizes} priority={priority} style={{ objectPosition: image.position }} />;
}
