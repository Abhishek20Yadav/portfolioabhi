import { useState } from "react";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  Braces,
  BriefcaseBusiness,
  Check,
  Code2,
  Database,
  Download,
  ExternalLink,
  Github,
  Layers3,
  Linkedin,
  MapPin,
  Menu,
  Monitor,
  Server,
  Sparkles,
  Terminal,
  GraduationCap,
  X,
} from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/work", label: "My Work" },
  { to: "/contact", label: "Contact" },
];

const stack = [
  {
    name: "MongoDB",
    category: "Database",
    icon: Database,
    tone: "green",
    desc: "Document modeling, CRUD, and flexible data design.",
  },
  {
    name: "Express.js",
    category: "Backend",
    icon: Server,
    tone: "slate",
    desc: "REST APIs, middleware, and clean server routing.",
  },
  {
    name: "React",
    category: "Frontend",
    icon: Atom,
    tone: "cyan",
    desc: "Reusable interfaces, component design, and state.",
  },
  {
    name: "Node.js",
    category: "Runtime",
    icon: Terminal,
    tone: "lime",
    desc: "JavaScript runtime for server side applications.",
  },
];

const projects = [
  {
    number: "01",
    name: "FocusFlow",
    type: "AI productivity planner",
    accent: "blue",
    text: "A client server planner that turns goals into actionable tasks, with Today and Planner views and an AI powered workflow.",
    tags: ["React", "Node.js", "Express", "Gemini AI"],
    href: "https://focus-flow-ai-productivity-planner.vercel.app/",
    visual: "focus",
  },
  {
    number: "02",
    name: "Khushi Jewellers",
    type: "MERN e-commerce platform",
    accent: "amber",
    text: "A full stack jewellery storefront with product browsing, customer accounts, cart and order flows, plus a protected admin dashboard for catalogue and inventory management.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    href: "https://client-g3jj.vercel.app/",
    visual: "jewellery",
  },
  {
    number: "03",
    name: "Musistry",
    type: "MERN music discovery app",
    accent: "violet",
    text: "A mood-first music discovery app for Hindi, English, Bhojpuri, Punjabi, and Tamil tracks, with mood filters and a throwback collection.",
    tags: ["React", "Express", "MongoDB", "YouTube Player"],
    href: "https://musistry.vercel.app/",
    visual: "musistry",
  },
  {
    number: "04",
    name: "MediMate",
    type: "Healthcare web experience",
    accent: "green",
    text: "A responsive healthcare interface with clear service discovery, useful health information, and simple navigation.",
    tags: ["HTML", "CSS", "JavaScript"],
    href: "https://abhishek20yadav.github.io/medimate/",
    visual: "medical",
  },
  {
    number: "05",
    name: "Jarvis",
    type: "AI desktop assistant",
    accent: "amber",
    text: "A voice activated desktop assistant that handles everyday actions and answers requests using speech recognition and the OpenAI API.",
    tags: ["Python", "OpenAI API", "Speech Recognition"],
    href: "",
    visual: "jarvis",
  },
];

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  return (
    <header className="site-header">
      <div className="header-inner mx-auto flex h-full w-full items-center justify-between">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">
            AY<span>.</span>
          </span>
          <span className="brand-copy">
            ABHISHEK YADAV<small>FULL STACK DEVELOPER</small>
          </span>
        </NavLink>
        <button
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "nav-links nav-open" : "nav-links"}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `nav-link ${isActive ? "nav-active" : ""}`
              }
            >
              {link.label}
              {location.pathname === link.to && <span className="nav-dot" />}
            </NavLink>
          ))}
          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className="nav-cta"
          >
            Let’s talk <ArrowUpRight size={15} />
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} Abhishek Yadav</span>
      <span>
        Designed & built with <b>React</b> and <b>Tailwind CSS</b>
      </span>
      <a href="mailto:ay0180310@gmail.com">
        Say hello <ArrowUpRight size={14} />
      </a>
    </footer>
  );
}

