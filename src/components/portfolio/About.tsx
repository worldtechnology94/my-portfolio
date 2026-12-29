import { facts, specializations } from '@/data/site';

const About = () => (
  <section id="about" className="band">
    <div className="wrap">
      <div className="about-top">
        <h2 className="title">From running school networks to publishing AI research</h2>
        <p className="lede soft">
          I spent years keeping IT systems running and teaching others to use them in Cameroon. A Master's in
          artificial intelligence then took me to South Korea. I now build intelligent systems with real use in mind:
          clear about how they decide, and practical enough to run on a phone.
        </p>
      </div>
      <dl className="facts">
        {facts.map((f) => (
          <div key={f.value}><dt>{f.value}</dt><dd>{f.label}</dd></div>
        ))}
      </dl>
      <ul className="specs">
        {specializations.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <p className="soft">{s.text}</p>
            <p className="tools">{s.tools.join(', ')}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default About;
