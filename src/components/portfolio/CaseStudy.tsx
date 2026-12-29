import { useRef } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { shots, type Project } from '@/data/projects';

const CaseStudy = ({ project, onClose }: { project: Project | null; onClose: () => void }) => {
  const rail = useRef<HTMLDivElement>(null);
  if (!project) return null;

  const images = shots(project.id);
  const isPhone = images[0].height > images[0].width;
  const kind = isPhone ? 'screens' : 'figures';
  const slide = (dir: number) =>
    rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="case block max-w-5xl w-[calc(100%-24px)] max-h-[92dvh] overflow-y-auto overflow-x-hidden p-0 border-0 bg-white text-[#11131c]">
        <div className="case-head">
          <DialogTitle asChild><h2>{project.name}</h2></DialogTitle>
          <DialogDescription asChild><p className="soft">{project.about}</p></DialogDescription>
          {project.links?.map((l) => (
            <a key={l.href} className="btn" href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label} <ExternalLink size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
        {images.length > 1 && (
          <div className="rail-top">
            <span>{images.length} {kind}</span>
            <div>
              <button type="button" aria-label={`Previous ${kind}`} onClick={() => slide(-1)}><ChevronLeft /></button>
              <button type="button" aria-label={`Next ${kind}`} onClick={() => slide(1)}><ChevronRight /></button>
            </div>
          </div>
        )}
        <div ref={rail} tabIndex={0} role="group" aria-label={`${project.name} ${kind}`} className={`rail ${images.length === 1 ? 'single' : isPhone ? 'phones-rail' : 'figures'}`}>
          {images.map((s, i) => (
            <img key={s.src} src={s.src} width={s.width} height={s.height} loading="lazy" alt={`${project.name}, image ${i + 1} of ${images.length}`} />
          ))}
        </div>
        <div className="case-body">
          <div>
            <h3>What it does</h3>
            <dl className="feature-list">
              {project.features.map((f) => <div key={f.title}><dt>{f.title}</dt><dd>{f.text}</dd></div>)}
            </dl>
          </div>
          <div>
            <h3>How it is built</h3>
            <ul className="points">{project.engineering.map((e) => <li key={e}>{e}</li>)}</ul>
            <p className="soft" style={{ marginTop: 18 }}>{project.stack.join(', ')}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CaseStudy;
