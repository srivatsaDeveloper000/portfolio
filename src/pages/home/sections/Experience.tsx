import { ROLES } from '@/constants/content';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import Tag from '@/components/common/Tag/Tag';
import Reveal from '@/components/common/Reveal/Reveal';
import styles from './Experience.module.scss';

export default function Experience() {
  return (
    <section className="band" aria-labelledby="experience">
      <div className="wrap">
        <SectionHeading id="experience" label="Experience" title="Where I have worked" intro="From reusable modules for enterprise products to production features and a PHP-to-React migration on an investment platform." />
        <ol className={styles.list}>
          {ROLES.map((role, i) => (
            <Reveal as="li" key={role.company} className={styles.role} delay={i * 100}>
              <span className={styles.node} aria-hidden="true" />
              <div className={styles.meta}>
                <p className={styles.period}>{role.period}</p>
                <p className={styles.company}>{role.company}</p>
                <p className={styles.place}>{role.location}</p>
              </div>
              <div className={styles.body}>
                <h3>{role.title}</h3>
                <ul>
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className={styles.tags}>
                  {role.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
