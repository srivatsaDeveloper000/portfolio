import type { PointerEvent } from 'react';
import { PRODUCTS } from '@/constants/content';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import Tag from '@/components/common/Tag/Tag';
import Reveal from '@/components/common/Reveal/Reveal';
import ProductArt from '@/components/common/ProductArt/ProductArt';
import styles from './Work.module.scss';

// Moves the card's light and border glow to the pointer position
const spotlight = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

export default function Work() {
  return (
    <section className="band" aria-labelledby="work">
      <div className="wrap">
        <SectionHeading id="work" label="Work" title="Products I have built front ends for" intro="Client and company products, so there are no public links." />
        <ul className={styles.grid}>
          {PRODUCTS.map((p, i) => (
            <Reveal as="li" key={p.name} className={`${styles.item} ${i < 2 ? styles.wide : ''}`} delay={(i % 3) * 100}>
              <article className={styles.card} onPointerMove={spotlight}>
                <div className={styles.art}>
                  <ProductArt art={p.art} />
                </div>
                <div className={styles.body}>
                  <div className={styles.top}>
                    <p className={styles.kind}>{p.kind}</p>
                    <p className={styles.company}>{p.company}</p>
                  </div>
                  <h3>{p.name}</h3>
                  <p className={styles.summary}>{p.summary}</p>
                  <div className={styles.tags}>
                    {p.stack.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
