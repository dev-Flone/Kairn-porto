import { skills } from '../data/portfolio';
import { Eyebrow } from '../components/ui/Eyebrow';
import { PageIntro } from '../components/ui/PageIntro';

export default function AboutPage() {
  return (
    <div className="container page-shell">
      <PageIntro
        number="02"
        kicker="A LITTLE ABOUT ME"
        title={<>Curious by nature.<br /><span>Developer by choice.</span></>}
        description="I'm Kairn, a developer focused on building reliable, user-friendly web experiences. I enjoy learning how things work and bringing ideas to life through code."
      />
      <section className="about-layout">
        <div className="portrait-card">
          <img
            src="/kairn-headshot.png"
            alt="Kairn smiling in a black shirt against a gray studio backdrop"
          />
          <span className="portrait-note mono">A WORK IN PROGRESS — ALWAYS.</span>
        </div>
        <div className="about-copy">
          <Eyebrow>01 / MY APPROACH</Eyebrow>
          <h2>Build better.<br />Learn continuously.</h2>
          <p>
            I believe good software is a balance of thoughtful engineering and a clear
            understanding of people’s needs. My approach is to stay curious, break down
            problems, and keep improving with every project.
          </p>
          <p>
            Currently, I'm sharpening my fullstack development skills, with a focus on
            the .NET ecosystem, API design, and building responsive interfaces with React.
          </p>
          <div className="principles">
            <div>
              <span className="mono">01</span>
              <b>Stay curious</b>
              <small>Ask questions before jumping to solutions.</small>
            </div>
            <div>
              <span className="mono">02</span>
              <b>Keep it clear</b>
              <small>Prefer simple, maintainable solutions.</small>
            </div>
            <div>
              <span className="mono">03</span>
              <b>Make it useful</b>
              <small>Build with real people and needs in mind.</small>
            </div>
          </div>
        </div>
      </section>
      <section className="about-bottom">
        <div>
          <Eyebrow>02 / CURRENTLY EXPLORING</Eyebrow>
          <h2>My learning<br />toolkit.</h2>
        </div>
        <div className="skill-cloud">
          {skills.map((skill) => <span className="tag tag-large" key={skill}>{skill}</span>)}
        </div>
      </section>
    </div>
  );
}
