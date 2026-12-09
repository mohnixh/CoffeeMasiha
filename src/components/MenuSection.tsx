import { useState } from 'react';
import { coffees, coffeeImage, type Coffee, type Temperature } from '../data/content';
import { BrewGuide } from './BrewGuide';
import { CoffeeFinder } from './CoffeeFinder';
import { useCoffeeGuide } from '../useCoffeeGuide';

const startingIds = ['pour-over', 'espresso', 'french-press', 'aeropress', 'cold-brew', 'japanese-iced'];
const spotlights = [
  { id: 'pour-over', title: 'A little clarity.', label: 'Pour slowly. Notice more.', description: 'A paper filter, a measured pour, and room to notice the details. Start here if you enjoy the process as much as the cup.', question: 'What changes as this coffee cools?', recipe: '15 g coffee / 250 g water', gear: 'V60 · paper filter · kettle · scale' },
  { id: 'espresso', title: 'A little intensity.', label: 'Small cup. Full attention.', description: 'A concentrated study in pressure, grind, and yield. Begin with a balanced shot, then explore what a small adjustment can change.', question: 'How does adding a little water change your impression?', recipe: '18 g coffee / about 36 g yield', gear: 'Espresso machine · grinder · scale' },
  { id: 'cold-brew', title: 'A little patience.', label: 'Let time do the work.', description: 'A slow refrigerated steep for a different brewing rhythm. Prepare it ahead, filter carefully, and decide how you like it served.', question: 'How does dilution change the texture you notice?', recipe: 'See the guide for dose, dilution & storage', gear: 'Jar · filter · refrigerator' },
];
const equipment: Record<string, string> = {
  'hot-americano':'Espresso machine', 'long-black':'Espresso machine', espresso:'Espresso machine', ristretto:'Espresso machine',
  'pour-over':'V60 & paper filter', chemex:'Chemex & paper filter', aeropress:'AeroPress', 'french-press':'French press',
  'moka-pot':'Moka pot & hob', turkish:'Cezve & hob', 'iced-americano':'Espresso machine', 'cold-brew':'Jar, filter & fridge',
  'japanese-iced':'Dripper & paper filter', 'iced-aeropress':'AeroPress', 'sparkling-espresso':'Espresso machine', 'nitro-cold-brew':'Dedicated nitro device',
};

