import { useEffect, useRef, useState } from 'react'
import { profile, about, stats, skills, experience, featured, projects, education, achievements } from './data'

const NAV = ['about', 'experience', 'projects', 'skills', 'contact']

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Starfield() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    const ctx = c.getContext('2d')
    let w, h, raf
    const stars = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() }))
    const resize = () => { w = c.width = innerWidth; h = c.height = innerHeight }
    resize()
    addEventListener('resize', resize)
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        if (!reduce) { s.y += 0.0004 + s.z * 0.0012; if (s.y > 1) { s.y = 0; s.x = Math.random() } }
        ctx.fillStyle = `rgba(160,220,255,${0.2 + s.z * 0.6})`
        ctx.fillRect(s.x * w, s.y * h, 1 + s.z * 1.5, 1 + s.z * 1.5)
      }
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} className="stars" aria-hidden="true" />
}

function Typer({ words }) {
  const [i, setI] = useState(0)
  const [txt, setTxt] = useState('')
  const [del, setDel] = useState(false)
  useEffect(() => {
    const word = words[i % words.length]
    const t = setTimeout(() => {
      if (!del && txt === word) return setDel(true)
      if (del && txt === '') { setDel(false); return setI(i + 1) }
      setTxt(del ? word.slice(0, txt.length - 1) : word.slice(0, txt.length + 1))
    }, !del && txt === word ? 1600 : del ? 40 : 80)
    return () => clearTimeout(t)
  }, [txt, del, i, words])
  return <span className="typer">{txt}<span className="caret">_</span></span>
}

function Section({ id, kicker, title, children }) {
  return (
    <section id={id} className="section">
      <div className="section-head reveal">
        <span className="kicker">{kicker}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  )
}

const ROLES = ['Unity Developer', 'VR Developer', 'Gameplay Programmer', 'C# Engineer']

export default function App() {
  useReveal()
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(scrollY > 20)
    addEventListener('scroll', f)
    return () => removeEventListener('scroll', f)
  }, [])

  return (
    <>
      <Starfield />
      <div className="grid-bg" aria-hidden="true" />

      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a href="#top" className="logo">GK<span>.dev</span></a>
        <nav className={menu ? 'open' : ''}>
          {NAV.map((n) => (
            <a key={n} href={`#${n}`} onClick={() => setMenu(false)}>{n}</a>
          ))}
          <a className="btn btn-sm" href={`mailto:${profile.email}`}>Hire me</a>
        </nav>
        <button className="burger" aria-label="Menu" onClick={() => setMenu(!menu)}>
          <span /><span /><span />
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <span className="status"><i /> {profile.current}</span>
            <h1>Hi, I'm <span className="grad">{profile.name}</span></h1>
            <p className="hero-role"><span className="mono">&gt;</span> <Typer words={ROLES} /></p>
            <p className="lead">{profile.tagline}</p>
            <div className="cta">
              <a className="btn" href="#projects">View my work</a>
              <a className="btn btn-ghost" href={profile.cv} download>Download CV</a>
            </div>
            <div className="socials">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={profile.youtube} target="_blank" rel="noreferrer">YouTube</a>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="cube">
              <div className="f f1" /><div className="f f2" /><div className="f f3" />
              <div className="f f4" /><div className="f f5" /><div className="f f6" />
            </div>
            <pre className="code-card">{`public class Guru : MonoBehaviour
{
    string role = "Unity Developer";
    string[] stack = { "C#", "Unity", "VR" };

    void Update() {
        BuildSomethingFun();
    }
}`}</pre>
          </div>
        </section>

        <Section id="about" kicker="01 // about" title="Who I am">
          <div className="about">
            <div className="about-text reveal">
              {about.map((p, i) => <p key={i}>{p}</p>)}
              <div className="edu">
                {education.map((e) => (
                  <div key={e.degree} className="edu-item">
                    <strong>{e.degree}</strong>
                    <span>{e.school}</span>
                    <span className="mono dim">{e.period}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="stats reveal">
              {stats.map((s) => (
                <div key={s.label} className="stat"><b>{s.value}</b><span>{s.label}</span></div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="experience" kicker="02 // experience" title="Where I've worked">
          <div className="timeline">
            {experience.map((x) => (
              <article key={x.company} className={`job reveal ${x.current ? 'current' : ''}`}>
                <div className="job-head">
                  <div>
                    <h3>{x.role}</h3>
                    <p className="company">{x.company}</p>
                  </div>
                  <span className="period mono">{x.current && <i className="live" />} {x.period}</span>
                </div>
                <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <div className="tags">{x.tags.map((t) => <span key={t}>{t}</span>)}</div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" kicker="03 // projects" title="Games I've built">
          <article className="featured reveal" style={{ '--accent': featured.accent }}>
            <div className="featured-head">
              <div>
                <span className="badge-inline"><i className="live red" /> {featured.status} · Current project</span>
                <h3>{featured.title}</h3>
                <p className="mono dim">{featured.genre} — {featured.platform}</p>
                <p className="featured-role">My role: <b>{featured.role}</b></p>
              </div>
              <div className="metrics">
                {featured.metrics.map((m) => (
                  <div key={m.label}><b>{m.value}</b><span>{m.label}</span></div>
                ))}
              </div>
            </div>
            <p className="featured-desc">{featured.desc}</p>
            <div className="highlights">
              {featured.highlights.map((h) => (
                <div key={h.title} className="hl"><h4>{h.title}</h4><p>{h.text}</p></div>
              ))}
            </div>
            <div className="tags">{featured.tech.map((t) => <span key={t}>{t}</span>)}</div>
          </article>

          <div className="projects">
            {projects.map((p) => (
              <article key={p.title} className="project reveal" style={{ '--accent': p.accent }}>
                <div className="project-art">
                  {p.image
                    ? <img src={import.meta.env.BASE_URL + p.image} alt={`${p.title} screenshot`} loading="lazy" />
                    : <span className="project-initial">{p.title[0]}</span>}
                  {p.status && <span className="badge">{p.status}</span>}
                </div>
                <div className="project-body">
                  <span className="mono dim">{p.platform}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                  <div className="tags">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
                  {p.link
                    ? <a className="project-link" href={p.link} target="_blank" rel="noreferrer">View source →</a>
                    : <span className="project-link muted">Coming soon</span>}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" kicker="04 // skills" title="My toolkit">
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group} className="skill-group reveal">
                <h3>{g.group}</h3>
                <div className="chips">{g.items.map((s) => <span key={s}>{s}</span>)}</div>
              </div>
            ))}
          </div>
          <div className="achievements reveal">
            <h3>Off the clock: competitive gaming</h3>
            <div className="ach-row">
              {achievements.map((a) => (
                <div key={a.title} className="ach">
                  <b>{a.place}</b>
                  <div><strong>{a.title}</strong><span>{a.where}</span></div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="contact" kicker="05 // contact" title="Let's build something">
          <div className="contact reveal">
            <p className="lead">Open to Unity, gameplay and VR roles and collaborations. My inbox is always open.</p>
            <a className="big-mail grad" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="contact-grid">
              <a href={profile.whatsapp} target="_blank" rel="noreferrer"><span>WhatsApp</span>{profile.phone}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span>guruprasathk2002</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><span>GitHub</span>@guruprasath20</a>
              <div><span>Discord</span>{profile.discord}</div>
            </div>
          </div>
        </Section>
      </main>

      <footer><span className="mono">© {new Date().getFullYear()} Guruprasath K · Built with React</span></footer>
    </>
  )
}
