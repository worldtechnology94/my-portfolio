import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { apps, dashboards, shots, type Project } from '@/data/projects';
import CaseStudy from './CaseStudy';

const Projects = () => {
  const [selected, setSelected] = useState<Project | null>(null);
  const still = useReducedMotion();

  return (
    <section id="projects">
      <div className="band projects-head" style={{ paddingTop: 0 }}>
        <div className="wrap about-top">
          <h2 className="title">Apps designed, built and put on real phones</h2>
          <p className="lede soft">
            Three React Native products: one for eating well, and two built around how people in Cameroon buy, rent,
            sell and hire.
          </p>
        </div>
      </div>

      {apps.map((app, i) => {
        const images = shots(app.id);
        return (
          <article key={app.id} className={`app ${app.id} ${i % 2 ? 'flip' : ''}`}>
            <div className="wrap">
              <div className="copy">
                <h3>{app.name}</h3>
                <p className="tag">{app.tagline}</p>
                <p className="stack">{app.platform}. {app.stack.slice(0, 5).join(', ')}.</p>
                <button type="button" className="btn" onClick={() => setSelected(app)}>
                  Explore {app.name}
                </button>
              </div>
              <div className="phones">
                {app.cover.map((n, k) => (
                  <motion.div
                    key={n}
                    className="phone"
                    initial={still ? false : { y: 90 + k * 50 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 1, delay: k * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
                  >
                    <img src={images[n - 1].src} width={600} height={1299} loading="lazy" alt={`${app.name} app screen`} />
                  </motion.div>
                ))}
              </div>
            </div>
          </article>
        );
      })}

      <div className="band dashboards">
        <div className="wrap">
          <h2 className="title">Dashboards that answer the question</h2>
          <div className="dash-grid">
            {dashboards.map((d) => (
              <article key={d.id}>
                <button type="button" className="shot" onClick={() => setSelected(d)} aria-label={`Open ${d.name}`}>
                  <img src={shots(d.id)[0].src} alt={`${d.name} dashboard`} loading="lazy" />
                </button>
                <h3>{d.name}</h3>
                <p>{d.tagline}</p>
                <button type="button" className="text-link" onClick={() => setSelected(d)}>View details</button>
              </article>
            ))}
          </div>
        </div>
      </div>
      <CaseStudy project={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

export default Projects;
