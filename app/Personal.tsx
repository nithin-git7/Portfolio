import JournalSpreadCarousel, { type JournalSpread } from '../components/ui/journal-spread-carousel';

const interests = [
  { label: 'Cricket', paper: '#e1e8cc', description: 'Always welcome in a conversation.' },
  { label: 'Books', paper: '#f6dda0', description: 'Beyond technical documentation.' },
  { label: 'Music', paper: '#efc8bc', description: 'A little time away from software.' },
  { label: 'Research', paper: '#f4e6d1', description: 'Questions without an answer yet.' },
];

const spreads: JournalSpread[] = interests.map(({ label, paper, description }) => ({
  label,
  paper,
  notes: [
    { x: 9, y: 20, w: 40, title: label },
    { x: 57, y: 44, w: 35, body: description },
  ],
}));

export function Personal() {
  return (
    <details className="personal">
      <summary>Outside work <span aria-hidden="true">+</span></summary>
      <dl className="personal-shelf">
        {interests.map(({ label, description }) => (
          <div key={label}><dt>{label}</dt><dd>{description}</dd></div>
        ))}
      </dl>
      <div className="personal-journal">
        <JournalSpreadCarousel spreads={spreads} title="Personal journal" height="clamp(350px, 42vw, 460px)" />
      </div>
    </details>
  );
}
