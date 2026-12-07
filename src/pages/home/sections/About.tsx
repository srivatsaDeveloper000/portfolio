import { EDUCATION, FACTS, PROFILE } from '@/constants/content';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import Reveal from '@/components/common/Reveal/Reveal';
import CountUp from '@/components/common/CountUp/CountUp';
import styles from './About.module.scss';

export default function About() {
  return (
    <section className="band" aria-labelledby="about">
      <div className="wrap">
        <SectionHeading id="about" label="About" title="Interfaces that are quick to build and quick to load." />
        <div className={styles.bento}>
          <Reveal className={`${styles.tile} ${styles.summary}`}>
            <p>{PROFILE.summary}</p>
          </Reveal>

          {FACTS.map((fact, i) => (
            <Reveal key={fact.label} className={`${styles.tile} ${styles.fact}`} delay={i * 100}>
              <p className={`${styles.big} gradText`}>
                <CountUp value={fact.value} />
              </p>
              <p className={styles.label}>{fact.label}</p>
            </Reveal>
          ))}

          <Reveal className={`${styles.tile} ${styles.now}`} delay={100}>
            <p className={styles.kicker}>Currently</p>
            <p className={styles.nowTitle}>SDE-1 Frontend</p>
            <p className={styles.muted}>Alt Invest Online Platform, Bangalore, since Jul 2026</p>
            <div className={styles.orbit} aria-hidden="true">
              <span /><span /><span />
            </div>
          </Reveal>

          <Reveal className={`${styles.tile} ${styles.edu}`} delay={200}>
            <p className={styles.kicker}>Education</p>
            <p className={styles.nowTitle}>{EDUCATION.degree}</p>
            <p className={styles.muted}>
              {EDUCATION.school}, {EDUCATION.period}
            </p>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
