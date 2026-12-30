import Link from "next/link";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiDownload,
  FiArrowUp,
} from "react-icons/fi";
import Circuit from "@/components/Circuit";
import Navigation from "@/components/Navigation";
import { socialMedia, testimonials } from "@/data";
import { work, experience } from "@/data/work";

export default function Home() {
  return (
    <div id="home">
      <Navigation />
      <main className="frame">
        <section className="intro">
          <div>
            <p className="kicker">Robotics &amp; software engineering</p>
            <h1>
              Jamie
              <br />
              Holroyde<span>.</span>
            </h1>
            <p className="bio">
              I study Informatics at the University of Edinburgh and build
              localisation software for our driverless Formula Student car.
            </p>
            <div className="actions">
              <a className="action primary" href="#projects">
                View projects <FiArrowDown />
              </a>
              <a className="action" href="/Jamie_Holroyde_CV.pdf" download>
                Download CV <FiDownload />
              </a>
            </div>
          </div>
          <Circuit />
        </section>
        <section id="projects" className="block-section">
          <h2>
            Selected projects<span>.</span>
          </h2>
          <div className="cards">
            {work.slice(0, 3).map((p) => (
              <Link
                href={"/projects/" + p.slug}
                key={p.slug}
                className="project"
              >
                <div className={"art " + p.slug}>
                  <img src={p.image} alt={p.alt} />
                </div>
                <div className="details">
                  <h3>
                    {p.name}
                    <FiArrowUpRight />
                  </h3>
                  <p>{p.summary}</p>
                  <div className="tags">
                    {p.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <details>
            <summary>More projects</summary>
            {work.slice(3).map((p) => (
              <Link className="more" key={p.slug} href={"/projects/" + p.slug}>
                {p.name} <FiArrowUpRight />
              </Link>
            ))}
          </details>
        </section>
        <section className="block-section" id="experience">
          <h2>
            Experience &amp; education<span>.</span>
          </h2>
          {experience.map(([dates, name, role, summary]) => (
            <article key={name} className="entry">
              <small>{dates}</small>
              <div>
                <h3>{name}</h3>
                <strong>{role}</strong>
                <p>{summary}</p>
              </div>
            </article>
          ))}
        </section>
        <section className="block-section" id="about">
          <h2>
            About me<span>.</span>
          </h2>
          <div className="about">
            <p>
              I’m interested in how robots work out where they are and where to
              go next. I work mostly in C++ and Python, from processing sensor
              data to planning robot motion. Away from the keyboard, I play
              violin and piano and follow Formula 1.
            </p>
            <div id="skills">
              <h3>Robotics</h3>
              <p>ROS 2, Eigen, KISS-ICP, PyBullet, Meshcat</p>
              <h3>Software</h3>
              <p>C++, Python, TypeScript, React, FastAPI, Git, Linux</p>
            </div>
          </div>
        </section>
        <section id="testimonials" className="block-section">
          <h2>
            Testimonials<span>.</span>
          </h2>
          <div className="quotes">
            {testimonials.map((t) => (
              <figure key={t.name}>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <img loading="lazy" alt="" src={t.image} />
                  <div>
                    {t.name}
                    <small>{t.title}</small>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>
      <footer id="contact" className="frame block-section">
        <h2>
          Get in touch<span>.</span>
        </h2>
        <div className="social">
          {socialMedia.map((s, i) => (
            <a key={s.id} href={s.link}>
              {s.img()}
              {["GitHub", "LinkedIn", "Email"][i]}
            </a>
          ))}
          <a href="#home" aria-label="Back to top">
            <FiArrowUp />
          </a>
        </div>
      </footer>
    </div>
  );
}
