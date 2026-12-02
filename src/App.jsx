import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import AppNavbar from "./components/Navbar";
import Window from "./components/Window";
import ProjectCard from "./components/ProjectCard";
import RoleTyper from "./components/RoleTyper";
import Gallery from "./components/Gallery";
import JohnLowellImg from "./assets/JohnLowell.jpg";

// Loads every picture inside a folder in src/assets, in filename order.
// To add or remove screenshots, just add or delete files in that folder.
const loadImages = (files) =>
  Object.entries(files)
    .sort(([x], [y]) => x.localeCompare(y, undefined, { numeric: true }))
    .map(([, url]) => url);

const ecoquestImages = loadImages(import.meta.glob("./assets/EcoQuest/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}", { eager: true, query: "?url", import: "default" }));
const aswangImages = loadImages(import.meta.glob("./assets/Aswang Hunter/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}", { eager: true, query: "?url", import: "default" }));
const navigationImages = loadImages(import.meta.glob("./assets/Navigation/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}", { eager: true, query: "?url", import: "default" }));

// Edit the descriptions below. "details" is the longer text shown in the pop-up.
const projectDetails = [
  {
    images: aswangImages,
    title: "Aswang Hunter",
    file: "aswang_hunter.exe",
    description: "A browser horror adventure set in San Gubat, where your choices decide whether you stop a Philippine folklore monster before sunrise.",
    details:
      "San Gubat: The Aswang Hunt is a story game you play in the browser. You enter your name and arrive in a frightened town, then pick what to do at each scene. Every choice leads to a different path, and what you pick up along the way matters: the old healer gives you salt, and an amulet found in a ruined church protects you. Use the right items at the right moment and you can defeat the creature and save the town.",
    tags: ["React", "Vite", "Branching Story", "Filipino Folklore"],
    features: [
      "Branching choices that lead to different scenes and endings",
      "Health bar that tracks how much danger you are in",
      "Inventory for items like Asin (salt) and Agimat (amulet)",
      "A new background image and mood for every scene",
      "Start screen with a name entry and a Play Again button",
    ],
  },
  {
    images: navigationImages,
    title: "StanCart",
    file: "stancart.app",
    description: "A mobile shopping app for K-pop albums that moves smoothly between Home, Cart and Checkout screens.",
    details:
      "This mobile app lets you browse a list of K-pop albums, add the ones you want to a cart, and check out. Each screen has its own header with a back button, so moving between Home, Cart and Checkout feels natural. In the cart you can raise or lower the quantity of each album and see the total update straight away, and pop-up messages confirm each action.",
    tags: ["Mobile App", "Screen Navigation", "Shopping Cart"],
    features: [
      "Product list with album covers, names and prices",
      "Add to Cart button with a success pop-up",
      "Cart screen with plus and minus quantity buttons",
      "Running total that updates as the cart changes",
      "Checkout summary with quantity and price per album",
    ],
  },
];

// While no resume is found, the Resume tile shows as "Coming Soon".
// Finds the PDF you put in src/assets automatically (any file name ending in .pdf).
// Or paste a link here instead, for example a Google Drive link.
const resumeFiles = Object.values(
  import.meta.glob("./assets/*.{pdf,PDF}", { eager: true, query: "?url", import: "default" })
);
const RESUME_URL = resumeFiles[0] || "";

const links = [
  { label: "GitHub", value: "github.com/Lowell2004", href: "https://github.com/Lowell2004", tone: "pink", external: true },
  { label: "Gmail", value: "johnlowellprado24@gmail.com", href: "mailto:johnlowellprado24@gmail.com", tone: "sun" },
  { label: "Resume", value: RESUME_URL ? "Open My Resume" : "Coming Soon", href: RESUME_URL, tone: "mint", external: true },
];

const facts = [
  { label: "Studying", value: "BS Computer Science, De La Salle Lipa (expected June 2027)", tone: "pink" },
  { label: "Focus", value: "Web development, AI/ML, and game development", tone: "sun" },
  { label: "Looking For", value: "Internships in UI design, data analytics, QA, and web development", tone: "sky" },
  { label: "Based In", value: "Laguna, Philippines", tone: "mint" },
];

