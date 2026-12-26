import { ArrowUpRight, GitMerge, Plus, Library, FileText, ListChecks } from 'lucide-react';
import './work.css';

const sourceRepo = 'https://github.com/nithin-git7/sourcebound-research-agent';
const projects = [
  {
    name: 'Business Analytics Suite',
    illustration: 'analytics',
    note: 'Churn model trained on 7,043 customer records.',
    summary: 'One dashboard for predicting churn, reading customer sentiment and tagging product images.',
    tools: ['Streamlit', 'Random Forest', 'DistilBERT', 'CLIP'],
    workflows: [
      ['Churn prediction', 'Used a Random Forest classifier to flag customers at risk of leaving.'],
      ['Sentiment analysis', 'Used DistilBERT to classify the sentiment of customer feedback.'],
      ['Image tagging', 'Used CLIP to match product photos to labels without training a new classifier.'],
    ],
  },
  {
    name: 'MediAI',
    illustration: 'medical',
    repository: 'https://github.com/nithin-git7/Transforming-disease-analysis-using-ML',
    summary: 'A Streamlit app that combines tabular data and image classification across four conditions.',
    tools: ['TensorFlow', 'Keras', 'scikit-learn', 'MongoDB'],
    workflows: [
      ['Patient records', 'Used medians from the 320 training records to fill gaps in kidney data, keeping 80 records for testing.'],
      ['Medical imaging', 'Used convolutional networks to classify chest X-rays and breast images.'],
      ['Reporting', 'Connected the models to a Streamlit app with sign-in, database storage and PDF reports.'],
    ],
    note: 'Academic prototype for educational use only.',
  },
];

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="chapter page-width work-section">
      <div className="work-heading">
        <h2 id="work-title">Selected work<span>.</span></h2>
        <a className="inline-link" href="https://github.com/nithin-git7" target="_blank" rel="noopener noreferrer">
          GitHub <ArrowUpRight size={17} />
        </a>
      </div>
      <article id="sqlfluff" className="contribution" aria-labelledby="sqlfluff-title">
        <div>
          <span className="merge-date"><GitMerge size={17} aria-hidden="true" /> Merged <time dateTime="2026-12-25">Dec 25, 2026</time></span>
          <h3 id="sqlfluff-title">SQLFluff</h3>
          <small>Open source · Python</small>
        </div>
        <div>
          <p>By default, SQLFluff warns about every oversized file it skips.
            I added <code>large_file_skip_warn</code> so teams can silence these warnings
            without hiding lint errors or changing exit codes.</p>
          <details>
            <summary>How I tested the change <Plus size={17} aria-hidden="true" /></summary>
            <p>I put invalid Jinja in an oversized test file. If SQLFluff tries to render it,
              the test fails. I checked this across lint, fix, parse and render.</p>
            <p>With warnings off, skipping a 10,010-byte file under a 10,000-byte limit returned
              exit code 0. Turning on <code>large_file_skip_fail</code> changed it to 1.</p>
          </details>
          <div className="contribution-links">
            {[
              ['Merged PR #9563', 'pull/9563'],
              ['Code on main', 'commit/7781aa8bd42c27143c7e200afbcf654c2fd8ed6b'],
              ['Reviewer approval', 'pull/9563#pullrequestreview-6504848233'],
              ['Original issue', 'issues/6574'],
            ].map(([label, path]) => (
              <a key={path} className="inline-link" href={`https://github.com/sqlfluff/sqlfluff/${path}`}
                target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={16} aria-hidden="true" /></a>
            ))}
          </div>
        </div>
      </article>
      <article id="sourcebound" className="sourcebound" aria-labelledby="sourcebound-title">
        <div>
          <small>Python · FastAPI</small>
          <h3 id="sourcebound-title">Sourcebound</h3>
          <p>Can you trace an AI answer back to its sources? I built a research agent that
            searches multiple providers and rejects citations to sources it never found.</p>
          <p>I tested it on 25 recorded cases across five domains.</p>
          <div className="contribution-links">
            <a className="inline-link" href={import.meta.env.BASE_URL + 'sourcebound/'}>Try the demo <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="inline-link" href={sourceRepo}>Code <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="inline-link" href={sourceRepo + '/blob/main/RELEASE_EVALUATION.md'}>Evaluation <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <a className="trace-preview" href={import.meta.env.BASE_URL + 'sourcebound/#trace'}>
          <span className="trace-heading">Sample run <span>Replay <ArrowUpRight size={16} aria-hidden="true" /></span></span>
          <strong>What are the trade-offs of retrieval-augmented generation?</strong>
          <span className="trace-flow">
            <span><Library size={20} aria-hidden="true" />4 sources</span>
            <span><FileText size={20} aria-hidden="true" />2 findings</span>
            <span><ListChecks size={20} aria-hidden="true" />3 checks</span>
          </span>
        </a>
      </article>
      <div className="work-projects">
        {projects.map(project => (
          <article key={project.name}>
            <img className="project-art" src={import.meta.env.BASE_URL + 'assets/' + project.illustration + '.svg'}
              width="560" height="264" alt="" />
            <div className="project-title">
              <h3>{project.name}</h3>
              {project.repository && (
                <a className="inline-link" href={project.repository} target="_blank" rel="noopener noreferrer"
                   aria-label={`View ${project.name} on GitHub`}>Code <ArrowUpRight size={16} /></a>
              )}
            </div>
            <p>{project.summary}</p>
            <small>{project.note}</small>
            <ul aria-label="Technologies used">
              {project.tools.map(tool => <li key={tool}>{tool}</li>)}
            </ul>
            <details>
              <summary>How it works <Plus size={18} aria-hidden="true" /></summary>
              <dl>
                {project.workflows.map(([label, description]) => (
                  <div key={label}><dt>{label}</dt><dd>{description}</dd></div>
                ))}
              </dl>
            </details>
          </article>
        ))}
      </div>
      <a className="work-other" href="https://clearpath-gilt.vercel.app/" target="_blank" rel="noopener noreferrer">
        <div className="clearpath-preview">
          <img loading="lazy" width="1500" height="1000" src={import.meta.env.BASE_URL + 'assets/clearpath-home.jpg'} alt="" />
        </div>
        <div><h3>ClearPath Germany</h3><p>A planner for students applying to German universities.</p></div>
        <span className="inline-link">Visit site <ArrowUpRight size={18} /></span>
      </a>
    </section>
  );
}
