import { Link } from 'react-router-dom';
import Seo from '@/seo/Seo';
import styles from './ErrorPage.module.scss';

export default function ErrorPage() {
  return (
    <section className={styles.page}>
      <Seo title="Page not found" description="This page does not exist." />
      <p className={styles.code}>404</p>
      <h1>This page does not exist</h1>
      <p>The link may be old or mistyped.</p>
      <Link className={styles.home} to="/">Go to the home page</Link>
    </section>
  );
}
