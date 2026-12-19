import { ArrowUpRight, Plus } from 'lucide-react';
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
    </section>
  );
}
