import ComponentTree from '@/components/common/ComponentTree/ComponentTree';
import { CONTACT_LINKS, PROFILE } from '@/constants/content';
import styles from './Hero.module.scss';

export default function Hero() {
  const [first, ...rest] = PROFILE.name.split(' ');
  const socials = CONTACT_LINKS.filter((l) => l.label === 'GitHub' || l.label === 'LinkedIn');

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.aurora} aria-hidden="true">
        <span className={styles.a1} />
        <span className={styles.a2} />
        <span className={styles.a3} />
        <span className={styles.grid} />
      </div>

      <div className={styles.inner}>
        <div className={styles.text}>
          <p className={`${styles.badge} ${styles.in}`}>
            <span className={styles.pulse} aria-hidden="true" />
            SDE-1 Frontend at Alt Invest
          </p>
          <h1 id="hero-title" className={styles.name}>
            <span className={styles.word} style={{ animationDelay: '120ms' }}>{first}</span>
            <span className={`${styles.word} gradText`} style={{ animationDelay: '260ms' }}>{rest.join(' ')}</span>
          </h1>
          <p className={`${styles.headline} ${styles.in}`} style={{ animationDelay: '440ms' }}>
            Frontend developer in {PROFILE.location.split(',')[0]}. {PROFILE.headline}
          </p>
          <div className={`${styles.actions} ${styles.in}`} style={{ animationDelay: '600ms' }}>
            <a className={styles.primary} href="#work">
              View my work
            </a>
            <a className={styles.secondary} href={`mailto:${PROFILE.email}`}>
              Email me
            </a>
            {socials.map((s) => (
              <a key={s.label} className={styles.social} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className={`${styles.picture} ${styles.in}`} style={{ animationDelay: '320ms' }}>
          <ComponentTree />
        </div>
      </div>
    </section>
  );
}
