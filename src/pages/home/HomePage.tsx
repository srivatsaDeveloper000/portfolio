import Seo from '@/seo/Seo';
import { PROFILE } from '@/constants/content';
import Hero from './sections/Hero';
import Marquee from '@/components/common/Marquee/Marquee';
import About from './sections/About';
import Experience from './sections/Experience';
import Work from './sections/Work';
import Skills from './sections/Skills';
import Contact from './sections/Contact';

const MARQUEE = ['React.js', 'Next.js', 'TypeScript', 'Redux', 'Tailwind CSS', 'SSR / SSG', 'Socket.io', 'Micro frontends', 'Figma to code'];

export default function HomePage() {
  return (
    <>
      <Seo title={`${PROFILE.name} | Frontend developer`} description={PROFILE.headline} />
      <Hero />
      <Marquee items={MARQUEE} />
      <About />
      <Experience />
      <Work />
      <Skills />
      <Contact />
    </>
  );
}
