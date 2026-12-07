import { SKILL_GROUPS } from '@/constants/content';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import Reveal from '@/components/common/Reveal/Reveal';
import styles from './Skills.module.scss';

export default function Skills() {
  return (
    <section className="band" aria-labelledby="skills">
      <div className="wrap">
        <SectionHeading id="skills" label="Skills" title="My toolkit" intro="The stack I use day to day, and the tools around it." />
        <div className={styles.grid}>
          {SKILL_GROUPS.map((group, i) => (
            <Reveal key={group.title} className={`${styles.group} ${i === 0 ? styles.main : ''} ${i === SKILL_GROUPS.length - 1 ? styles.span : ''}`} delay={i * 100}>
              <div className={styles.head}>
                <h3>{group.title}</h3>
                <span className={styles.count}>{group.items.length}</span>
              </div>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
