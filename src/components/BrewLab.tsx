import { useState } from 'react';

const lenses = {
  aroma: { name: 'Aroma', prompt: 'Before the first sip.', text: 'Notice the dry grounds, then the brewed coffee. Describe a familiar association in your own words. Compare again as the cup cools.' },
  texture: { name: 'Texture', prompt: 'Pay attention to the shape of the sip.', text: 'Does the coffee feel light, rounded, silky, or drying? Separate what you feel in the mouth from the flavours you recognise.' },
  finish: { name: 'Finish', prompt: 'Stay with what remains.', text: 'After swallowing, notice which sensations linger and how they change. Record what you perceive before deciding what you prefer.' },
};

export function BrewLab() {
  const [dose, setDose] = useState(18);
  const [ratio, setRatio] = useState(16);
  const [lens, setLens] = useState<keyof typeof lenses>('aroma');
  const [notes, setNotes] = useState('');
  const [exported, setExported] = useState(false);
  const water = dose * ratio;
  const download = () => {
    const text = `CoffeeMasiha — brew study\nCoffee: ${dose} g\nWater added: ${water} g\nRatio: 1:${ratio}\nObservation focus: ${lenses[lens].name}\n\n${notes || 'No observations recorded.'}\n\nA starting calculation for filter brewing, not a universal recipe. Change one variable at a time.\n`;
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url; anchor.download = 'coffeemasiha-brew-study.txt'; anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setExported(true);
  };
  return <section className="study-lab study-shell" id="practice" aria-labelledby="lab-title">
    <div className="study-section-head"><p className="study-label">The practice / a small experiment</p><span>Precision creates room for discovery.</span></div>
    <div className="lab-heading"><h2 id="lab-title">Change one thing.<br /><em>Notice everything.</em></h2><p>A scale gives you a repeatable starting point. Your senses tell you what to explore next. Begin with a filter-brew ratio, then make notes about the cup.</p></div>
    <div className="lab-bench">
      <div className="lab-controls"><span className="study-label">Set your starting point</span>
        <label htmlFor="lab-dose">Coffee dose <output htmlFor="lab-dose">{dose} <small>g</small></output></label>
        <input id="lab-dose" type="range" min="10" max="30" step="1" value={dose} onChange={event => { setDose(Number(event.target.value)); setExported(false); }} />
        <div className="range-ends"><span>10 g</span><span>30 g</span></div>
        <label htmlFor="lab-ratio">Coffee : water <output htmlFor="lab-ratio">1 : {ratio}</output></label>
        <input id="lab-ratio" type="range" min="12" max="20" step="1" value={ratio} onChange={event => { setRatio(Number(event.target.value)); setExported(false); }} />
        <div className="range-ends"><span>1 : 12</span><span>1 : 20</span></div>
        <p className="lab-caution">A calculation for water added, not final drink yield or a prediction of flavour. Keep the bean, grind, temperature, and technique consistent when comparing ratios.</p>
      </div>
      <div className="lab-vessel">
        <svg viewBox="0 0 240 260" fill="none" aria-hidden="true"><defs><clipPath id="study-vessel"><path d="M55 45H185L171 222Q170 234 158 234H82Q70 234 69 222Z" /></clipPath></defs><g clipPath="url(#study-vessel)"><rect className="vessel-liquid" x="55" y={234 - water / 600 * 170} width="130" height={water / 600 * 170} /></g><path d="M47 35H193M55 45H185L171 222Q170 234 158 234H82Q70 234 69 222Z" stroke="currentColor" strokeWidth="1.2" /><path d="M195 78H213V171H181" stroke="currentColor" />{[0,1,2,3,4,5].map(i => <path key={i} d={`M76 ${72+i*26}h${i%2 ? 8 : 15}`} stroke="currentColor" />)}<path d="M35 250H205" stroke="currentColor" opacity=".4" /></svg>
        <output className="water-output" htmlFor="lab-dose lab-ratio" aria-live="polite"><strong>{water}</strong><span>grams of water</span></output>
        <span className="study-label">{dose} g × {ratio} = {water} g</span>
      </div>
      <div className="lab-notebook"><span className="study-label">Your sensory notebook</span><div className="lens-controls" role="group" aria-label="Choose an observation focus">{Object.entries(lenses).map(([key, value]) => <button type="button" key={key} aria-pressed={lens === key} onClick={() => { setLens(key as keyof typeof lenses); setExported(false); }}>{value.name}</button>)}</div><div className="lens-prompt" aria-live="polite"><h3>{lenses[lens].prompt}</h3><p>{lenses[lens].text}</p></div><label htmlFor="lab-notes">What did you notice?</label><textarea data-lenis-prevent id="lab-notes" rows={3} maxLength={2000} placeholder="An aroma, a texture, a question…" value={notes} onChange={event => { setNotes(event.target.value); setExported(false); }} /><div className="notebook-actions"><button className="study-text-link" type="button" onClick={download}>Download your notes</button><span role="status">{exported ? 'Notes downloaded.' : 'Kept here until you leave or reload.'}</span></div></div>
    </div>
    <p className="lab-footnote">Observation comes before judgement. There is no single correct tasting note. For a shared descriptive vocabulary, explore the <a href="https://worldcoffeeresearch.org/resources/sensory-lexicon" target="_blank" rel="noreferrer">World Coffee Research Sensory Lexicon</a>.</p>
  </section>;
}
