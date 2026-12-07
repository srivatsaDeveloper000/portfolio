import { PROFILE } from '@/constants/content';
import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span>{PROFILE.name}, {PROFILE.location}</span>
        <span>Built with React, TypeScript and Vite</span>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
