import type { Entry } from '@/data/site';

/** Detailed rows shared by Experience and Education. */
const History = ({ entries }: { entries: Entry[] }) => (
  <div className="entries">
    {entries.map((e) => (
      <article className="entry" id={e.id} key={e.id}>
        <div>
          <p className="when">{e.period}</p>
          <h3>{e.title}</h3>
          <p className="where">{e.place}<br /><span className="soft">{e.location}. {e.kind}.</span></p>
          {e.note && <p className="note">{e.note}</p>}
        </div>
        <div>
          <ul className="points">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="tags">{e.tags.join(', ')}</p>
        </div>
      </article>
    ))}
  </div>
);

export default History;
