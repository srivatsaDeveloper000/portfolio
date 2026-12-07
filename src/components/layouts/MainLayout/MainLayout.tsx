import { Outlet } from 'react-router-dom';
import Header from '@/components/layouts/Header/Header';
import Footer from '@/components/layouts/Footer/Footer';
import GlowCursor from '@/components/common/GlowCursor/GlowCursor';

export default function MainLayout() {
  return (
    <>
      <GlowCursor />
      <Header />
      <main id="top" style={{ position: 'relative', zIndex: 1 }}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
