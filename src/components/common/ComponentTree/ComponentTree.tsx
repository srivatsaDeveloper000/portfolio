import { useEffect, useRef, useState, type PointerEvent } from 'react';
import styles from './ComponentTree.module.scss';

// Each node in the JSX tree maps to one block in the browser frame.
const NODES = [
  { id: 'header', tag: 'Header' },
  { id: 'hero', tag: 'Hero', prop: 'name', value: '"Srivatsa"' },
  { id: 'experience', tag: 'Experience', prop: 'roles', value: '{2}' },
  { id: 'work', tag: 'Work', prop: 'products', value: '{6}' },
  { id: 'contact', tag: 'Contact' },
] as const;

type NodeId = (typeof NODES)[number]['id'];

export default function ComponentTree() {
  const [active, setActive] = useState<NodeId>('hero');
  const [paused, setPaused] = useState(false);
  const figRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || paused) return;
    const timer = window.setInterval(() => {
      setActive((current) => {
        const i = NODES.findIndex((n) => n.id === current);
        return NODES[(i + 1) % NODES.length].id;
      });
    }, 1800);
    return () => window.clearInterval(timer);
  }, [paused]);

  // Gentle 3D tilt that follows the mouse
  const tilt = (e: PointerEvent<HTMLElement>) => {
    const el = figRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
    el.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 10}deg`);
  };
  const resetTilt = () => {
    figRef.current?.style.setProperty('--ry', '0deg');
    figRef.current?.style.setProperty('--rx', '0deg');
  };

  const pick = (id: NodeId) => {
    setActive(id);
    setPaused(true);
  };
  const block = (id: NodeId) => `${styles.block} ${styles[id]} ${active === id ? styles.lit : ''}`;

  return (
    <figure
      ref={figRef}
      className={styles.figure}
      onPointerMove={tilt}
      onPointerLeave={resetTilt}
      aria-label="This site's component tree and the page it renders"
    >
      <div className={styles.stage}>
        <div className={styles.browser} aria-hidden="true">
          <div className={styles.chrome}>
            <i /><i /><i />
            <span className={styles.url}>srivatsa.dev</span>
          </div>
          <div className={styles.page}>
            <div className={block('header')}>
              <b /><b />
            </div>
            <div className={block('hero')}>
              <b /><b /><b />
            </div>
            <div className={block('experience')}>
              <b /><b />
            </div>
            <div className={block('work')}>
              {Array.from({ length: 6 }, (_, i) => <b key={i} />)}
            </div>
            <div className={block('contact')}>
              <b />
            </div>
          </div>
        </div>

        <div className={styles.editor}>
          <div className={styles.tab}>
            <span className={styles.file}>App.tsx</span>
          </div>
          <pre className={styles.code}>
            <span className={styles.line}>
              <span className={styles.p}>&lt;</span><span className={styles.t}>App</span><span className={styles.p}>&gt;</span>
            </span>
            {NODES.map((node) => (
              <button
                key={node.id}
                type="button"
                className={`${styles.line} ${styles.child} ${active === node.id ? styles.on : ''}`}
                onMouseEnter={() => pick(node.id)}
                onFocus={() => pick(node.id)}
                onClick={() => pick(node.id)}
              >
                <span className={styles.p}>&lt;</span>
                <span className={styles.t}>{node.tag}</span>
                {'prop' in node && (
                  <>
                    {' '}
                    <span className={styles.a}>{node.prop}</span>
                    <span className={styles.p}>=</span>
                    <span className={styles.v}>{node.value}</span>
                  </>
                )}
                <span className={styles.p}> /&gt;</span>
                {active === node.id && <span className={styles.caret} aria-hidden="true" />}
              </button>
            ))}
            <span className={styles.line}>
              <span className={styles.p}>&lt;/</span><span className={styles.t}>App</span><span className={styles.p}>&gt;</span>
            </span>
          </pre>
        </div>
      </div>
      <figcaption className={styles.caption}>Point at a component to see where it renders.</figcaption>
    </figure>
  );
}
