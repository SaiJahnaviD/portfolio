import { useEffect, useState } from 'react'
import {
  CERTS, DEFAULT_THEME, EDUCATION, FACTS, JOBS, LINKS, PRACTICE, PRACTICE_NOTES, PROJECTS, SKILLS, SUMMARY,
} from './data.js'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || DEFAULT_THEME
    } catch (e) {
      return DEFAULT_THEME
    }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch (e) {
      /* storage can be unavailable; the theme still works for this visit */
    }
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}

function Nav({ theme, toggleTheme }) {
  return (
    <nav>
      <div className="wrap">
        <a className="logo" href="#top"><i>SJ</i>Sai Jahnavi</a>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#work">Projects</a></li>
          <li><a href="#practice">Engineering</a></li>
          <li><a href="#journey">Experience</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a className="gh" href={LINKS.github} {...ext}>GitHub ↗</a></li>
          <li>
            <button className="tg" type="button" onClick={toggleTheme} aria-label="Switch colour theme" title="Switch colour theme">
              {theme === 'dark' ? '☀' : '☾'}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div>
          <span className="hi"><i></i>Open to remote roles · US Eastern Time</span>
          <h1>
            Hi, I'm Jahnavi. I build <span className="hl">full-stack</span> products and{' '}
            <span className="hl2">data pipelines</span> that ship.
          </h1>
          <p className="lead">
            React front ends, serverless Python back ends and data pipelines on AWS, plus the product ownership that gets them into real users' hands.
          </p>
          <div className="btns">
            <a className="btn p" href="#work">See my projects</a>
            <a className="btn s" href={LINKS.github} {...ext}>GitHub ↗</a>
            <a className="btn" href="#contact">Contact</a>
            {LINKS.resume && <a className="btn" href={LINKS.resume} {...ext}>Resume (PDF)</a>}
          </div>
        </div>
        <div className="art" aria-hidden="true">
          <div className="shape s1"></div>
          <div className="shape s2"></div>
          <div className="shape s3"></div>
          <div className="shape s4"></div>
          <div className="mono">SJD</div>
          <span className="chip c1">React</span>
          <span className="chip c2">AWS</span>
          <span className="chip c3">Python + SQL</span>
        </div>
      </div>
    </header>
  )
}

