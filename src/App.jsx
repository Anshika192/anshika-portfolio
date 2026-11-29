
import {
  Mail,
  ArrowUpRight,
  Code2,
  Database,
  Server,
  Menu,
  X,
  MapPin,
  BriefcaseBusiness,
  GraduationCap,
  Sparkles,
} from "lucide-react";

import { useState } from "react";
import "./App.css";

const EMAIL = "anshikapandey192@gmail.com";
const GITHUB = "https://github.com/Anshika192";
const LINKEDIN = "https://www.linkedin.com/in/anshika-pandey-10b747234";

const projects = [
  {
    number: "01",
    title: "ToolNest",
    category: "Full Stack Development",
    description:
      "A full-stack productivity platform bringing useful tools together in one place with a focus on usability and functionality.",
    tech: ["React", "JavaScript", "Node.js", "Full Stack"],
    live: "https://my-applications-mocha.vercel.app/",
  },
  {
    number: "02",
    title: "AI Car Service Center",
    category: "Web Application",
    description:
      "A car service center application designed to simplify vehicle servicing and improve customer interactions.",
    tech: ["Python", "AI", "Web Development"],
  },
  {
    number: "03",
    title: "Chat Application",
    category: "Real-Time Application",
    description:
      "A messaging application focused on real-time communication and an interactive user experience.",
    tech: ["JavaScript", "Node.js", "Socket.io"],
    github: "https://github.com/Anshika192/Chat_App",
  },
  {
    number: "04",
    title: "Mock Interview",
    category: "Interview Preparation",
    description:
      "An interview preparation application designed to help candidates practice and improve their interview skills.",
    tech: ["Python", "JavaScript", "Web Development"],
  },
  {
    number: "05",
    title: "BMI Calculator",
    category: "Utility Application",
    description:
      "A web-based BMI calculator that helps users calculate their Body Mass Index through a simple interface.",
    tech: ["HTML", "CSS", "JavaScript"],
  },
];

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Python", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
  },
  {
    title: "Frontend Development",
    icon: Sparkles,
    skills: ["React.js", "Responsive Design", "Tailwind CSS"],
  },
  {
    title: "Databases & Tools",
    icon: Database,
    skills: ["MySQL", "MongoDB", "PostgreSQL", "Git", "GitHub"],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          anshika<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}

          <a href="#contact" className="nav-contact" onClick={closeMenu}>
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero section-container" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              Open to Opportunities
            </div>

            <p className="eyebrow">HELLO, I'M ANSHIKA PANDEY</p>

            <h1>
              Building Digital
              <br />
              Experiences with
              <br />
              <span>Code & Creativity.</span>
            </h1>

            <p className="hero-description">
              I'm a Python Backend & Full Stack Developer passionate about
              building scalable applications, solving problems and creating
              meaningful digital experiences.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                Explore My Work <ArrowUpRight size={18} />
              </a>

              <a href="#contact" className="btn btn-outline">
  Contact Me <Mail size={17} />
</a>

<a
  href={`${import.meta.env.BASE_URL}Anshika_Pandey_Resume.pdf`}
  download="Anshika_Pandey_Resume.pdf"
  className="btn btn-outline"
>
  <ArrowUpRight size={18} />
  Download Resume
</a>
            </div>

            <div className="social-links">
              <a href={GITHUB} target="_blank" rel="noreferrer">
                <Code2 size={19} />
                GitHub
              </a>

              <a href={LINKEDIN} target="_blank" rel="noreferrer">
                <BriefcaseBusiness size={19} />
                LinkedIn
              </a>
            </div>
          </div>

          {/* PROFILE IMAGE */}
          <div className="hero-image-area">
            <div className="image-glow"></div>

            <div className="image-frame">
<img
  src={`${import.meta.env.BASE_URL}profile.png`}
  alt="Anshika Pandey"
  className="profile-image"
/>
            </div>

            <div className="floating-card">
              <Code2 size={21} />
              <div>
                <strong>Developer</strong>
                <span>Turning ideas into code</span>
              </div>
            </div>

            <div className="image-decoration decoration-one"></div>
            <div className="image-decoration decoration-two"></div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="section-container about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>
              About <span>Me</span>
            </h2>
          </div>

          <div className="about-content">
            <div className="about-text">
              <h3>
                Passionate about technology. Focused on building solutions.
              </h3>

              <p>
                I'm Anshika Pandey, a Computer Science graduate interested in
                Python Backend and Full Stack Development. I enjoy developing
                web applications, learning new technologies and transforming
                ideas into practical solutions.
              </p>

              <p>
                My focus is on writing clean code, understanding problems and
                continuously improving my development skills.
              </p>

              <a href="#contact" className="text-link">
                Let's connect <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="about-highlights">
              <div className="highlight-card">
                <Code2 size={25} />
                <h4>Development</h4>
                <p>Building modern web applications</p>
              </div>

              <div className="highlight-card">
                <BriefcaseBusiness size={25} />
                <h4>Career Focus</h4>
                <p>Python Backend & Full Stack roles</p>
              </div>

              <div className="highlight-card">
                <GraduationCap size={25} />
                <h4>Education</h4>
                <p>Computer Science Graduate</p>
              </div>

              <div className="highlight-card">
                <Database size={25} />
                <h4>Problem Solving</h4>
                <p>Creating practical technical solutions</p>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="section-container skills-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">MY TECH STACK</p>
            <h2>
              Skills & <span>Technologies</span>
            </h2>
            <p>Technologies I use to bring ideas to life.</p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;

              return (
                <div className="skill-card" key={group.title}>
                  <div className="skill-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{group.title}</h3>

                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section-container projects-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">MY RECENT WORK</p>
            <h2>
              Featured <span>Projects</span>
            </h2>
            <p>Some projects that showcase my development journey.</p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>

                  {(project.live || project.github) && (
                    <a
                      href={project.live || project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={
                        project.live
                          ? `Open live demo for ${project.title}`
                          : `View GitHub repository for ${project.title}`
                      }
                      title={project.live ? "Live Demo" : "GitHub Repository"}
                    >
                      <ArrowUpRight size={21} />
                    </a>
                  )}
                </div>

                <p className="project-category">{project.category}</p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="all-projects">
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              View GitHub Profile <ArrowUpRight size={18} />
            </a>
          </div>
        </section>

        
        {/* CONTACT SECTION */}
        <section className="section-container contact-section" id="contact">
          <div className="contact-box">
            <p className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p>

            <h2>
              Let's Build Something <span>Great Together.</span>
            </h2>

            <p>
              Have an opportunity or want to discuss a project?
              Send me a message. I'd love to hear from you!
            </p>

            <form
              className="contact-form"
              action="https://formsubmit.co/anshikapandey192@gmail.com"
              method="POST"
            >
              <input
                type="hidden"
                name="_subject"
                value="New Message from Portfolio Website"
              />

              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  placeholder="Enter message subject"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">
                <Mail size={18} />
                Send Message <ArrowUpRight size={18} />
              </button>
            </form>
          </div>

          <div className="contact-details">
            <div>
              <Mail size={18} />
              <a href="mailto:anshikapandey192@gmail.com">
                anshikapandey192@gmail.com
              </a>
            </div>

            <div>
              <MapPin size={18} />
              India
            </div>

            <div>
              <Code2 size={18} />
              <a href={GITHUB} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>

            <div>
              <BriefcaseBusiness size={18} />
              <a href={LINKEDIN} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          anshika<span>.</span>
        </a>

        <p>Designed & Built by Anshika Pandey © 2026</p>

        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
