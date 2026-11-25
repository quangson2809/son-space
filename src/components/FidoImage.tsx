import Image from 'next/image';
import styles from './FidoImage.module.css';

export function FidoImage({ sizes = '(max-width: 768px) 100vw, 640px' }: { sizes?: string }) {
  return <div className={styles.frame}><Image src="/images/fido-home.png" alt="Giao diện trang chủ FIDO"
    width={1440} height={3426} sizes={sizes} className={styles.image} /></div>;
}
