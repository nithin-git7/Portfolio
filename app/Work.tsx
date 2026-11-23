import { useId } from 'react';
import { ArrowUpRight, ChartNoAxesCombined, Plus, ScanLine } from 'lucide-react';
import './work.css';

const projects = [
  {
    icon: ChartNoAxesCombined,
    tone: 'pine',
    name: 'Intelligent Business Analytics & Automation Suite',
    summary: 'One Streamlit application for customer churn prediction, sentiment analysis, and image classification.',
    tools: ['Streamlit', 'Random Forest', 'DistilBERT', 'CLIP'],
    question: 'How can different kinds of business data become useful outputs in one application?',
    approach: 'The project brings three model workflows together: Random Forest for churn prediction, DistilBERT for sentiment analysis, and CLIP for zero-shot image classification.',
    outcome: 'The documented deliverable is a unified dashboard combining predictive analytics, language, and vision.',
    evaluation: 'Each workflow needs its own evaluation. A classification score, sentiment result, and image-label match answer different questions and should not be combined into one headline accuracy.',
    limitation: 'A reproducible evaluation report and a breakdown of individual contributions are not published here yet.',
  },
  {
    icon: ScanLine,
    tone: 'saffron',
    name: 'MediAI',
    repository: 'https://github.com/nithin-git7/Transforming-disease-analysis-using-ML',
    summary: 'A college project combining tabular-data models and medical-image classification across four diseases.',
    tools: ['TensorFlow', 'Keras', 'scikit-learn', 'Streamlit', 'MongoDB', 'SQL'],
    question: 'How can several screening-model workflows share an interface while keeping their inputs and outputs distinct?',
    approach: 'Random Forest and Logistic Regression handle diabetes and kidney-disease datasets. Convolutional neural networks handle image classification, with Streamlit connecting the workflows.',
    outcome: 'The documented application includes authentication, database support, and PDF reporting alongside its model workflows.',
    evaluation: 'Tabular and image models need separate test sets and reports. The same patient or duplicate image should not appear in both training and evaluation data.',
    limitation: 'This is an academic prototype, not a clinical diagnostic tool. Its results are not presented as evidence of clinical readiness.',
  },
];

function ProjectDetails({ project }: { project: typeof projects[number] }) {
  const id = useId();
  return (
    <details className="work-project-reading">
      <summary aria-controls={id}>Read the project story <Plus size={17} aria-hidden="true" /></summary>
      <div id={id} className="work-project-story">
        <h4>The question</h4><p>{project.question}</p>
        <h4>The approach</h4><p>{project.approach}</p>
        <h4>What was built</h4><p>{project.outcome}</p>
        <h4>What needs careful evaluation</h4><p>{project.evaluation}</p>
        <h4>Current limits</h4><p>{project.limitation}</p>
      </div>
    </details>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="chapter page-width work-section">
      <div className="work-section-heading">
        <h2 id="work-title">Selected work.</h2>
        <p>Two college projects where I explored how machine learning can become software people use.</p>
      </div>
      <div className="work-projects">
        {projects.map((project, index) => (
          <article className="work-project" key={project.name} data-tone={project.tone}>
            <div className="work-project-banner" aria-hidden="true">
              <project.icon size={38} strokeWidth={1.6} />
            </div>
            <div className="work-project-intro">
              <p className="work-project-context">College project</p>
              <h3>{project.name}</h3>
            </div>
            <div className="work-project-content">
              <p className="work-project-summary">{project.summary}</p>
              <ul className="work-project-tools" aria-label="Technologies used">
                {project.tools.map(tool => <li key={tool}>{tool}</li>)}
              </ul>
              {index === 1 && <p className="work-project-note">An academic prototype, not a clinical diagnostic tool.</p>}
              {project.repository && (
                <a className="work-project-source" href={project.repository} target="_blank" rel="noopener noreferrer"
                  aria-label={`View ${project.name} on GitHub`}>
                  View on GitHub <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              <ProjectDetails project={project} />
            </div>
          </article>
        ))}
      </div>
      <a className="work-other" href="https://clearpath-gilt.vercel.app/" target="_blank" rel="noopener noreferrer">
        <span><strong>ClearPath Germany</strong><span>A study-application planning website.</span></span>
        <ArrowUpRight size={21} aria-hidden="true" />
      </a>
    </section>
  );
}

export function EngineeringNotes() {
  return (
    <div className="engineering-notes" aria-labelledby="notes-title">
      <h3 id="notes-title">Questions behind the work.</h3>
      <p>Two short notes on how to examine an ML project.</p>
      <details>
        <summary>A model score needs context <Plus size={17} aria-hidden="true" /></summary>
        <div className="note-body">
          <p>A score is useful only when the reader knows the task, the data, and how the test was set up. Churn prediction, sentiment analysis, and image classification need separate evaluation stories.</p>
          <p>A useful report starts with a simple baseline, describes the held-out data, and shows the mistakes as well as the overall result. It also records the code and model version needed to repeat the test.</p>
          <p>For these college projects, publishing that evidence is the next step. The portfolio does not repeat accuracy claims without the reports behind them.</p>
        </div>
      </details>
      <details>
        <summary>More memory is not always more useful <Plus size={17} aria-hidden="true" /></summary>
        <div className="note-body">
          <p>Old context can be relevant, redundant, or wrong. A useful memory system needs to distinguish a lasting goal from a detail that has changed.</p>
          <p>The selective-memory question here is whether a smaller, relevant memory can support a task without carrying forward stale facts. A fair experiment would give the same tasks to no-memory, full-history, and selective-memory baselines.</p>
          <p>Useful recall, stale-fact errors, task completion, latency, and token use would be measured separately. This is a proposed experiment; the interactive example above does not run a memory model.</p>
        </div>
      </details>
    </div>
  );
}
