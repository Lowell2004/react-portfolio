import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import { RecipenestImg, StudentCourseImg } from "./components/Card";
import AppNavbar from "./components/Navbar";
import Window from "./components/Window";
import ProjectCard from "./components/ProjectCard";
import TypeWriter from "./components/TypeWriter";
import JohnLowellImg from "./assets/JohnLowell.jpg";

const projectDetails = [
  {
    image: RecipenestImg,
    title: "Recipenest",
    file: "recipenest.app",
    description: "A recipe management app for storing and sharing your favorite recipes.",
    details: "Recipenest lets you organize, search, and share your favorite recipes. Features include ingredient management, step-by-step instructions, and community sharing.",
  },
  {
    image: StudentCourseImg,
    title: "Student Course Management System",
    file: "course_system.exe",
    description: "A web app for managing student courses, grades, and schedules.",
    details: "This system allows students and faculty to manage courses, track grades, and organize schedules efficiently. Includes notifications and analytics.",
  },
];

// Add your resume link here (a URL, or a file in the public folder like "/resume.pdf").
// While it is empty, the Resume tile shows as "coming soon".
const RESUME_URL = "";

const links = [
  { label: "GitHub", value: "github.com/Lowell2004", href: "https://github.com/Lowell2004", tone: "pink", external: true },
  { label: "Gmail", value: "johnlowellprado24@gmail.com", href: "mailto:johnlowellprado24@gmail.com", tone: "sun" },
  { label: "Resume", value: RESUME_URL ? "Open my resume" : "Coming soon", href: RESUME_URL, tone: "mint", external: true },
];

const facts = [
  { label: "Studying", value: "BS Computer Science, De La Salle Lipa (expected June 2027)", tone: "pink" },
  { label: "Focus", value: "Web development, AI/ML, and game development", tone: "sun" },
  { label: "Based in", value: "Laguna, Philippines", tone: "mint" },
];

// Your thesis: edit this object when you have the details.
// image: import a screenshot at the top (e.g. import ThesisImg from "./assets/Thesis.png") and set image: ThesisImg
// link / repo: paste URLs and the buttons will appear automatically.
const thesis = {
  title: "Thesis coming soon",
  description: "I'm currently working on my thesis. The title, description and demo will be posted here.",
  tags: [],
  image: null,
  link: "",
  repo: "",
};

const skillGroups = [
  { group: "Languages", tone: "pink", items: ["JavaScript", "HTML", "CSS", "Python"] },
  { group: "AI / ML", tone: "sun", items: ["Python"] },
  { group: "Tools & frameworks", tone: "mint", items: ["React", "Bootstrap", "Vite", "Unity", "Git", "GitHub"] },
];

// Fill these in when you have them. Each certification looks like:
// { title: "Course name", org: "Where you took it", date: "Oct 2026" }
const certifications = [];

// Coursework is a simple list of strings, e.g. ["Data Structures & Algorithms", "Software Engineering"]
const coursework = [];


const roles = ["Full stack web developer", "App builder", "AI/ML enthusiast", "Game developer"];

