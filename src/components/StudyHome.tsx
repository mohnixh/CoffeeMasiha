import { useState } from 'react';
import { CoffeeJourney } from './CoffeeJourney';
import { TastingStudies } from './TastingStudies';
import { BrewLab } from './BrewLab';
import { MenuSection } from './MenuSection';
import { ShelfSection } from './CoffeeShelf';
import { TableDream } from './TableDream';
import { StoryThread } from './StoryThread';

const experiences = [
  { title: 'At the counter', kind: 'Good coffee, in plain sight', text: 'Meet the bean. Hear the grinder. Watch the pour. We imagine an open counter where you can ask a question, follow the making, or simply enjoy the view.', outcome: 'Nothing to know before you arrive.' },
  { title: 'With your people', kind: 'Make room for one more', text: 'A catch-up with a friend. An afternoon with family. A quiet corner with someone you love. Coffee is the beginning; the time together is yours.', outcome: 'Come for a cup. Stay for the company.' },
  { title: 'A little time for yourself', kind: 'Your own comfortable corner', text: 'Bring a book, your laptop, or nothing at all. A homely café with space for a little work, a little daydreaming, and the pleasure of being unhurried.', outcome: 'There’s room for your kind of day.' },
];
const enquiry = (subject: string) => `mailto:mohdmohnish01@gmail.com?subject=${encodeURIComponent(subject)}`;

function Experiences() {
  const [selected, setSelected] = useState(0);
  const experience = experiences[selected];
  return <section className="study-experiences study-shell" id="experiences" aria-labelledby="experience-title">
    <div className="study-section-head"><p className="study-label">02 / The cup becomes company</p><span>The café we’re imagining</span></div>
    <div className="experience-heading"><h2 id="experience-title">Made in the open.<br /><em>Enjoyed like home.</em></h2><p>Good beans, warm company, no need to be an expert. A neighbourhood place for anyone who enjoys a cup.</p></div>
    <div className="experience-detail">
      <figure className="experience-photo-stack"><img className="is-active" src="/study/shared-pour.jpg" alt="Fresh black coffee being poured for others in warm afternoon light" width="800" height="1067" loading="lazy" /><figcaption>A cup, shared / reference photography</figcaption></figure>
      <div className="experience-menu"><div className="experience-choices" role="group" aria-label="Picture your time at CoffeeMasiha">{experiences.map((item, index) => <button key={item.title} type="button" aria-pressed={selected === index} aria-controls="experience-description" onClick={() => setSelected(index)}><small>0{index + 1}</small><span>{item.title}</span><span aria-hidden="true">↗</span></button>)}</div>
        <div className="experience-description" id="experience-description" aria-live="polite"><p className="study-label">{experience.kind}</p><p>{experience.text}</p><p className="experience-outcome">{experience.outcome}</p><a className="study-text-link" href={enquiry(`CoffeeMasiha — ${experience.kind}`)}>Share a thought <span aria-hidden="true">↗</span></a></div>
        <p className="experience-status">A future place, still taking shape. No opening date or venue announced.</p>
      </div>
    </div>
  </section>;
}

export function StudyHome() {
  return <>
    <header className="study-header" id="top"><a className="study-brand" href="#top" aria-label="CoffeeMasiha home"><i className="bean-mark" aria-hidden="true" />CoffeeMasiha<span>by Mohnish</span></a><nav aria-label="Main navigation"><a href="#dream">The idea</a><a href="#cups">Coffees</a><a href="#experiences">The café</a></nav><a className="study-header-contact" href="#connect">Let’s talk ↗</a></header>
    <div className="story-flow"><StoryThread />
    <main>
      <CoffeeJourney />
      <MenuSection />
      <Experiences />
      <section className="study-resources study-shell" id="reference" aria-labelledby="resource-title"><div className="resource-heading"><p className="study-label">Keep exploring</p><h2 id="resource-title">Take a little of it home.</h2><p>Curious about the making? Start here.</p></div>
        <details className="reference-drawer"><summary><span>Try a tasting</span><small>Compare a couple of cups</small><span className="drawer-plus" aria-hidden="true" /></summary><TastingStudies /></details>
        <details className="reference-drawer"><summary><span>Your brew notebook</span><small>A few measures, a few notes</small><span className="drawer-plus" aria-hidden="true" /></summary><BrewLab /></details>
        <details className="reference-drawer" id="beans-library"><summary><span>Find your beans</span><small>Independent Indian roasters</small><span className="drawer-plus" aria-hidden="true" /></summary><ShelfSection /></details>
      </section>
      <TableDream />
    </main>
    <footer className="study-footer study-shell" id="connect"><div className="footer-inquiry"><div><p className="study-label">A concept by Mohnish</p><h2>A café in the making.<br /><em>A welcome, already.</em></h2></div><div><p>A place for good coffee and ordinary, lovely days. If you’d like to be part of the idea, I’d love to hear from you.</p><a className="study-button" href={enquiry('CoffeeMasiha — let’s explore')}>Start a conversation</a><span>Opens your email app.</span></div></div><div className="study-footer-bottom"><span>A future café by Mohnish. No opening date announced.</span><a href="https://www.instagram.com/mohnixh_/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="#top">Back to top ↑</a></div><p className="study-endmark" aria-hidden="true">CoffeeMasiha</p></footer>
    </div>
  </>;
}
