import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Copy, Download, MapPin, Moon, Sun } from 'lucide-react';
import { Work } from './Work';
import { Research } from './Research';
import { Personal } from './Personal';
import { Portrait } from './Portrait';

const asset = (path: string) => import.meta.env.BASE_URL + path;
const resume = asset('Nithin_Polavarapu_JobResume.pdf');
const email = 'nithinpolavarapu@gmail.com';
const github = 'https://github.com/nithin-git7';
const linkedin = 'https://www.linkedin.com/in/nithin-polavarapu-2291832a2/';

function Appearance() {
  const [night, setNight] = useState(false);
  useEffect(() => {
    try {
      const next = localStorage.getItem('portfolio-appearance') === 'night';
      setNight(next);
      document.documentElement.dataset.appearance = next ? 'night' : 'day';
    } catch { /* Readable default when storage is unavailable. */ }
  }, []);

  function toggle() {
    const next = !night;
    setNight(next);
    document.documentElement.dataset.appearance = next ? 'night' : 'day';
    try {
      localStorage.setItem('portfolio-appearance', next ? 'night' : 'day');
    } catch { /* Appearance is an optional preference. */ }
  }

  return (
    <button className="appearance" onClick={toggle} type="button"
      aria-label={night ? 'Switch to light mode' : 'Switch to dark mode'} aria-pressed={night}>
      {night ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}

function Header() {
  return (
    <header className="header page-width" id="home">
      <a className="wordmark" href="#home" aria-label="Nithin, home">
        <img width="32" height="32" src={asset('assets/mark.svg')} alt="" />nithin.
      </a>
      <nav aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#about">Experience</a>
        <a href="#research">Research</a>
      </nav>
      <div className="header-actions">
        <Appearance />
        <a className="button solid" href="#contact">Let’s talk <ArrowUpRight size={17} /></a>
      </div>
    </header>
  );
}

function Introduction() {
  return (
    <section className="welcome page-width" aria-labelledby="welcome-title">
      <div className="status">
        <span className="available">Open to work</span>
        <span><MapPin size={16} /> Vijayawada, India</span>
      </div>
      <Portrait />
      <div className="intro">
        <h1 id="welcome-title">Nithin <br />Polavarapu<span>.</span></h1>
        <p className="role">Python &amp; Machine Learning Developer</p>
        <p className="pitch">I build tools that <a href="#sourcebound">check research citations</a> and predict customer churn. I’ve completed two ML internships and contributed to <a href="#sqlfluff">SQLFluff</a>.</p>
      </div>
      <div className="hero-actions">
        <a className="button solid" href="#work">View work <ArrowDown size={17} /></a>
        <a className="button outline" href={resume} download>Resume <Download size={17} /></a>
        <div className="profiles">
          <a href={github} aria-label="GitHub profile" target="_blank" rel="noopener noreferrer">
            <img className="brand" src={asset('assets/github.svg')} alt="" width="23" height="23" />
          </a>
          <a href={linkedin} aria-label="LinkedIn profile" target="_blank" rel="noopener noreferrer">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Zm3.5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.8 9v11.6h3.5V9Zm5.9 0v11.6h3.5V15c0-1.8.4-3.2 2.3-3.2 1.8 0 1.9 1.5 1.9 3.2v5.6H21v-6.4c0-3.2-.7-5.5-4.3-5.5-1.7 0-2.9.9-3.5 1.9V9Z"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

// Monochrome technology marks from Simple Icons.
const stack = ['Python', 'PyTorch', 'TensorFlow', 'scikit-learn', 'FastAPI', 'MongoDB'];
function Skills() {
  return (
    <ul className="stack page-width" aria-label="Core technologies">
      {stack.map(name => (
        <li key={name}>
          <img className="brand" src={asset('assets/' + name.toLowerCase().replace('-', '') + '.svg')} width="29" height="29" alt="" />
          {name}
        </li>
      ))}
    </ul>
  );
}

function Experience() {
  return (
    <section className="chapter page-width split" id="about" aria-labelledby="about-title">
      <div>
        <h2 id="about-title">Experience<span>.</span></h2>
        <a className="inline-link" href={resume} download>Download resume <Download size={16} /></a>
      </div>
      <div className="history">
        <ol>
          <li>
            <div><h3>CodTech IT Solutions</h3><time>Jan – Apr 2026</time></div>
            <strong>Machine Learning Intern</strong>
            <p>Built Python pipelines for structured and semi-structured data and automated reporting by connecting model predictions to dashboards.</p>
          </li>
          <li>
            <div><h3>Micro Information Technology Services</h3><time>May – Jun 2025</time></div>
            <strong>Machine Learning Intern</strong>
            <p>Explored operational data, engineered features and tested classifiers on held-out examples.</p>
          </li>
          <li>
            <div><h3>Parul University</h3><time>May 2026</time></div>
            <strong>B.Tech in Computer Science Engineering (AI &amp; ML)</strong>
            <p>Gujarat, India · CGPA 7.76</p>
          </li>
        </ol>
        <Personal />
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Email copied');
    } catch {
      setStatus('Select the address to copy it manually.');
    }
  }

  return (
    <section id="contact" className="contact chapter page-width split" aria-labelledby="contact-title">
      <h2 id="contact-title">Let’s talk<span>.</span></h2>
      <div>
        <div className="contact-actions">
          <a href={'mailto:' + email}>{email}<ArrowUpRight size={21} /></a>
          <button type="button" onClick={copy} aria-label="Copy email address">
            {status === 'Email copied' ? <Check size={18} /> : <Copy size={18} />}
          </button>
        </div>
        <p className="copy-status" role="status">{status}</p>
        <div className="social-links">
          <a href={github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} /></a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
          <a href={resume} download>Resume <Download size={15} /></a>
        </div>
      </div>
    </section>
  );
}

export function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Introduction />
        <Skills />
        <Work />
        <Experience />
        <Research />
        <Contact />
      </main>
      <footer className="page-width">
        <small>© 2026 Nithin Polavarapu</small>
        <a href="#home">Back to top <ArrowUp size={15} /></a>
      </footer>
    </>
  );
}