function Shell({ children, wide = false }) {
  return (
    <>
      <Header />
      <main className={`page-wrap mx-auto w-full ${wide ? "wide" : ""}`}>
        {children}
      </main>
      <Footer />
    </>
  );
}
function Eyebrow({ children }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-line" />
      {children}
    </div>
  );
}
function SectionHeading({ kicker, title, detail }) {
  return (
    <div className="section-heading">
      <Eyebrow>{kicker}</Eyebrow>
      <h1>{title}</h1>
      {detail && <p>{detail}</p>}
    </div>
  );
}

function Home() {
  return (
    <Shell wide>
      <section className="hero">
        <div className="hero-copy">
          <Eyebrow>AVAILABLE FOR OPPORTUNITIES</Eyebrow>
          <h1>
            Building for the web,
            <br />
            <span>from end to end.</span>
          </h1>
          <p className="hero-lede">
            I’m Abhishek, a <strong>MERN stack developer</strong> who enjoys
            turning thoughtful ideas into fast, useful web experiences.
          </p>
          <div className="hero-actions">
            <NavLink className="button button-primary" to="/work">
              Explore my work <ArrowRight size={16} />
            </NavLink>
            <a
              className="button button-quiet"
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              download="Abhishek-Yadav-Resume.pdf"
            >
              Resume <Download size={15} />
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <span className="status-pulse" /> Based in Raebareli, India
            </span>
            <span className="meta-sep">/</span>
            <span>Open to work</span>
          </div>
          <NavLink to="/work#problem-solving" className="leetcode-highlight">
            <span className="leetcode-count">300+</span>
            <span>
              <b>LeetCode problems solved</b>
              <small>C++ · Data structures & algorithms</small>
            </span>
            <ArrowUpRight size={15} />
          </NavLink>
        </div>
        <div className="hero-art">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-glow" />
          <div className="code-window">
            <div className="window-bar">
              <div className="window-dots">
                <i />
                <i />
                <i />
              </div>
              <span>developer.js</span>
              <span className="window-menu">•••</span>
            </div>
            <div className="code-lines">
              <p>
                <i>01</i>
                <span>
                  <b className="token-violet">const</b> developer = {"{"}
                </span>
              </p>
              <p>
                <i>02</i>
                <span>
                  &nbsp; name: <b className="token-green">'Abhishek'</b>,
                </span>
              </p>
              <p>
                <i>03</i>
                <span>
                  &nbsp; role: <b className="token-green">'MERN Developer'</b>,
                </span>
              </p>
              <p>
                <i>04</i>
                <span>&nbsp; stack: [</span>
              </p>
              <p>
                <i>05</i>
                <span>
                  &nbsp;&nbsp; <b className="token-blue">'MongoDB'</b>,{" "}
                  <b className="token-blue">'Express'</b>,
                </span>
              </p>
              <p>
                <i>06</i>
                <span>
                  &nbsp;&nbsp; <b className="token-blue">'React'</b>,{" "}
                  <b className="token-blue">'Node.js'</b>
                </span>
              </p>
              <p>
                <i>07</i>
                <span>&nbsp; ],</span>
              </p>
              <p>
                <i>08</i>
                <span>
                  &nbsp; building: <b className="token-green">true</b>
                </span>
              </p>
              <p>
                <i>09</i>
                <span>{"}"}</span>
              </p>
            </div>
          </div>
          <div className="float-chip chip-top">
            <span className="chip-symbol">&lt;/&gt;</span>
            <span>Full stack mindset</span>
          </div>
          <div className="float-chip chip-bottom">
            <span className="chip-spark">
              <Sparkles size={15} />
            </span>
            <span>Curious by default</span>
          </div>
          <span className="art-label">FIG. 01 — MY WORKSPACE</span>
        </div>
      </section>
      <section className="home-stack">
        <div className="stack-intro">
          <Eyebrow>THE MERN STACK</Eyebrow>
          <p>
            One JavaScript language. Four powerful technologies. A complete
            product pipeline.
          </p>
          <NavLink to="/skills" className="text-link">
            Explore my skills <ArrowRight size={15} />
          </NavLink>
        </div>
        <div className="stack-strip">
          {stack.map(({ name, icon: Icon, tone }) => (
            <div className="stack-pill" key={name}>
              <span className={`stack-icon ${tone}`}>
                <Icon size={18} />
              </span>
              {name}
            </div>
          ))}
        </div>
      </section>
      <section className="home-bottom">
        <div>
          <Eyebrow>A LITTLE ABOUT ME</Eyebrow>
          <h2>
            Make it work.
            <br />
            <span>Make it feel right.</span>
          </h2>
        </div>
        <div>
          <p>
            I’m a Computer Science student who likes understanding the whole
            picture: how data is shaped, how APIs connect, and how an interface
            makes a product feel simple.
          </p>
          <NavLink to="/about" className="text-link">
            More about me <ArrowRight size={15} />
          </NavLink>
        </div>
      </section>
    </Shell>
  );
}