function Facts() {
  return (
    <section>
      <div className="wrap">
        <div className="facts">
          {FACTS.map((f) => (
            <div key={f.value} className={'fact ' + f.cls}><b>{f.value}</b><span>{f.text}</span></div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <h2>A quick summary</h2>
        <p className="sub">Three short paragraphs on what I'm good at, how I work with my tools, and what I'd bring to your team.</p>
        <div className="ab">
          {SUMMARY.map((s, i) => (
            <div key={s.title} className={'abc ' + s.cls}>
              <div><span className="n">{i + 1}</span><h3>{s.title}</h3></div>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Project({ p, onOpen }) {
  const { live, repo, case: caseLink } = p.links
  return (
    <article className="proj">
      <div className={'pv ' + p.panel}>
        <button className="shot" type="button" onClick={() => onOpen(p)} aria-label={'Enlarge image: ' + p.title}>
          <img src={p.image} alt={p.imageAlt} loading="lazy" />
        </button>
        <div className="cap">UI/UX concept design · click to enlarge</div>
      </div>
      <div className="pi">
        <div className="pl">
          <span className={'pnum ' + p.badge}>{p.number}</span>
          <h3>{p.title}</h3>
          <p>{p.intro}</p>
        </div>
        <div className="pr">
          <ul>{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          {p.owned && (
            <details className="own">
              <summary>What I owned</summary>
              <ul>{p.owned.map(([k, v]) => <li key={k}><b>{k}:</b> {v}</li>)}</ul>
            </details>
          )}
          <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
          <div className="plinks">
            {live && <a className="btn p" href={live} {...ext}>{p.liveLabel}</a>}
            {repo && <a className="btn" href={repo} {...ext}>Repository ↗</a>}
            {caseLink && <a className="btn" href={caseLink} {...ext}>Case study</a>}
          </div>
        </div>
      </div>
    </article>
  )
}

function Projects({ onOpen }) {
  return (
    <section className="sec" id="work">
      <div className="wrap">
        <h2>Featured projects</h2>
        <p className="sub">Three builds that show how I work: real users, real infrastructure, and a product mindset behind every screen.</p>
        {PROJECTS.map((p) => <Project key={p.key} p={p} onOpen={onOpen} />)}
      </div>
    </section>
  )
}

function Practice() {
  return (
    <section className="sec" id="practice">
      <div className="wrap">
        <h2>Engineering and testing practices</h2>
        <p className="sub">How I verify software before real users depend on it, drawn from the RK Digital Printing platform.</p>
        <div className="pg">
          {PRACTICE.map((c) => (
            <div key={c.title} className={'pc ' + c.cls}><span className="k">{c.kicker}</span><h3>{c.title}</h3><p>{c.text}</p></div>
          ))}
        </div>
        {PRACTICE_NOTES.map((n) => (
          <div key={n.label} className={'nx ' + n.cls}><b>{n.label}</b><p>{n.text}</p></div>
        ))}
      </div>
    </section>
  )
}

function Job({ j }) {
  return (
    <div className="job" style={{ '--c': j.dot }}>
      <div className="meta">
        <span className="dot"></span>
        <b>{j.org}</b>
        {j.place && <>{j.place}<br /></>}
        {j.dates}
      </div>
      <div>
        <h3>{j.title}</h3>
        {j.intro && <p>{j.intro}</p>}
        {j.text && <p>{j.text}</p>}
        {j.bullets && <ul>{j.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
        {j.groups && j.groups.map((g) => (
          <div key={g.title} className={'grp ' + g.cls}>
            <h4>{g.title}</h4>
            <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
          </div>
        ))}
      </div>
    </div>
  )
}

function Experience() {
  return (
    <section className="sec" id="journey">
      <div className="wrap">
        <h2>Experience</h2>
        <p className="sub">From data and machine learning to full-stack product ownership on AWS.</p>
        <div className="tl">{JOBS.map((j) => <Job key={j.org + j.dates} j={j} />)}</div>
        <div className="edu">
          {EDUCATION.map((e) => <div key={e.degree}>{e.degree}<small>{e.school}</small></div>)}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="sec" id="skills">
      <div className="wrap">
        <h2>Skills and certifications</h2>
        <p className="sub">The toolkit I use to take a product from idea to production.</p>
        <div className="sk-grid">
          {SKILLS.map((s) => (
            <div key={s.title} className={'skb ' + s.cls}>
              <h3>{s.title}</h3>
              <div className="tags">{s.items.map((i) => <span key={i}>{i}</span>)}</div>
            </div>
          ))}
        </div>
        <div className="certs">{CERTS.map((c) => <span key={c}>{c}</span>)}</div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="box">
          <a className="btn p" href={'mailto:' + LINKS.email}>{LINKS.email}</a>
          <a className="btn" href={LINKS.linkedin} {...ext}>LinkedIn</a>
          <a className="btn" href={LINKS.github} {...ext}>GitHub</a>
        </div>
      </div>
    </section>
  )
}

function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [item, onClose])
  if (!item) return null
  return (
    <div id="lb" onClick={onClose} role="dialog" aria-modal="true" aria-label={item.title}>
      <img src={item.image} alt={item.imageAlt} />
    </div>
  )
}

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const [open, setOpen] = useState(null)
  return (
    <>
      <Nav theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <Facts />
      <About />
      <Projects onOpen={setOpen} />
      <Practice />
      <Experience />
      <Skills />
      <Contact />
      <footer>© {new Date().getFullYear()} Sai Jahnavi Damacharla</footer>
      <Lightbox item={open} onClose={() => setOpen(null)} />
    </>
  )
}
