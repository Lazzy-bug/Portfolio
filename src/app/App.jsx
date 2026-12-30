import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, ArrowDown, Download, Menu, X } from "lucide-react";
import portrait from "./components/shared/portrait.webp";
import aboutPhoto from "./components/shared/about.webp";
import resume from "./components/shared/Prithviraj_A_Bhori_Resume.pdf";
import { Artifacts } from "./components/Artifacts.jsx";
import * as d from "./data.js";
import { Tilt, Cube, Marquee, Sphere, Progress, Clock, CopyEmail } from "./components/Fx.jsx";
import "../styles/portfolio.css";

const { profile: p } = d;
const ext = { target: "_blank", rel: "noopener noreferrer" };

function useReveal() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const Head = ({ no, label, children }) => (
  <header className="head reveal">
    <span className="eyebrow">{no} — {label}</span>
    <h2>{children}</h2>
  </header>
);

const Tags = ({ list }) => <ul className="tags">{list.map((t) => <li key={t}>{t}</li>)}</ul>;

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="nav">
      <a href="#acropolis" className="logo">{p.first}<i>.</i></a>
      <ul className={open ? "open" : ""}>
        {d.nav.map(([l, id]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)}>{l}</a></li>)}
      </ul>
      <a className="btn solid small" href={`mailto:${p.email}`}>Hire me</a>
      <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
    </nav>
  );
}