function About() {
  return (
    <Shell>
      <SectionHeading
        kicker="A BIT ABOUT ME"
        title={
          <>
            The person behind
            <br />
            <span>the keyboard.</span>
          </>
        }
        detail="A curious builder who enjoys connecting the dots across the full web stack."
      />
      <div className="about-layout">
        <div className="about-photo">
          <img
            src={`${import.meta.env.BASE_URL}mypic.jpg`}
            alt="Abhishek Yadav"
          />
          <span className="photo-caption">
            ABHISHEK YADAV <i>·</i> DEVELOPER
          </span>
        </div>
        <div className="about-copy">
          <h2>Hi, I’m Abhishek.</h2>
          <p>
            I’m a Computer Science student at ABESEC Ghaziabad, graduating in
            2027, and I’m focused on growing into a well rounded MERN stack
            developer.
          </p>
          <p>
            I like building products that solve practical problems. My work
            spans interface development, server side fundamentals, API
            integration, and experimenting with AI powered features.
          </p>
          <p>
            I’m always learning, iterating, and looking for the next interesting
            problem to make a little easier for someone.
          </p>
          <div className="about-facts">
            <div>
              <span>01</span>
              <p>
                Full stack
                <br />
                curiosity
              </p>
            </div>
            <div>
              <span>02</span>
              <p>
                Practical
                <br />
                problem solving
              </p>
            </div>
            <div>
              <span>03</span>
              <p>
                Always
                <br />
                learning
              </p>
            </div>
          </div>
          <NavLink to="/contact" className="button button-primary">
            Get in touch <ArrowUpRight size={15} />
          </NavLink>
        </div>
      </div>
      <div className="about-education">
        <div className="about-education-icon">
          <GraduationCap size={19} />
        </div>
        <div className="about-education-copy">
          <span>EDUCATION</span>
          <h3>B.Tech · Computer Science & Engineering</h3>
          <p>ABESEC Ghaziabad · 2023–2027</p>
        </div>
        <a
          className="text-link"
          href={`${import.meta.env.BASE_URL}dsa-certificate.pdf`}
          target="_blank"
          rel="noreferrer"
        >
          DSA certificate <ArrowUpRight size={14} />
        </a>
      </div>
    </Shell>
  );
}

