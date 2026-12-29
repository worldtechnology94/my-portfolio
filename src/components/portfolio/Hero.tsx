import { Download } from 'lucide-react';
import { media, profile } from '@/data/site';
import { goTo } from '@/lib/scroll';
import PatchField from './PatchField';

const Hero = () => (
  <section id="hero" className="hero">
    <PatchField />
    <div className="wrap">
      <div className="copy">
        <h1><span>Kintoh</span> <span>Allen Nfor</span></h1>
        <p className="role">{profile.role}</p>
        <p className="lede">{profile.intro}</p>
        <div className="actions">
          <button type="button" className="btn heat" onClick={() => goTo('projects')}>View my work</button>
          <a className="btn line" href={profile.cv} target="_blank" rel="noopener noreferrer">
            <Download size={19} aria-hidden="true" /> Download CV
          </a>
        </div>
      </div>
      <img className="portrait" src={media('portrait.webp')} alt="Portrait of Kintoh Allen Nfor" width={1200} height={1200} />
    </div>
  </section>
);

export default Hero;
