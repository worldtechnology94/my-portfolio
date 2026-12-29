import { education, experience } from '@/data/site';
import { goTo } from '@/lib/scroll';
import History from './History';

const FIRST = 2013;
const SPAN = 13;
const rows = [
  ...education.map((e) => ({ ...e, study: true })),
  ...experience.map((e) => ({ ...e, study: false })),
].sort((a, b) => a.start - b.start || a.end - b.end);

const Experience = () => (
  <section id="experience" className="band">
    <div className="wrap">
      <h2 className="title">Teaching, building and studying, often all at once</h2>
      <div className="timeline">
        <div className="years" aria-hidden="true">
          <span />
          <ol>{Array.from({ length: SPAN }, (_, i) => <li key={i}>{FIRST + i}</li>)}</ol>
        </div>
        {rows.map((r) => (
          <button type="button" key={r.id} onClick={() => goTo(r.id)} aria-label={`${r.title}, ${r.period}. Go to details`}>
            <span>{r.study ? r.place.replace('Higher Institute of Technology and Management', 'diploma') : r.title}</span>
            <span className="lane">
              <span
                className={`bar ${r.study ? 'study' : ''}`}
                style={{ left: `${((r.start - FIRST) / SPAN) * 100}%`, width: `${((r.end - r.start) / SPAN) * 100}%` }}
              />
            </span>
          </button>
        ))}
        <p className="key soft"><span><i />Work</span><span><i className="win" />Study</span><span>Shown by calendar year.</span></p>
      </div>
      <History entries={experience} />
    </div>
  </section>
);

export default Experience;