export default function App() {
  useReveal();
  return (
    <div className="site">
      <Progress />
      <Nav />

      <section id="acropolis" className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Portfolio · 2026</span>
          <h1>Prithviraj<br />A Bhori<span className="script">portfolio</span></h1>
          <p className="role">{p.role}</p>
          <p className="lead">Dedicated to translating complex design requirements into clean, maintainable code — where ancient symmetry meets modern precision.</p>
          <div className="actions">
            <a className="btn solid" href="#pillars">View my work <ArrowDown size={15} /></a>
            <a className="btn" href={resume} download="Prithviraj_A_Bhori_Resume.pdf">Résumé <Download size={15} /></a>
          </div>
        </div>
        <Tilt className="hero-art" max={14}>
          <span className="orbit" /><span className="orbit two" />
          <div className="arch"><img src={portrait} alt={p.name} /></div>
          <span className="dot" />
          <span className="badge"><b />Available for work</span>
          <span className="quote">“Code with Soul”</span>
          <Cube faces={["React", "JS", "UI/UX", "Node", "CSS", "Figma"]} />
        </Tilt>
        <ul className="stats">
          <li><strong>4</strong>Featured projects</li>
          <li><strong>8.1</strong>B.Tech CGPA</li>
          <li><strong>2</strong>Certifications</li>
          <li><strong>∞</strong>Design passion</li>
        </ul>
      </section>

      <dl className="facts">
        <div><dt>Based</dt><dd>{p.location}</dd></div>
        <div><dt>Focus</dt><dd>React, Tailwind CSS, UI/UX</dd></div>
        <div><dt>Languages</dt><dd>English, Kannada, Hindi</dd></div>
        <div><dt>Open for</dt><dd>Full-time roles & freelance</dd></div>
      </dl>

      <Marquee dark items={["Frontend Engineering", "UI/UX Design", "MERN Stack", "Responsive Web", "Design Systems"]} />

      <section className="wrap">
        <Head no="00" label="At a glance">The dashboard</Head>
        <div className="bento reveal">
          <Tilt className="tile code">
            <div className="lights"><i /><i /><i /></div>
            <pre className="pop">{`const prithvi = {
  role: "Frontend Engineer",
  loves: ["motion", "detail"],
  stack: ["React", "Tailwind"],
  openToWork: true,
};`}</pre>
          </Tilt>
          <Tilt className="tile coral">
            <span>Bengaluru · IST</span>
            <div className="pop"><Clock /></div>
          </Tilt>
          <Tilt className="tile">
            <span>Say hello</span>
            <CopyEmail email={p.email} />
          </Tilt>
          <Tilt className="tile ink">
            <span>Latest training</span>
            <strong className="pop">MERN Stack</strong>
            <span>Pentagon Space · 2025–26</span>
          </Tilt>
          <Tilt className="tile ring">
            <div className="donut pop" style={{ "--p": 81 }}><strong>8.1</strong></div>
            <span>B.Tech CGPA / 10</span>
          </Tilt>
          <Tilt className="tile wide">
            <span>How I work</span>
            <ol className="steps pop">
              {["Wireframe", "Prototype", "Build", "Ship"].map((t, i) => <li key={t}><b>{i + 1}</b>{t}</li>)}
            </ol>
          </Tilt>
        </div>
      </section>

      <section id="about" className="wrap about">
        <div className="reveal">
          <Tilt className="frame" max={16}>
            <img className="pop" src={aboutPhoto} alt="Prithviraj wearing a cap" />
            <span className="sticker pop">Hi, I’m<br />Prithvi!</span>
          </Tilt>
        </div>
        <div>
          <Head no="01" label="About">About me</Head>
          <p className="big reveal">Crafting interfaces where <em>structure meets soul.</em></p>
          <p className="muted reveal">Frontend developer with a B.Tech in Computer Science and Engineering and a strong interest in UI/UX design. I build responsive, accessible and performant interfaces from Figma designs using React, JavaScript and Tailwind CSS, with full-stack experience in Node.js, MongoDB and Django and CI/CD tooling such as Docker, Jenkins and GitLab CI. Seeking a Frontend Developer role.</p>
          <h3 className="label">Strengths</h3>
          <Tags list={d.softSkills} />
        </div>
      </section>

      <section id="pillars" className="wrap">
        <Head no="02" label="Case studies">The work</Head>
        <div className="deck">
          {d.projects.map((x, i) => (
            <article key={x.title} className={`card c${i}`} style={{ "--i": i }}>
              <div>
                <div className="meta"><span>0{i + 1} / 0{d.projects.length}</span><span>{x.sub}</span></div>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
                <ul className="points">{x.points.map((t) => <li key={t}>{t}</li>)}</ul>
                <Tags list={x.stack} />
              </div>
              <Tilt className="stage" max={18}>
                <div className="thumb">
                  <img src={x.image} alt="" loading="lazy" onError={(e) => (e.currentTarget.style.display = "none")} />
                </div>
                <span className="kind pop">{x.kind}</span>
                <span className="num pop">0{i + 1}</span>
              </Tilt>
            </article>
          ))}
        </div>
        <a className="btn center" href={p.github} {...ext}>Explore all on GitHub <ArrowUpRight size={15} /></a>
      </section>

      <section id="foundation" className="wrap">
        <Head no="03" label="Technical mastery">Skills</Head>
        <div className="skills">
          {d.skills.map(([title, list]) => (
            <div key={title} className="reveal">
              <h3>{title}</h3>
              {list.map(([n, v]) => (
                <div className="bar" key={n}>
                  <span>{n}</span><span>{v}%</span>
                  <i><b style={{ "--v": `${v}%` }} /></i>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="globe reveal">
          <div>
            <h3 className="label">Also in the toolkit</h3>
            <p className="big">Drag the globe to <em>explore.</em></p>
            <Tags list={d.moreSkills} />
          </div>
          <Sphere words={[...d.skills.flatMap(([, l]) => l.map(([n]) => n)), ...d.moreSkills.filter((x) => x !== "Figma"), "Figma"]} />
        </div>
      </section>

      <section id="archives" className="wrap">
        <Head no="04" label="Experience & training">Journey</Head>
        <div id="training">
          {d.experience.map((x) => (
            <article className="row reveal" key={x.title}>
              <span className="when">{x.when}</span>
              <div><h3>{x.title}</h3><p className="org">{x.org}</p></div>
              <div><p className="muted">{x.text}</p><Tags list={x.tags} /></div>
            </article>
          ))}
        </div>
        <h3 className="label">Education</h3>
        {d.education.map((x) => (
          <article className="row reveal" key={x.title}>
            <span className="when">{x.when}</span>
            <div><h3>{x.title}</h3><p className="org">{x.org}</p></div>
            <div><p className="score">{x.score}</p>{x.text && <p className="muted">{x.text}</p>}</div>
          </article>
        ))}
        <h3 className="label">Certifications · freeCodeCamp</h3>
        <div className="certs">
          {d.certifications.map(([n, href]) => (
            <a key={n} href={href} {...ext}><span>{n}</span><small>Verify credential <ArrowUpRight size={14} /></small></a>
          ))}
        </div>
      </section>

      <Marquee items={d.moreSkills} />
      <Marquee dark reverse items={d.projects.map((x) => x.title)} />

      <Artifacts />

      <footer id="contact" className="contact">
        <span className="eyebrow">Open to opportunities</span>
        <p className="big">Let’s build something <em>enduring.</em></p>
        <p className="muted">From pixel-perfect interfaces to full-stack architecture — let’s create something that stands the test of time.</p>
        <a className="giant" href={`mailto:${p.email}`}>Get in touch<span /></a>
        <div className="links">
          <a href={`mailto:${p.email}`}><small>Email</small>{p.email}</a>
          <a href={`tel:${p.phone.replace(/\s/g, "")}`}><small>Phone</small>{p.phone}</a>
          <a href={p.github} {...ext}><small>GitHub</small>Lazzy-bug</a>
          <a href={p.linkedin} {...ext}><small>LinkedIn</small>Prithvi Bhori</a>
          <a href={p.figma} {...ext}><small>Figma</small>@lazzybug</a>
          <a href={resume} {...ext}><small>Résumé</small>View PDF</a>
        </div>
        <div className="base">
          <span>© {new Date().getFullYear()} {p.name}</span>
          <Link to="/beyond-code">Beyond Code — new</Link>
          <a href="#acropolis">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