function Skills() {
  const groups = [
    {
      name: "Frontend",
      icon: Monitor,
      items: ["React", "JavaScript", "HTML5", "CSS3", "TypeScript"],
    },
    {
      name: "Backend",
      icon: Server,
      items: ["Node.js", "Express.js", "REST APIs", "API integration"],
    },
    {
      name: "Database",
      icon: Database,
      items: ["MongoDB", "SQL", "Data modeling", "CRUD operations"],
    },
    {
      name: "C++ & DSA",
      icon: Code2,
      items: ["C++", "Data structures", "Algorithms", "LeetCode"],
    },
    {
      name: "Tools & workflow",
      icon: Braces,
      items: [
        "Git",
        "GitHub",
        "Vercel",
        "Render",
        "Responsive design",
        "Problem solving",
      ],
    },
  ];
  return (
    <Shell>
      <SectionHeading
        kicker="WHAT I WORK WITH"
        title={
          <>
            Tools for the
            <br />
            <span>whole stack.</span>
          </>
        }
        detail="The technologies I use to build, connect, and refine web applications."
      />
      <div className="mern-banner">
        <div className="mern-banner-icon">
          <Layers3 size={23} />
        </div>
        <div>
          <span>CORE SPECIALTY</span>
          <h2>MERN stack development</h2>
          <p>MongoDB · Express.js · React · Node.js</p>
        </div>
        <span className="mern-banner-mark">MERN</span>
      </div>
      <div className="skill-grid">
        {groups.map(({ name, icon: Icon, items }, i) => (
          <article className="skill-card" key={name}>
            <div className="skill-card-top">
              <span className="skill-number">0{i + 1}</span>
              <Icon size={20} />
            </div>
            <h3>{name}</h3>
            <div className="skill-tags">
              {items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
      <p className="honest-note">
        <Sparkles size={15} /> I’m continuing to deepen my backend and database
        experience through hands-on projects.
      </p>
    </Shell>
  );
}

function ProjectCard({ project }) {
  const contents = (
    <>
      <div className={`project-visual ${project.visual}`}>
        <div className="visual-grid" />
        <div className="visual-mark">{project.name[0]}.</div>
        <span className="visual-index">PROJECT / {project.number}</span>
        <span className="visual-arrow">
          {project.href ? (
            <ExternalLink size={17} />
          ) : (
            <ArrowUpRight size={17} />
          )}
        </span>
      </div>
      <div className="project-body">
        <div className="project-kicker">
          {project.type}
          <span>{project.number}</span>
        </div>
        <h2>{project.name}</h2>
        <p>{project.text}</p>
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </>
  );
  return project.href ? (
    <a
      className="project-card"
      href={project.href}
      target="_blank"
      rel="noreferrer"
    >
      {contents}
    </a>
  ) : (
    <article className="project-card project-static">{contents}</article>
  );
}

function Work() {
  const profiles = [
    {
      name: "LeetCode",
      handle: "TechEverywhere",
      detail: "300+ solved",
      href: "https://leetcode.com/u/TechEverywhere/",
      mark: "LC",
      tone: "leetcode",
    },
    {
      name: "CodeChef",
      handle: "abhi_yadav8303",
      detail: "Profile",
      href: "https://www.codechef.com/users/abhi_yadav8303",
      mark: "CC",
      tone: "codechef",
    },
    {
      name: "HackerRank",
      handle: "ay0180310",
      detail: "Profile",
      href: "https://www.hackerrank.com/profile/ay0180310",
      mark: "HR",
      tone: "hackerrank",
    },
  ];
  return (
    <Shell wide>
      <SectionHeading
        kicker="SELECTED WORK"
        title={
          <>
            Projects &amp;
            <br />
            <span>problem solving.</span>
          </>
        }
        detail="Things I build and the coding practice that sharpens how I build them."
      />
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.number} project={project} />
        ))}
      </div>
      <div className="project-note">
        <Github size={19} />
        <p>Want to see more of my work?</p>
        <a
          href="https://github.com/Abhishek20Yadav"
          target="_blank"
          rel="noreferrer"
          className="text-link"
        >
          Visit my GitHub <ArrowUpRight size={15} />
        </a>
      </div>
      <section className="work-dsa" id="problem-solving">
        <div className="work-dsa-heading">
          <div>
            <Eyebrow>C++ · DSA</Eyebrow>
            <h2>Problem solving</h2>
          </div>
          <strong>
            300+ <span>LeetCode solved</span>
          </strong>
        </div>
        <div className="work-dsa-profiles">
          {profiles.map((profile) => (
            <a
              className="work-profile"
              href={profile.href}
              target="_blank"
              rel="noreferrer"
              key={profile.name}
            >
              <span className={`leetcode-logo ${profile.tone}`}>
                {profile.mark}
              </span>
              <span>
                <b>{profile.name}</b>
                <small>
                  {profile.handle} · {profile.detail}
                </small>
              </span>
              <ExternalLink size={15} />
            </a>
          ))}
        </div>
      </section>
    </Shell>
  );
}
function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("ay0180310@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:ay0180310@gmail.com";
    }
  }
  function updateForm(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setStatus(null);
  }
  async function submitMessage(event) {
    event.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "4536323c-11af-4fdd-b33b-b491ddec9c3a",
          subject: "Portfolio contact message",
          ...form,
        }),
      });
      const data = await response.json();
      if (!data.success)
        throw new Error(data.message || "Could not send your message.");
      setStatus({
        type: "success",
        message: "Thanks! Your message has been sent.",
      });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message ||
          "Could not connect to the server. Please email me directly.",
      });
    } finally {
      setSending(false);
    }
  }
  return (
    <Shell>
      <SectionHeading
        kicker="SAY HELLO"
        title={
          <>
            Have a good idea?
            <br />
            <span>Let’s talk.</span>
          </>
        }
        detail="Looking for a curious developer or want to talk about a project? My inbox is open."
      />
      <div className="contact-layout">
        <div className="contact-main">
          <span className="contact-overline">THE BEST WAY TO REACH ME</span>
          <a className="contact-email" href="mailto:ay0180310@gmail.com">
            ay0180310@gmail.com <ArrowUpRight size={20} />
          </a>
          <button className="copy-button" onClick={copyEmail}>
            {copied ? <Check size={14} /> : <Braces size={14} />}{" "}
            {copied ? "Email copied" : "Copy email address"}
          </button>
          <div className="contact-detail">
            <MapPin size={17} />
            <span>Raebareli, Uttar Pradesh, India</span>
          </div>
          <div className="contact-detail">
            <BriefcaseBusiness size={17} />
            <span>Open to internships and opportunities</span>
          </div>
          <form className="contact-form" onSubmit={submitMessage}>
            <h3>Send a message</h3>
            <label>
              Name
              <input
                name="name"
                autoComplete="name"
                minLength="2"
                maxLength="80"
                required
                value={form.name}
                onChange={updateForm}
                placeholder="Your name"
              />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                maxLength="254"
                required
                value={form.email}
                onChange={updateForm}
                placeholder="you@example.com"
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                minLength="10"
                maxLength="3000"
                required
                value={form.message}
                onChange={updateForm}
                placeholder="What would you like to build?"
                rows="4"
              />
            </label>
            <button
              className="button button-primary"
              type="submit"
              disabled={sending}
            >
              {sending ? "Sending…" : "Send message"} <ArrowRight size={15} />
            </button>
            {status && (
              <p className={`form-status ${status.type}`} role="status">
                {status.message}
              </p>
            )}
          </form>
        </div>
        <div className="social-card">
          <Eyebrow>FIND ME ONLINE</Eyebrow>
          <a
            href="https://github.com/Abhishek20Yadav"
            target="_blank"
            rel="noreferrer"
          >
            <span className="social-icon">
              <Github size={19} />
            </span>
            <span>
              <b>GitHub</b>
              <small>Code & projects</small>
            </span>
            <ArrowUpRight size={17} />
          </a>
          <a
            href="https://www.linkedin.com/in/abhishek-yadav-2668ab296/"
            target="_blank"
            rel="noreferrer"
          >
            <span className="social-icon">
              <Linkedin size={19} />
            </span>
            <span>
              <b>LinkedIn</b>
              <small>Let’s connect</small>
            </span>
            <ArrowUpRight size={17} />
          </a>
          <a href="https://x.com/abhi39922" target="_blank" rel="noreferrer">
            <span className="social-icon">
              <X size={18} />
            </span>
            <span>
              <b>X / Twitter</b>
              <small>Notes & updates</small>
            </span>
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
      <div className="contact-bottom">
        <span>GOOD CONVERSATIONS START WITH A HELLO.</span>
       
      </div>
    </Shell>
  );
}

function NotFound() {
  return (
    <Shell>
      <div className="not-found">
        <Eyebrow>404 · PAGE NOT FOUND</Eyebrow>
        <h1>
          This page took
          <br />
          <span>a wrong turn.</span>
        </h1>
        <NavLink to="/" className="button button-primary">
          Back to home <ArrowRight size={16} />
        </NavLink>
      </div>
    </Shell>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/skills" element={<Skills />} />
      <Route path="/work" element={<Work />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
