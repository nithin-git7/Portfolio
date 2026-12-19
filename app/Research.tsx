import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import './research.css';

const decisions = [
  {
    label: 'Retain',
    title: 'Save the goal',
    example: '“I’m studying computer vision.”',
    explanation: 'Remember the subject for future study suggestions.',
  },
  {
    label: 'Retrieve',
    title: 'Recall the relevant context',
    example: '“Which topic should I study next?”',
    explanation: 'Use the subject and completed lessons to suggest the next topic.',
  },
  {
    label: 'Let go',
    title: 'Discard the old date',
    example: '“The exam moved to Friday.”',
    explanation: 'Update the study plan so it uses the new deadline.',
  },
];

export function Research() {
  const [decision, setDecision] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  // Based on Edu Calvo’s Animated Tabs on 21st.dev.
  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const last = decisions.length - 1;
    let next: number;

    switch (event.key) {
      case 'ArrowRight': next = (decision + 1) % decisions.length; break;
      case 'ArrowLeft': next = (decision + last) % decisions.length; break;
      case 'Home': next = 0; break;
      case 'End': next = last; break;
      default: return;
    }

    event.preventDefault();
    setDecision(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="research" className="chapter page-width split research" aria-labelledby="research-title">
      <div className="research-intro">
        <h2 id="research-title">Research<span>.</span></h2>
        <h3>What should an AI agent forget?</h3>
        <p>I’m exploring how agents can recall a goal without relying on outdated details.</p>
      </div>
      <div className="memory-concept">
        <div className="memory-controls" role="tablist" aria-label="Explore memory decisions" onKeyDown={navigate}
          style={{ '--selected-tab': decision } as CSSProperties}>
          {decisions.map((item, index) => (
            <button
              type="button"
              key={item.label}
              id={`memory-tab-${index}`}
              ref={button => { tabs.current[index] = button; }}
              role="tab"
              aria-selected={decision === index}
              aria-controls={`memory-panel-${index}`}
              tabIndex={decision === index ? 0 : -1}
              onClick={() => setDecision(index)}
            >
              {item.label}
            </button>
          ))}
        </div>
        {decisions.map((item, index) => (
          <div className="memory-explanation" key={item.label} id={`memory-panel-${index}`}
            role="tabpanel" aria-labelledby={`memory-tab-${index}`} tabIndex={0} hidden={decision !== index}>
            <h4>{item.title}</h4>
            <blockquote>{item.example}</blockquote>
            <p>{item.explanation}</p>
          </div>
        ))}
        <p className="memory-caption">Interactive concept, not a trained model.</p>
      </div>
    </section>
  );
}
