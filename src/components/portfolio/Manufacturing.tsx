import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { manufacturing as m, type Shot } from '@/data/manufacturing';
import Clip from './Clip';

const Media = ({ shot }: { shot: Shot }) =>
  shot.video ? <Clip shot={shot} /> : <img src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" />;

const Manufacturing = () => {
  const [open, setOpen] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const slide = (dir: number) =>
    rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <section id="manufacturing">
      <div className="mfg-top">
        <div className="wrap">
          <div className="copy">
            <h2 className="title">{m.title}</h2>
            <p className="lede">{m.intro}</p>
            <dl>
              {m.facts.map((f) => <div key={f.value}><dt>{f.value}</dt><dd>{f.label}</dd></div>)}
            </dl>
            <button type="button" className="btn" onClick={() => setOpen(true)}>See the workshop gallery</button>
          </div>
          <Clip shot={m.gallery[0]} />
        </div>
      </div>

      <div className="band">
        <div className="wrap">
          <h3 className="areas-head">{m.processTitle}</h3>
          <ol className="steps">
            {m.steps.map((s) => (
              <li key={s.title}>
                <Media shot={s.shot} />
                <h4>{s.title}</h4>
                <p className="soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="outcome">
            {m.results.map((r) => (
              <figure key={r.text}>
                <Media shot={r.shot} />
                <figcaption>{r.text}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="case block max-w-5xl w-[calc(100%-24px)] max-h-[92dvh] overflow-y-auto overflow-x-hidden p-0 border-0 bg-white text-[#11131c]">
          <div className="case-head">
            <DialogTitle asChild><h2>Workshop gallery</h2></DialogTitle>
            <DialogDescription asChild><p className="soft">Winding, welding and finished coils, photographed and filmed on the factory floor.</p></DialogDescription>
          </div>
          <div className="rail-top" style={{ marginTop: 0 }}>
            <span>{m.gallery.length} photos and clips</span>
            <div>
              <button type="button" aria-label="Previous photos" onClick={() => slide(-1)}><ChevronLeft /></button>
              <button type="button" aria-label="Next photos" onClick={() => slide(1)}><ChevronRight /></button>
            </div>
          </div>
          <div ref={rail} tabIndex={0} role="group" aria-label="Workshop photos and clips" className="rail workshop">
            {m.gallery.map((s) => <Media key={s.id} shot={s} />)}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Manufacturing;
