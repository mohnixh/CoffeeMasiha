import { useState } from 'react';
import { coffees, coffeeImage } from '../data/content';
import { useCoffeeGuide } from '../useCoffeeGuide';
import { BrewGuide } from './BrewGuide';

const studies = [
  { title:'Clarity & texture', label:'Two methods / one coffee', ids:['pour-over','french-press'], question:'What does the filter leave behind?', intro:'Use the same beans in a paper-filtered pour-over and a French press. Compare how each cup feels, then describe what you notice.', observe:['Look at the two brews against the same light.','Compare texture and the sensation after swallowing.','Taste again as both cups cool.'], note:'This compares complete brewing methods, not a single isolated variable.' },
  { title:'Concentration & space', label:'One espresso / a little water', ids:['espresso','hot-americano'], question:'What happens when a coffee opens up?', intro:'Split a balanced espresso into two equal portions. Leave one as it is; add a measured amount of warm water to the other. Compare small sips.', observe:['Smell both cups before you taste.','Notice how intensity and texture change.','Record your preferred dilution, without ranking the coffee itself.'], note:'Adding water changes beverage strength; it does not re-extract the grounds.' },
  { title:'Two kinds of cold', label:'Hot over ice / a refrigerated steep', ids:['japanese-iced','cold-brew'], question:'Can you taste the different journeys?', intro:'Plan a cold brew ahead, then make a fresh Japanese iced coffee from the same beans. Serve them at a similar temperature and compare.', observe:['Use the recipe guides and record any dilution.','Describe aroma, texture, and finish in your own words.','Ask which method you would choose for a different occasion.'], note:'Methods, time, and recipes differ. Treat this as exploration, not a controlled extraction test.' },
];

export function TastingStudies() {
  const [index,setIndex] = useState(0);
  const study = studies[index];
  const {selected,open,close} = useCoffeeGuide();
  return <section className="tasting-studies study-shell" id="tasting" aria-labelledby="tasting-title">
    <div className="study-section-head"><p className="study-label">A tasting you can try at home</p><span>Compare. Describe. Discover.</span></div>
    <div className="tasting-heading"><h2 id="tasting-title">Two cups.<br /><em>A better question.</em></h2><p>You do not need an expert palate. Start with a comparison, a little attention, and something to write on.</p></div>
    <div className="tasting-tabs" role="group" aria-label="Choose a tasting study">{studies.map((item,i) => <button type="button" key={item.title} aria-pressed={index===i} aria-controls="tasting-panel" onClick={() => setIndex(i)}><span>0{i+1}</span>{item.title}</button>)}</div>
    <div className="tasting-panel" id="tasting-panel"><div className="tasting-cups" key={study.title}>{study.ids.map((id,i) => {const coffee=coffees.find(item=>item.id===id)!;return <article key={id}><div className="tasting-photo"><img src={coffeeImage(coffee)} alt={`${coffee.name}, AI-created editorial illustration`} width="800" height="1200" loading="lazy" /><span aria-hidden="true">{i===0?'A':'B'}</span></div><h3>{coffee.name}</h3><button type="button" className="study-text-link" aria-haspopup="dialog" onClick={event=>open(coffee,event.currentTarget)}>Open recipe <span className="sr-only">for {coffee.name}</span><span className="ui-arrow" aria-hidden="true" /></button></article>;})}</div><div className="tasting-instructions" aria-live="polite"><p className="study-label">{study.label}</p><h3>{study.question}</h3><p>{study.intro}</p><ol>{study.observe.map(item=><li key={item}>{item}</li>)}</ol><p className="tasting-note">{study.note}</p><a className="study-text-link" href="#practice">Record your observations <span className="ui-arrow" aria-hidden="true" /></a></div></div>
    {selected && <BrewGuide coffee={selected.coffee} key={selected.coffee.id} returnFocus={selected.trigger} onClose={close} />}
  </section>;
}
