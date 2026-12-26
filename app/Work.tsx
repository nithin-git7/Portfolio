import { ArrowUpRight, GitMerge, Plus } from 'lucide-react';
import './work.css';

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
    summary: 'A screening app that brings patient records and image classification together across four diseases.',
    tools: ['TensorFlow', 'Keras', 'scikit-learn', 'MongoDB'],
    workflows: [
      ['Patient records', 'Applied Random Forest and logistic regression to diabetes and kidney disease datasets.'],
      ['Medical imaging', 'Trained convolutional networks on chest X-rays, ultrasound and histopathology images.'],
      ['Reporting', 'Connected the models to a Streamlit app with sign-in, database storage and PDF reports.'],
    ],
    note: 'An academic prototype, not a clinical diagnostic tool.',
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
      <article id="sqlfluff" className="contribution" aria-labelledby="sqlfluff-title">
        <div>
          <span className="merge-date"><GitMerge size={17} aria-hidden="true" /> Merged <time dateTime="2026-12-25">Dec 25, 2026</time></span>
          <h3 id="sqlfluff-title">SQLFluff</h3>
          <small>Open source · Python</small>
        </div>
        <div>
          <p>I added a setting that lets teams silence warnings for oversized SQL files
            they intentionally skip. Real lint errors stay visible, and strict CI checks
            still fail when a file is skipped.</p>
          <p>Regression tests cover lint, fix, parse and render.</p>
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
    </section>
  );
}
