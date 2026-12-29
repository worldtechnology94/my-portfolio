import { education } from '@/data/site';
import History from './History';

const Education = () => (
  <section id="education" className="band" style={{ paddingTop: 0 }}>
    <div className="wrap">
      <h2 className="title">Education in two countries and three languages</h2>
      <History entries={education} />
    </div>
  </section>
);

export default Education;