export function MenuSection() {
  const [spotlight, setSpotlight] = useState(0);
  const [temperature, setTemperature] = useState<Temperature | 'all'>('all');
  const [family, setFamily] = useState('all');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState(false);
  const { selected, open, close } = useCoffeeGuide();
  const story = spotlights[spotlight];
  const featured = coffees.find(coffee => coffee.id === story.id)!;
  const filtered = temperature !== 'all' || family !== 'all' || search.trim() !== '';
  const matches = coffees.filter(coffee => (temperature === 'all' || coffee.temperature === temperature)
    && (family === 'all' || coffee.family === family)
    && `${coffee.name} ${coffee.family} ${coffee.equipment} ${coffee.note}`.toLowerCase().includes(search.trim().toLowerCase()));
  const collection = filtered || expanded ? matches : startingIds.map(id => coffees.find(coffee => coffee.id === id)!);
  const clear = () => { setTemperature('all'); setFamily('all'); setSearch(''); setExpanded(false); };
  const openCoffee = (coffee: Coffee, trigger: HTMLButtonElement) => open(coffee, trigger);
  return <section className="coffee-discovery study-shell" id="cups" aria-labelledby="cups-title">
    <div className="study-section-head"><p className="study-label">The coffee collection</p><span>{coffees.length} ways to begin / coffee + water</span></div>
    <div className="coffee-introduction"><h2 id="cups-title">Find a cup.<br /><em>Make it your ritual.</em></h2><p>From a small espresso to a slow cold brew. Choose what you want to make, see the tools you need, and follow the process one step at a time.</p></div>
    <article className="coffee-spotlight">
      <div className="spotlight-photo" aria-label="Featured coffee illustration">{spotlights.map((item,index) => <img key={item.id} src={coffeeImage(coffees.find(coffee => coffee.id === item.id)!)} className={spotlight === index ? 'is-active' : ''} alt={spotlight === index ? `${featured.name}, an AI-created coffee illustration` : ''} aria-hidden={spotlight !== index} loading="lazy" width="800" height="1200" />)}<span className="spotlight-image-label" aria-hidden="true">Coffee study / {String(spotlight+1).padStart(2,'0')}</span></div>
      <div className="spotlight-copy"><p className="study-label">{story.label}</p><h3>{story.title}</h3><p>{story.description}</p><dl className="spotlight-facts"><div><dt>The cup</dt><dd>{featured.name}</dd></div><div><dt>Time to allow</dt><dd>{featured.time}</dd></div><div><dt>Starting point</dt><dd>{story.recipe}</dd></div><div><dt>Your tools</dt><dd>{story.gear}</dd></div></dl><p className="spotlight-question"><span>Notice this</span>{story.question}</p><button className="study-button" type="button" onClick={event => openCoffee(featured,event.currentTarget)} aria-haspopup="dialog">Make {featured.name}</button></div>
      <div className="spotlight-choices" role="group" aria-label="Choose a featured coffee">{spotlights.map((item,index) => <button key={item.id} type="button" aria-pressed={spotlight === index} onClick={() => setSpotlight(index)}><span>0{index+1}</span>{coffees.find(coffee => coffee.id === item.id)!.name}<span className="spotlight-choice-line" aria-hidden="true" /></button>)}</div>
    </article>
    <div className="coffee-browse-heading" id="coffee-browser"><div><p className="study-label">Your next cup</p><h3>A method for your moment.</h3></div><a className="study-text-link" href="#coffee-finder">Help me choose</a></div>
    <div className="coffee-filter-bar"><div className="temperature-tabs" role="group" aria-label="Filter coffees by temperature">{([['all','All'],['warm','Warm'],['iced','Iced']] as const).map(([value,label]) => <button key={value} type="button" aria-pressed={temperature === value} onClick={() => setTemperature(value)} aria-controls="coffee-collection">{label}</button>)}</div><label>Method<select value={family} onChange={event => setFamily(event.target.value)}><option value="all">Every method</option>{[...new Set(coffees.map(coffee => coffee.family))].map(value => <option key={value}>{value}</option>)}</select></label><label className="coffee-search">Find a coffee or tool<input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Try French press or kettle…" /></label></div>
    <div className="coffee-result-status"><p role="status" aria-live="polite">{filtered ? `${collection.length} matching ${collection.length === 1 ? 'coffee' : 'coffees'}` : expanded ? `All ${coffees.length} preparations` : 'Six starting points. Find your favourite way in.'}</p>{(filtered || expanded) && <button type="button" onClick={clear}>Reset collection</button>}</div>
    <div className="cups-grid" id="coffee-collection" key={`${temperature}-${family}-${search}-${expanded}`}>{collection.map((coffee,index) => <article className="cup-card" key={coffee.id} style={{animationDelay:`${Math.min(index,5)*45}ms`}}>
      <div className="cup-photo"><img src={coffeeImage(coffee)} alt={`${coffee.name}, an imagined CoffeeMasiha preparation`} loading="lazy" decoding="async" width="800" height="1200" /><span className="cup-number">{String(coffees.indexOf(coffee)+1).padStart(2,'0')}</span><span className="cup-detail">{coffee.temperature === 'warm' ? 'Served warm' : 'Served cold'} / {coffee.family}</span><span className="photo-open-icon" aria-hidden="true"><span className="ui-arrow" /></span></div>
      <div className="cup-card-copy"><p className="eyebrow cup-mood">{coffee.mood}</p><h3>{coffee.name}</h3><p className="cup-note">{coffee.note}</p><dl className="cup-quick-facts"><div><dt>Time</dt><dd>{coffee.time}</dd></div><div><dt>Equipment</dt><dd>{equipment[coffee.id]}</dd></div></dl><div className="cup-footer"><span>Recipe · steps · brew notes</span><span>Make this cup <span className="ui-arrow" aria-hidden="true" /></span></div></div>
      <button className="cup-open" type="button" aria-label={`Make ${coffee.name} — view brewing guide`} aria-haspopup="dialog" onClick={event => openCoffee(coffee,event.currentTarget)} />
    </article>)}</div>
    {collection.length === 0 && <div className="coffee-empty"><h3>A different starting point?</h3><p>No coffees match those choices. Clear the filters to explore again.</p><button type="button" className="study-button" onClick={clear}>Show starting coffees</button></div>}
    {!filtered && <div className="collection-expand"><button type="button" className="study-text-link" aria-expanded={expanded} aria-controls="coffee-collection" onClick={() => setExpanded(!expanded)}>{expanded ? 'Show six starting points' : `Explore all ${coffees.length} coffees`}<span aria-hidden="true">{expanded ? '−' : '+'}</span></button><p>Preparation guides for your own exploration. This is not an ordering menu.</p></div>}
    <p className="collection-caption">Coffee images are AI-created editorial illustrations. Recipes are starting points; beans, equipment, and technique shape the result. Extraction-only times are labelled; allow extra time to heat, grind, and prepare.</p>
    <div id="coffee-finder"><CoffeeFinder onChoose={openCoffee} /></div>
    {selected && <BrewGuide coffee={selected.coffee} key={selected.coffee.id} returnFocus={selected.trigger} onClose={close} />}
  </section>;
}
