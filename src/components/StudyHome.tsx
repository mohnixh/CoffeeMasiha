import { useState } from 'react';
import { Opening } from './Opening';
import { CoffeeStory } from './CoffeeStory';
import { TastingStudies } from './TastingStudies';
import { BrewLab } from './BrewLab';
import { MenuSection } from './MenuSection';
import { ShelfSection } from './CoffeeShelf';

const experiences = [
  { title: 'Taste together', kind: 'The origin flight', text: 'Meet a coffee through its origin. Compare a small selection and discover your own language for flavour.', outcome: 'Leave with a new way to taste.' },
  { title: 'Make together', kind: 'The brew study', text: 'Get hands-on at the brewing bench. Make a cup, change one variable, and compare the result.', outcome: 'Leave with a method you can repeat.' },
  { title: 'Explore together', kind: 'The open table', text: 'Bring a question to a shared table. Prepare, taste, and exchange discoveries with a small group.', outcome: 'Leave with something you discovered together.' },
];
const enquiry = (subject: string) => `mailto:mohdmohnish01@gmail.com?subject=${encodeURIComponent(subject)}`;

function Experiences() {
  const [selected, setSelected] = useState(0);
  const experience = experiences[selected];
  return <section className="study-experiences study-shell" id="experiences" aria-labelledby="experience-title">
    <div className="study-section-head"><p className="study-label">03 / At the table</p><span>Experiences in development</span></div>
    <div className="experience-heading"><h2 id="experience-title">Less watching.<br /><em>More discovering.</em></h2><p>Small, guided experiences where you take part in the making.</p></div>
    <div className="experience-detail">
      <figure className="experience-photo-stack"><img className="is-active" src="/study/field-equipment.jpg" alt="A grinder, scale, dripper, and kettle ready for a hands-on brewing experience" width="1050" height="1400" loading="lazy" /><figcaption>Reference photography / a working brew bench</figcaption></figure>
      <div className="experience-menu"><div className="experience-choices" role="group" aria-label="Explore proposed experiences">{experiences.map((item, index) => <button key={item.title} type="button" aria-pressed={selected === index} aria-controls="experience-description" onClick={() => setSelected(index)}><small>0{index + 1}</small><span>{item.title}</span><span aria-hidden="true">↗</span></button>)}</div>
        <div className="experience-description" id="experience-description" aria-live="polite"><p className="study-label">{experience.kind}</p><p>{experience.text}</p><p className="experience-outcome">{experience.outcome}</p><a className="study-text-link" href={enquiry(`CoffeeMasiha — ${experience.kind}`)}>Enquire about this experience <span aria-hidden="true">↗</span></a></div>
        <p className="experience-status">Venue, dates, and prices to come. Enquiries are not bookings.</p>
      </div>
    </div>
  </section>;
}

export function StudyHome() {
  return <>
    <header className="study-header" id="top"><a className="study-brand" href="#top" aria-label="CoffeeMasiha home"><i className="bean-mark" aria-hidden="true" />CoffeeMasiha<span>by Mohnish</span></a><nav aria-label="Main navigation"><a href="#dream">The idea</a><a href="#cups">Coffees</a><a href="#experiences">Experiences</a></nav><a className="study-header-contact" href="#connect">Let’s talk ↗</a></header>
    <main>
      <Opening />
      <CoffeeStory />
      <MenuSection />
      <Experiences />
      <section className="study-resources study-shell" id="reference" aria-labelledby="resource-title"><div className="resource-heading"><p className="study-label">For the curious</p><h2 id="resource-title">Go a little deeper.</h2><p>Open a guide when you’re ready.</p></div>
        <details className="reference-drawer"><summary><span>Try a tasting</span><small>Three side-by-side studies</small><span className="drawer-plus" aria-hidden="true" /></summary><TastingStudies /></details>
        <details className="reference-drawer"><summary><span>Your brew notebook</span><small>Measure, observe, keep notes</small><span className="drawer-plus" aria-hidden="true" /></summary><BrewLab /></details>
        <details className="reference-drawer" id="beans-library"><summary><span>Find your beans</span><small>Independent Indian roasters</small><span className="drawer-plus" aria-hidden="true" /></summary><ShelfSection /></details>
      </section>
    </main>
    <footer className="study-footer study-shell" id="connect"><div className="footer-inquiry"><div><p className="study-label">A concept by Mohnish</p><h2>A shared table.<br /><em>A new perspective.</em></h2></div><div><p>Help shape a space for coffee, learning, and conversation.</p><a className="study-button" href={enquiry('CoffeeMasiha — let’s explore')}>Start a conversation</a><span>Opens your email app.</span></div></div><div className="study-footer-bottom"><span>In development. No venue or sessions announced.</span><a href="https://www.instagram.com/mohnixh_/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="#top">Back to top ↑</a></div><p className="study-endmark" aria-hidden="true">CoffeeMasiha</p></footer>
  </>;
}
