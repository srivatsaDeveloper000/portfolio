import { useEffect, useState } from 'react';
import { NAV_LINKS } from '@/constants/navigation';
import { PROFILE } from '@/constants/content';
import styles from './Header.module.scss';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      // The current section is the last heading that has passed 40% of the screen
      let found = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) found = link.id;
      }
      setCurrent(found);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.bar}>
        <a className={styles.brand} href="#top" onClick={() => setOpen(false)}>
          <span className={styles.mark} aria-hidden="true">SC</span>
          <span className={styles.brandName}>{PROFILE.name}</span>
        </a>

        <nav id="site-nav" className={`${styles.nav} ${open ? styles.navOpen : ''}`} aria-label="Sections">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={current === link.id ? styles.current : ''}
              aria-current={current === link.id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a className={styles.cta} href={`mailto:${PROFILE.email}`}>
          Get in touch
        </a>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`${styles.bars} ${open ? styles.barsOpen : ''}`} aria-hidden="true" />
          <span className={styles.srOnly}>{open ? 'Close menu' : 'Open menu'}</span>
        </button>

        <span className={styles.progress} style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      </div>
    </header>
  );
}
