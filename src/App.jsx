import Card from './components/Card.jsx';
import './App.css';

const cards = [
  {
    title: 'Learning React',
    description: 'Small steps today. Stronger interfaces tomorrow. Keep building and keep learning.',
    number: '01',
    accent: 'mint',
  },
  {
    title: 'Frontend Practice',
    description: 'Turn ideas into useful experiences with thoughtful design and clean code.',
    number: '02',
    accent: 'lavender',
  },
  {
    title: 'My Project',
    description: 'Every project is a chance to experiment, improve and create something meaningful.',
    number: '03',
    accent: 'peach',
  },
];

export default function App() {
  return (
    <main className="page-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="LikeLab home">
          <span className="brand-mark">L</span>
          <span>likelab<span className="brand-period">.</span></span>
        </a>
        <span className="header-note">A REACT MINI PROJECT</span>
      </header>

      <section className="hero" id="top">
        <p className="eyebrow"><span className="eyebrow-dot" /> REACT · PROPS · USESTATE</p>
        <h1>A little love<br />for <span>good ideas.</span></h1>
        <p className="hero-description">
          Tap like on the things that inspire you. Each card has its own state, powered by a reusable React component.
        </p>
        <a className="jump-link" href="#cards">Explore the cards <span>↘</span></a>
        <div className="hero-stamp" aria-hidden="true">
          <span>CLICK</span><strong>♡</strong><span>CONNECT</span>
        </div>
      </section>

      <section className="directory-section" id="cards">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR COLLECTION</p>
            <h2>Choose what you like.</h2>
          </div>
          <span className="card-count">03 CARDS</span>
        </div>
        <div className="card-grid">
          {cards.map(card => (
            <Card key={card.number} {...card} />
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top"><span className="brand-mark">L</span><span>likelab<span className="brand-period">.</span></span></a>
        <p>Built with React, reusable components and a little curiosity.</p>
        <span>© 2026 · REACT PRACTICE</span>
      </footer>
    </main>
  );
}