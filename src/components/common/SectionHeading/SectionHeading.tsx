import Reveal from '@/components/common/Reveal/Reveal';
import styles from './SectionHeading.module.scss';

interface SectionHeadingProps {
  id: string;
  label: string;
  title: string;
  intro?: string;
}

export default function SectionHeading({ id, label, title, intro }: SectionHeadingProps) {
  return (
    <Reveal className={styles.heading}>
      <p className={styles.label}>
        <span aria-hidden="true" />
        {label}
      </p>
      <h2 id={id}>{title}</h2>
      {intro && <p className={styles.intro}>{intro}</p>}
    </Reveal>
  );
}
