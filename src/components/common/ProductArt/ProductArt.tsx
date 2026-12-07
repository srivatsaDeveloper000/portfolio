import type { ProductArt as Art } from '@/types';
import styles from './ProductArt.module.scss';

// Small abstract interface drawings, one per kind of product.
export default function ProductArt({ art }: { art: Art }) {
  return (
    <svg className={styles.art} viewBox="0 0 320 180" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <linearGradient id={`g-${art}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#4f7cff" />
          <stop offset="1" stopColor="#2ee6d6" />
        </linearGradient>
      </defs>
      {art === 'chart' && (
        <g>
          <rect x="30" y="24" width="260" height="132" rx="12" className={styles.panel} />
          {[60, 90, 120].map((y) => <line key={y} x1="48" x2="272" y1={y} y2={y} className={styles.rule} />)}
          <path d="M48 138 L90 118 L126 124 L164 96 L200 102 L236 70 L272 52 L272 140 L48 140 Z" fill={`url(#g-${art})`} opacity="0.18" />
          <path d="M48 138 L90 118 L126 124 L164 96 L200 102 L236 70 L272 52" className={styles.line} stroke={`url(#g-${art})`} />
          <circle cx="272" cy="52" r="6" fill="#2ee6d6" className={styles.dot} />
          <rect x="48" y="36" width="70" height="10" rx="5" className={styles.bar} />
        </g>
      )}
      {art === 'migrate' && (
        <g>
          <rect x="24" y="44" width="96" height="92" rx="12" className={styles.panel} />
          <text x="72" y="98" textAnchor="middle" className={styles.label}>.php</text>
          <path d="M136 90 H178" className={styles.line} stroke={`url(#g-${art})`} strokeDasharray="6 6" />
          <path d="M172 82 L184 90 L172 98" className={styles.line} stroke="#2ee6d6" />
          <rect x="200" y="44" width="96" height="92" rx="12" className={styles.panelLit} stroke={`url(#g-${art})`} />
          <g transform="translate(248 90)">
            <g className={styles.atom}>
            <ellipse rx="30" ry="11" className={styles.orbit} />
            <ellipse rx="30" ry="11" transform="rotate(60)" className={styles.orbit} />
            <ellipse rx="30" ry="11" transform="rotate(120)" className={styles.orbit} />
            <circle r="5" fill="#2ee6d6" />
            </g>
          </g>
        </g>
      )}
      {art === 'table' && (
        <g>
          <rect x="30" y="24" width="260" height="132" rx="12" className={styles.panel} />
          <rect x="30" y="24" width="260" height="28" rx="12" className={styles.head} />
          {[0, 1, 2, 3].map((r) => (
            <g key={r}>
              <rect x="48" y={64 + r * 22} width="60" height="8" rx="4" className={styles.bar} />
              <rect x="124" y={64 + r * 22} width="90" height="8" rx="4" className={styles.bar} />
              <rect x="232" y={62 + r * 22} width="40" height="12" rx="6" fill={r === 1 ? `url(#g-${art})` : undefined} className={r === 1 ? undefined : styles.bar} />
            </g>
          ))}
        </g>
      )}
      {art === 'flow' && (
        <g>
          <path d="M70 90 C110 90 110 50 150 50 M70 90 C110 90 110 130 150 130 M190 50 C230 50 230 90 250 90 M190 130 C230 130 230 90 250 90" className={styles.wire} />
          <path d="M70 90 C110 90 110 50 150 50 M190 50 C230 50 230 90 250 90" className={styles.pulse} stroke={`url(#g-${art})`} />
          <rect x="30" y="72" width="40" height="36" rx="10" className={styles.panelLit} stroke={`url(#g-${art})`} />
          <rect x="150" y="34" width="40" height="32" rx="10" className={styles.panelLit} stroke={`url(#g-${art})`} />
          <rect x="150" y="114" width="40" height="32" rx="10" className={styles.panel} />
          <rect x="250" y="72" width="40" height="36" rx="10" className={styles.panel} />
          <circle cx="270" cy="90" r="6" fill="#ffd23f" />
        </g>
      )}
      {art === 'chat' && (
        <g>
          <rect x="40" y="28" width="150" height="34" rx="14" className={styles.panel} />
          <rect x="56" y="41" width="100" height="8" rx="4" className={styles.bar} />
          <rect x="130" y="74" width="150" height="34" rx="14" fill={`url(#g-${art})`} opacity="0.85" />
          <rect x="146" y="87" width="110" height="8" rx="4" fill="#06202a" opacity="0.5" />
          <rect x="40" y="120" width="96" height="34" rx="14" className={styles.panel} />
          {[0, 1, 2].map((i) => <circle key={i} cx={64 + i * 20} cy="137" r="4" className={styles.typing} style={{ animationDelay: `${i * 0.2}s` }} />)}
        </g>
      )}
      {art === 'stock' && (
        <g>
          {[0, 1, 2, 3, 4].map((i) => {
            const h = [56, 84, 40, 104, 70][i];
            return <rect key={i} x={52 + i * 46} y={150 - h} width="30" height={h} rx="6" fill={i === 3 ? `url(#g-${art})` : undefined} className={i === 3 ? styles.grow : styles.panel} />;
          })}
          <line x1="40" x2="290" y1="152" y2="152" className={styles.rule} />
          <circle cx="205" cy="34" r="8" fill="#ffd23f" className={styles.dot} />
        </g>
      )}
    </svg>
  );
}
