import { lazy, useEffect, useMemo, useState } from "react";
import Tilt from "react-parallax-tilt";

import headshot from "./assets/v2/headshot.jpg";
import AudioLab from "./v2/AudioLab";
import Contact from "./v2/Contact";
import Optional3D from "./v2/Optional3D";
import Starfield from "./v2/Starfield";
import {
  about,
  aboutFacts,
  awards,
  jobs,
  links,
  nav,
  places,
  projects,
  research,
  skills,
  smallProjects,
  testimonials,
} from "./v2/content";

const Globe = lazy(() => import("./v2/Globe"));

const LAB = "#audio-lab";
const outside = { target: "_blank", rel: "noopener noreferrer" };

const Nav = () => (
  <header className='nav'>
    <div className='wrap'>
      <a className='brand' href='#top'>
        Oheneba Berko
      </a>
      <nav aria-label='Sections'>
        {nav.map(({ id, label }) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
    </div>
  </header>
);

const Hero = () => (
  <section className='hero' id='top'>
    <div className='wrap'>
      <h1>Hi, I'm Oheneba Berko</h1>
      <p>I build software, teach middle schoolers, and can't resist a hard problem.</p>
      <div className='actions'>
        <a className='button' href='#projects'>
          See my projects
        </a>
        <a className='text-link' href='#about'>
          Get to know me
        </a>
      </div>
    </div>
  </section>
);

// The globe rises into the bottom of the first screen, with the sunrise behind it.
const Places = () => {
  // A new object on every click, so picking the same place again still flies back to it.
  const [focus, setFocus] = useState(null);
  const shown = focus?.name ?? places[0].name;
  const goTo = (name) => setFocus({ name });

  return (
    <section className='places' id='places'>
      <div className='wrap'>
        <div className='globe-side'>
          <Optional3D fallback={<div className='globe' />}>
            <Globe focus={focus} shown={shown} onSelect={goTo} />
          </Optional3D>
        </div>

        <div className='pick'>
          <h2>Places that shaped me</h2>
          <div className='chips'>
            {places.map(({ name, colour }) => (
              <button
                key={name}
                type='button'
                style={{ "--pin": colour }}
                aria-pressed={name === shown}
                onClick={() => goTo(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        {/* Every story takes up the same spot, so switching never moves the page. */}
        <div className='stories' aria-live='polite'>
          {places.map(({ name, title, tagline, text, colour }) => (
            <article key={name} className={name === shown ? "shown" : undefined} style={{ "--pin": colour }}>
              <h3>{title}</h3>
              <p className='tagline'>{tagline}</p>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

// A still, flat cousin of the 3D demo, used on the card that links to it.
const Wave = () => (
  <svg className='wave' viewBox='0 0 400 120' aria-hidden='true'>
    {Array.from({ length: 40 }, (_, i) => {
      const height = 10 + 88 * Math.abs(Math.sin(i * 0.42) * Math.cos(i * 0.13));
      return (
        <rect
          key={i}
          className={i > 24 && i % 3 !== 0 ? "noisy" : undefined}
          x={i * 10 + 2}
          y={60 - height / 2}
          width='5'
          height={height}
          rx='2.5'
        />
      );
    })}
  </svg>
);

const About = () => (
  <section id='about'>
    <div className='wrap about'>
      <div className='about-side'>
        <img src={headshot} width='720' height='690' alt='Oheneba in clear-framed glasses, wearing a kente graduation stole' />
        <dl>
          {aboutFacts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className='story'>
        <h2>A little about me</h2>
        {about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <a className='text-link' href={links.resume} {...outside}>
          Read my resume
        </a>
      </div>
    </div>
  </section>
);

// A voice that starts out clean and ends up full of noise.
const SIGNAL = Array.from({ length: 401 }, (_, i) => {
  const noise = Math.max(0, i / 400 - 0.5) * 2;
  const voice = Math.sin(i * 0.11) * Math.sin(i * 0.021) * 26;
  const jagged = Math.sin(i * 2.4) * Math.sin(i * 1.3) * 34 * noise;
  return `${i ? "L" : "M"}${i * 3} ${(50 + voice + jagged).toFixed(1)}`;
}).join("");

const Research = () => (
  <section id='research'>
    <svg className='signal' viewBox='0 0 1200 100' preserveAspectRatio='none' aria-hidden='true'>
      <linearGradient id='signal-colour'>
        <stop offset='0' stopColor='#2f6bff' stopOpacity='0' />
        <stop offset='0.2' stopColor='#2f6bff' />
        <stop offset='0.55' stopColor='#84b1ff' />
        <stop offset='0.85' stopColor='#ff7a59' />
        <stop offset='1' stopColor='#ff7a59' stopOpacity='0' />
      </linearGradient>
      <path d={SIGNAL} stroke='url(#signal-colour)' />
    </svg>
    <div className='wrap'>
      <div className='bridge'>
        <h2>My research</h2>
        <p>
          Building things taught me how they work. Research taught me to ask how they fail.
        </p>
      </div>
      <div className='research'>
        <div>
          <h3>I break speech AI to understand it</h3>
          <p className='lead'>
            For three years at the University of Richmond I attacked speech recognition models, then
            worked out why they broke. Next, I want to ask the same questions of large language
            models.
          </p>
          <a className='text-link' href={links.poster} {...outside}>
            See the research poster
          </a>
        </div>
        <dl className='methods'>
          {research.map(({ title, text }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a className='lab-invite' href={LAB}>
        <div>
          <h3>Try fooling a voice assistant</h3>
          <p>A small 3D demo of how my research works. It opens on its own page.</p>
          <span className='button'>Open the demo</span>
        </div>
        <Wave />
      </a>
    </div>
  </section>
);

const Experience = () => (
  <section id='experience'>
    <div className='wrap'>
      <h2>Experience</h2>
      <ol className='jobs'>
        {jobs.map((job) => (
          <li key={job.company}>
            <div>
              <h3>{job.company}</h3>
              <p className='role'>{job.role}</p>
              <p>{job.dates}</p>
              <p>{job.place}</p>
            </div>
            <div className='job-detail'>
              {job.highlight && <p className='highlight'>{job.highlight}</p>}
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const Projects = () => {
  const still = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  return (
    <section id='projects'>
      <div className='wrap'>
        <h2>Projects</h2>
        <div className='cards'>
          {projects.map((project) => (
            <Tilt
              key={project.name}
              className='card'
              tiltEnable={!still}
              tiltMaxAngleX={5}
              tiltMaxAngleY={5}
              transitionSpeed={600}
            >
              <img src={project.image} alt='' loading='lazy' />
              <div className='card-body'>
                <h3>{project.name}</h3>
                <p>{project.text}</p>
                <ul className='tags' aria-label='Built with'>
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <p className='card-links'>
                  {project.article && (
                    <a href={project.article} {...outside}>
                      Read the paper
                    </a>
                  )}
                  <a href={project.code} aria-label={`${project.name} code on GitHub`} {...outside}>
                    View code
                  </a>
                </p>
              </div>
            </Tilt>
          ))}
        </div>
        <ul className='small-projects'>
          {smallProjects.map(({ name, text }) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

const Background = () => (
  <section id='background'>
    <div className='wrap facts'>
      <div>
        <h2>Toolbox</h2>
        <dl>
          {skills.map(({ group, items }) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h2>Education</h2>
        <dl>
          <div>
            <dt>University of Richmond</dt>
            <dd>BS in Computer Science, 2024. Minors in mathematics and entrepreneurship.</dd>
          </div>
          <div>
            <dt>Budapest University of Technology and Economics</dt>
            <dd>Study abroad, 2023.</dd>
          </div>
        </dl>
      </div>
      <div>
        <h2>Awards</h2>
        <ul>
          {awards.map((award) => (
            <li key={award}>{award}</li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section id='testimonials'>
    <div className='wrap'>
      <h2>What people say</h2>
      <div className='quotes'>
        {testimonials.map(({ quote, name, role }) => (
          <figure key={quote}>
            <blockquote>{quote}</blockquote>
            <figcaption>
              <strong>{name}</strong>
              <span>{role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

const App = () => {
  const [hash, setHash] = useState(window.location.hash);
  const inLab = hash === LAB;

  useEffect(() => {
    const update = () => setHash(window.location.hash);
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  // Sections don't exist until this renders, so scroll to them here when changing page.
  useEffect(() => {
    const section = !inLab && window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (section) section.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [inLab]);

  if (inLab) {
    return (
      <>
        <Starfield />
        <AudioLab />
      </>
    );
  }

  return (
    <>
      <Starfield />
      <Nav />
      <main>
        <Hero />
        <Places />
        <About />
        <Research />
        <Experience />
        <Projects />
        <Background />
        <Testimonials />
        <Contact />
      </main>
    </>
  );
};

export default App;