function App() {
  const [modalIndex, setModalIndex] = useState(null);
  const handleClose = () => setModalIndex(null);
  const current = modalIndex !== null ? projectDetails[modalIndex] : null;

  return (
    <div>
      <AppNavbar />

      <main>
        <section id="hero" className="hero">
          <span className="shape shape-1" aria-hidden="true" />
          <span className="shape shape-2" aria-hidden="true" />
          <span className="shape shape-3" aria-hidden="true" />
          <div className="rt-wrap" style={{ width: "100%" }}>
            <Window title="welcome.exe">
              <div className="win-body">
                <h1 aria-label="John Lowell Prado"><Typewriter text="John Lowell Prado" /></h1>
                <ul className="chips roles">
                  {roles.map((r) => <li key={r}>{r}</li>)}
                </ul>
                <div className="hero-actions">
                  <a className="rt-btn" href="#projects">See my projects</a>
                  <a className="rt-btn rt-btn--mint" href="#links">My links</a>
                </div>
              </div>
            </Window>
          </div>
        </section>

        <section id="about" className="rt-section">
          <div className="rt-wrap">
            <h2 className="rt-heading">About me</h2>
            <Window title="about_me.txt" tone="yellow">
              <div className="win-body about-grid">
                <figure className="photo" style={{ margin: 0 }}>
                  <img src={JohnLowellImg} alt="John Lowell" />
                  <figcaption>John Lowell Prado</figcaption>
                </figure>
                <dl className="facts">
                  {facts.map((f) => (
                    <div className="facts-row" key={f.label}>
                      <dt style={{ "--c": `var(--${f.tone})` }}>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Window>
          </div>
        </section>

        <section id="featured" className="rt-section">
          <div className="rt-wrap">
            <h2 className="rt-heading">Featured project</h2>
            <Window title="thesis.pdf" tone="pink">
              <div className="win-body featured-grid">
                <div className="featured-img">
                  {thesis.image ? (
                    <img src={thesis.image} alt={`Screenshot of ${thesis.title}`} />
                  ) : (
                    <span>Screenshot coming soon</span>
                  )}
                </div>
                <div>
                  <h3>{thesis.title}</h3>
                  <p>{thesis.description}</p>
                  {thesis.tags.length > 0 && (
                    <ul className="chips">
                      {thesis.tags.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  )}
                  {(thesis.link || thesis.repo) && (
                    <div className="hero-actions" style={{ marginTop: 24 }}>
                      {thesis.link && <a className="rt-btn" href={thesis.link} target="_blank" rel="noreferrer">View project</a>}
                      {thesis.repo && <a className="rt-btn rt-btn--mint" href={thesis.repo} target="_blank" rel="noreferrer">View code</a>}
                    </div>
                  )}
                </div>
              </div>
            </Window>
          </div>
        </section>

        <section id="projects" className="rt-section">
          <div className="rt-wrap">
            <h2 className="rt-heading">My projects</h2>
            <div className="project-grid">
              {projectDetails.map((p, idx) => (
                <ProjectCard
                  key={p.title}
                  tone={idx}
                  image={p.image}
                  title={p.title}
                  file={p.file}
                  description={p.description}
                  onViewDetails={() => setModalIndex(idx)}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="rt-section">
          <div className="rt-wrap">
            <h2 className="rt-heading">Skills</h2>
            <Window title="skills.exe" tone="yellow">
              <div className="win-body">
                <div className="skill-cards">
                  {skillGroups.map((g) => (
                    <div key={g.group} className="skill-card" style={{ "--c": `var(--${g.tone})` }}>
                      <h3>{g.group}</h3>
                      <ul className="chips">
                        {g.items.map((i) => <li key={i}>{i}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="skills-lower">
                  <div>
                    <h3 className="sub-heading">Certifications &amp; short courses</h3>
                    {certifications.length > 0 ? (
                      <ul className="cert-list">
                        {certifications.map((c) => (
                          <li key={c.title}>
                            <div>
                              <strong>{c.title}</strong>
                              <span>{c.org}</span>
                            </div>
                            <time>{c.date}</time>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="empty-note">Certifications coming soon.</p>
                    )}
                  </div>
                  <div>
                    <h3 className="sub-heading">Relevant coursework</h3>
                    {coursework.length > 0 ? (
                      <ul className="course-list">
                        {coursework.map((c) => <li key={c}>{c}</li>)}
                      </ul>
                    ) : (
                      <p className="empty-note">Coursework coming soon.</p>
                    )}
                  </div>
                </div>
              </div>
            </Window>
          </div>
        </section>

        <section id="links" className="rt-section">
          <div className="rt-wrap">
            <h2 className="rt-heading">My links</h2>
            <Window title="links.exe" tone="mint">
              <div className="win-body link-grid">
                {links.map((l) =>
                  l.href ? (
                    <a
                      key={l.label}
                      className={`link-tile link-tile--${l.tone}`}
                      href={l.href}
                      {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    >
                      <strong>{l.label}</strong>
                      <span>{l.value}</span>
                    </a>
                  ) : (
                    <div key={l.label} className="link-tile link-tile--off" aria-disabled="true">
                      <strong>{l.label}</strong>
                      <span>{l.value}</span>
                    </div>
                  )
                )}
              </div>
            </Window>
          </div>
        </section>
      </main>

      <footer className="rt-footer">© {new Date().getFullYear()} John Lowell Prado. Built with React.</footer>

      <Modal show={current !== null} onHide={handleClose} centered contentClassName="retro-modal">
        {current && (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{current.title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <img src={current.image} alt={current.title} />
              <p style={{ margin: 0 }}>{current.details}</p>
            </Modal.Body>
            <Modal.Footer>
              <button type="button" className="rt-btn rt-btn--pink" onClick={handleClose}>Close</button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </div>
  );
}

export default App;