// Featured project. Edit the text here; link / repo buttons appear once you paste URLs.
const featured = {
  title: "EcoQuest",
  file: "ecoquest.exe",
  description: "A sustainable city simulator where you plan a Philippine barangay one tile at a time, with a friendly coach, Ate Lina, guiding you along.",
  tags: ["Unity 6", "C#", "URP", "Procedural Content Generation", "Rule-Based AI", "Unity Test Framework", "Python (tooling)", "Git"],
  images: ecoquestImages,
  link: "",
  repo: "",
  problem:
    "Architecture and engineering students mostly study zoning and land-use planning from books. They rarely see how one planning choice spreads across a whole city: pollution, energy use, budgets, and who suffers when a typhoon hits.",
  solution:
    "Every level is a struggling Philippine barangay. Players zone lots, juggle budgets and permits, and steer the town through a 12 to 16 year plan while an AI event director sends hazards that match the season and the way the town was built.",
  highlights: [
    { title: "Rule-Based AI Event Director", text: "Each month it weighs the season and the city's layout to set the odds of typhoons, heat waves, fires, earthquakes or eruptions, and it records the reason behind every event." },
    { title: "Seeded Random Events", text: "Events come from a seeded generator, so the same seed and the same actions always give the same run. That makes results repeatable for testing and research." },
    { title: "Automated Testing and a Solver", text: "A solver plays each scenario using only legal moves, backed by 170+ Unity Test Framework tests for formulas, integration and winnability. They caught real gameplay bugs early." },
    { title: "Simulation Systems", text: "A zoning grid with budgets, permits, rising floods, farmland conversion quotas and mixed-use lots. Each scenario adds just one new planning mechanic." },
    { title: "Made for First-Time Players", text: "Valid lots light up while placing, 39 sourced planning terms live in a glossary, and a guided tutorial plus end-of-run debriefs help non-gamers learn by playing." },
    { title: "Research Tooling", text: "A study mode with participant codes and per-run data exported to JSON and CSV, used to analyze how 30 testers played." },
  ],
  results: [
    { value: "+5.2", label: "points gained on a 16-item planning test (8.67 to 13.87, p < .001)" },
    { value: "4.88/5", label: "average user-acceptance rating across 20 items" },
    { value: "30", label: "architecture and engineering undergraduates tested it" },
    { value: "7", label: "scenarios based on real Philippine barangays" },
  ],
  resultsNote: "27 of 30 participants scored higher after playing than before (paired t-test, effect size d = 1.71).",
};


const skillGroups = [
  { group: "Languages", tone: "pink", items: ["Python", "C#", "C++", "JavaScript", "SQL", "R"] },
  { group: "AI / ML", tone: "sun", items: ["PyTorch", "TensorFlow", "scikit-learn", "OpenAI API", "Claude API"] },
  { group: "Data & Tools", tone: "mint", items: ["pandas", "Unity", "Node.js", "Expo / React Native", "React", "Git"] },
];

// Fill these in when you have them. Each certification looks like:
// { title: "Course name", org: "Where you took it", date: "Oct 2026" }
const certifications = [
  { title: "PyTorch Bootcamp", org: "OpenCV University", date: "Oct 2026" },
  { title: "Practical Applications of Machine Learning in MATLAB", org: "Universiti Teknologi PETRONAS, Malaysia", date: "Apr 2026" },
  { title: "Automated Vision in Industry", org: "Universiti Teknologi PETRONAS, Malaysia", date: "Apr 2026" },
  { title: "An Intro to Design Thinking", org: "Universiti Teknologi PETRONAS, Malaysia", date: "Apr 2026" },
  { title: "Introduction to R", org: "DataCamp", date: "Apr 2026" },
  { title: "Elements of AI", org: "University of Helsinki & MinnaLearn · 2 ECTS", date: "Oct 2025" },
];

// Coursework is a simple list of strings, e.g. ["Data Structures & Algorithms", "Software Engineering"]
const coursework = [
  "Artificial Intelligence",
  "Data Science 1 & 2",
  "Data Structures & Algorithms",
  "Algorithms & Complexity",
  "Object-Oriented Programming",
  "Software Engineering",
  "Information Management",
  "Operating Systems",
];


const roles = ["Full Stack Web Developer", "App Builder", "AI/ML Enthusiast", "Game Developer"];

