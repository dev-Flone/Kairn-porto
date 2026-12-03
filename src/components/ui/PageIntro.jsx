import { Eyebrow } from './Eyebrow';

export function PageIntro({ number, kicker, title, description, children }) {
  return (
    <section className="page-intro">
      <div className="intro-meta"><Eyebrow>{kicker}</Eyebrow><span className="mono">{number} / 05</span></div>
      <h1>{title}</h1>
      <div className="intro-bottom"><p>{description}</p>{children}</div>
    </section>
  );
}
