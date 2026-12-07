import styles from './Marquee.module.scss';

// An endless strip of words. The list is rendered twice so the loop is seamless.
export default function Marquee({ items }: { items: string[] }) {
  const row = items.map((item) => (
    <li key={item}>
      <span className={styles.star} aria-hidden="true" />
      {item}
    </li>
  ));
  return (
    <div className={styles.marquee} aria-label={items.join(', ')}>
      <ul className={styles.track} aria-hidden="true">
        {row}
        {row}
      </ul>
    </div>
  );
}
