import { useState } from 'react';
import { CONTACT_LINKS, PROFILE } from '@/constants/content';
import Reveal from '@/components/common/Reveal/Reveal';
import styles from './Contact.module.scss';

export default function Contact() {
  const [copied, setCopied] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied('copied');
    } catch {
      setCopied('failed');
    }
    window.setTimeout(() => setCopied('idle'), 2400);
  };

  return (
    <section className="band" aria-labelledby="contact">
      <Reveal className={`wrap ${styles.panel}`}>
        <span className={styles.glow} aria-hidden="true" />
        <span className={styles.rings} aria-hidden="true">
          <i /><i /><i />
        </span>
        <p className={styles.kicker}>Contact</p>
        <h2 id="contact">
          Let's work <span className="gradText">together</span>
        </h2>
        <p className={styles.lead}>Happy to talk about frontend work in React or Next.js. Email is the quickest way to reach me.</p>

        <div className={styles.emailRow}>
          <a className={styles.email} href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>
          <button type="button" className={styles.copy} onClick={copyEmail}>
            {copied === 'copied' ? 'Copied' : copied === 'failed' ? 'Copy failed' : 'Copy email'}
          </button>
        </div>
        <p className={styles.status} role="status">
          {copied === 'failed' ? 'Could not copy. Select the address above instead.' : ''}
        </p>

        <ul className={styles.links}>
          {CONTACT_LINKS.filter((l) => l.label !== 'Email').map((link) => (
            <li key={link.label}>
              <a href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <span className={styles.linkLabel}>{link.label}</span>
                <span className={styles.linkValue}>{link.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
