import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { links, media, paper, researchAreas } from '@/data/site';
import { xai } from '@/data/projects';
import CaseStudy from './CaseStudy';

// Accuracy axis runs from 70% to 100%.
const at = (value: number) => ((value - 70) / 30) * 100;

const Research = () => {
  const [open, setOpen] = useState(false);
  const still = useReducedMotion();

  return (
    <section id="research">
      <div className="band research">
        <div className="wrap">
          <div className="paper-head">
            <h2 className="title">Teaching a phone to recognize dinner, and explain why</h2>
            <div>
              <p className="lede">{paper.title}</p>
              <p className="soft" style={{ marginTop: 10 }}>{paper.venue}</p>
              <div className="actions" style={{ marginTop: 22 }}>
                <a className="btn heat" href={paper.url} target="_blank" rel="noopener noreferrer">
                  Read the paper <ExternalLink size={18} aria-hidden="true" />
                </a>
                <button type="button" className="btn line" onClick={() => setOpen(true)}>See the figures</button>
              </div>
            </div>
          </div>

          <div className="results">
            {paper.results.map((r) => (
              <div className="row" key={r.dataset}>
                <div className="dishes" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <img key={n} src={media(`paper/dish-${r.row * 5 + n}.webp`)} alt="" width={210} height={210} loading="lazy" />
                  ))}
                </div>
                <div className="score">
                  <span>{r.dataset}</span>
                  <div className="track" role="img" aria-label={`Hybrid model ${r.hybrid}%, ViT-B/16 alone ${r.vit}%`}>
                    <motion.div
                      className="gain"
                      style={{ left: `${at(r.vit)}%`, width: `${at(r.hybrid) - at(r.vit)}%` }}
                      initial={still ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.8 }}
                      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
                    />
                    <div className="dot" style={{ left: `${at(r.vit)}%` }}><span>{r.vit.toFixed(1)}</span></div>
                    <div className="dot win" style={{ left: `${at(r.hybrid)}%` }}><span>{r.hybrid.toFixed(1)}%</span></div>
                  </div>
                </div>
              </div>
            ))}
            <p className="key soft">
              <span><i className="win" />Our hybrid, ResNet-50 with ViT-B/16</span>
              <span><i />ViT-B/16 alone</span>
              <span>Top-1 accuracy on five public food datasets. Axis starts at 70%.</span>
            </p>
          </div>

          <div className="explain">
            <div>
              <h3>What the model looked at</h3>
              <p className="soft">
                A nutrition app has to earn trust. LIME outlines the regions behind each answer, and Grad-CAM maps where
                the network's attention fell.
              </p>
            </div>
            <div>
              <div className="strip">
                {[1, 2, 3, 4, 5].map((n) => (
                  <img key={n} src={media(`paper/explain-${n}.webp`)} alt={n < 3 ? 'Dish with LIME regions outlined in yellow' : 'Dish under a Grad-CAM heatmap'} width={367} height={366} loading="lazy" />
                ))}
              </div>
              <div className="strip-labels soft"><span>LIME outlines</span><span>Grad-CAM heatmaps</span></div>
            </div>
          </div>
        </div>
      </div>

      <div className="band">
        <div className="wrap">
          <h2 className="areas-head">Research areas</h2>
          <ul className="areas">
            {researchAreas.map((a) => (
              <li key={a.title}>
                <h3>{a.title} <span className="status">{a.status}</span></h3>
                <p>{a.text}</p>
                <p className="soft">{a.methods}</p>
              </li>
            ))}
          </ul>
          <div className="profiles">
            {links.slice(1).map((l) => (
              <a key={l.label} className="text-link" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
            ))}
          </div>
        </div>
      </div>
      <CaseStudy project={open ? xai : null} onClose={() => setOpen(false)} />
    </section>
  );
};

export default Research;