function App() {
  const [modalIndex, setModalIndex] = useState(null);
  const handleClose = () => setModalIndex(null);
  const [showFeatured, setShowFeatured] = useState(false);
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
                <h1>John Lowell Prado</h1>
                <RoleTyper roles={roles} />
                <p className="hero-bio">
                  Computer Science student at De La Salle Lipa, based in Laguna. I enjoy building
                  web apps, games and AI projects, and I'm looking for internships where I can
                  keep learning and ship real work.
                </p>
              </div>
            </Window>
          </div>
        </section>

        <section id="about" className="rt-section">
          <div className="rt-wrap">
            <h2 className="rt-heading">About Me</h2>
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
            <h2 className="rt-heading">Featured Project</h2>
            <Window title={featured.file} tone="pink">
              <div className="win-body featured-grid">
                <Gallery images={featured.images} alt={featured.title} />
                <div>
                  <h3>{featured.title}</h3>
                  <p>{featured.description}</p>
                  {featured.tags.length > 0 && (
                    <ul className="chips">
                      {featured.tags.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  )}
                  <div className="hero-actions" style={{ marginTop: 28 }}>
                    {featured.problem && (
                      <button type="button" className="rt-btn" onClick={() => setShowFeatured(true)}>View Details</button>
                    )}
                    {featured.link && <a className="rt-btn rt-btn--mint" href={featured.link} target="_blank" rel="noreferrer">View Project</a>}
                    {featured.repo && <a className="rt-btn rt-btn--pink" href={featured.repo} target="_blank" rel="noreferrer">View Code</a>}
                  </div>
                </div>
              </div>
            </Window>
          </div>
        </section>

        <section id="projects" className="rt-section">
          <div className="rt-wrap">
            <h2 className="rt-heading">My Projects</h2>
            <div className="project-grid">
              {projectDetails.map((p, idx) => (
                <ProjectCard
                  key={p.title}
                  tone={idx}
                  image={p.images[0]}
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
              <div className="win-body skills-body">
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
                    <h3 className="sub-heading">Certifications &amp; Short Courses</h3>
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
                    <h3 className="sub-heading">Relevant Coursework</h3>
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
            <h2 className="rt-heading">My Links</h2>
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

      <Modal show={showFeatured} onHide={() => setShowFeatured(false)} centered scrollable size="xl" contentClassName="retro-modal">
        <Modal.Header closeButton>
          <Modal.Title>{featured.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="case case-modal">
          <div className="case-gallery">
            <Gallery images={featured.images} alt={featured.title} />
          </div>
                  <div className="case-two">
                    <div>
                      <h3 className="sub-heading">The Problem</h3>
                      <p>{featured.problem}</p>
                    </div>
                    <div>
                      <h3 className="sub-heading">What It Is</h3>
                      <p>{featured.solution}</p>
                    </div>
                  </div>

                  <h3 className="sub-heading">Highlights</h3>
                  <div className="highlight-grid">
                    {featured.highlights.map((h, i) => (
                      <div className="highlight" key={h.title} style={{ "--c": `var(--${["pink", "sun", "mint", "sky"][i % 4]})` }}>
                        <span className="highlight-num">{String(i + 1).padStart(2, "0")}</span>
                        <h4>{h.title}</h4>
                        <p>{h.text}</p>
                      </div>
                    ))}
                  </div>

                  <h3 className="sub-heading">Test Results</h3>
                  <div className="stat-grid">
                    {featured.results.map((r, i) => (
                      <div className="stat" key={r.value} style={{ "--c": `var(--${["pink", "sun", "mint", "sky"][i % 4]})` }}>
                        <strong>{r.value}</strong>
                        <span>{r.label}</span>
                      </div>
                    ))}
                  </div>
                  <p className="stat-note">{featured.resultsNote}</p>
        </Modal.Body>
        <Modal.Footer>
          <button type="button" className="rt-btn rt-btn--pink" onClick={() => setShowFeatured(false)}>Close</button>
        </Modal.Footer>
      </Modal>

      <Modal show={current !== null} onHide={handleClose} centered size="lg" contentClassName="retro-modal">
        {current && (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{current.title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Gallery images={current.images} alt={current.title} />
              <p style={{ margin: "20px 0 0" }}>{current.details}</p>
              {current.tags && current.tags.length > 0 && (
                <ul className="chips">
                  {current.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              )}
              {current.features && current.features.length > 0 && (
                <>
                  <h3 className="sub-heading" style={{ margin: "24px 0 12px" }}>Features</h3>
                  <ul className="course-list">
                    {current.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                </>
              )}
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