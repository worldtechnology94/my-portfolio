import Navigation from '@/components/portfolio/Navigation';
import Hero from '@/components/portfolio/Hero';
import About from '@/components/portfolio/About';
import Research from '@/components/portfolio/Research';
import Projects from '@/components/portfolio/Projects';
import Manufacturing from '@/components/portfolio/Manufacturing';
import Experience from '@/components/portfolio/Experience';
import Education from '@/components/portfolio/Education';
import Contact from '@/components/portfolio/Contact';
import { profile } from '@/data/site';
import { goTo } from '@/lib/scroll';

const Index = () => (
  <div className="site">
    <Navigation />
    <main>
      <Hero />
      <About />
      <Research />
      <Projects />
      <Manufacturing />
      <Experience />
      <Education />
      <Contact />
    </main>
    <footer className="foot">
      <div className="wrap">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <button type="button" className="text-link" onClick={() => goTo('hero')}>Back to top</button>
      </div>
    </footer>
  </div>
);

export default Index;
