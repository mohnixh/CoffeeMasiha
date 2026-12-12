import { useState } from 'react';
import { coffees, coffeeImage, type Coffee, type Temperature } from '../data/content';
import { BrewGuide } from './BrewGuide';
import { CoffeeFinder } from './CoffeeFinder';
import { useCoffeeGuide } from '../useCoffeeGuide';

const startingCoffees = [
  { id: 'pour-over', label: 'Pour-over', mood: 'Light & unhurried', title: 'Let the details linger.', text: 'A gentle pour, a clear cup. Take your time with the quieter notes.', note: 'Clarity / a little patience' },
  { id: 'espresso', label: 'Espresso', mood: 'Small & expressive', title: 'A whole world, held small.', text: 'A short, concentrated cup. Notice how much a little can hold.', note: 'Intensity / a brief pause' },
  { id: 'cold-brew', label: 'Cold brew', mood: 'Cool & patient', title: 'Give time its own way.', text: 'Cool water and a long rest. A softer pace, a different expression.', note: 'Time / a softer edge' },
];
const equipment: Record<string, string> = {
  'hot-americano':'Espresso machine', 'long-black':'Espresso machine', espresso:'Espresso machine', ristretto:'Espresso machine',
  'pour-over':'V60 & paper filter', chemex:'Chemex & paper filter', aeropress:'AeroPress', 'french-press':'French press',
  'moka-pot':'Moka pot & hob', turkish:'Cezve & hob', 'iced-americano':'Espresso machine', 'cold-brew':'Jar, filter & fridge',
  'japanese-iced':'Dripper & paper filter', 'iced-aeropress':'AeroPress', 'sparkling-espresso':'Espresso machine', 'nitro-cold-brew':'Dedicated nitro device',
};

function CoffeeCard({ coffee, open }: { coffee: Coffee; open: (coffee: Coffee, trigger: HTMLButtonElement) => void }) {
  return <article className="cup-card"><div className="cup-photo"><img src={coffeeImage(coffee)} alt={`${coffee.name}, AI-created editorial illustration`} loading="lazy" width="800" height="1200" /><span className="cup-detail">{coffee.family}</span><span className="photo-open-icon" aria-hidden="true"><span className="ui-arrow" /></span></div><div className="cup-card-copy"><h3>{coffee.name}</h3><p className="cup-note">{coffee.mood}</p><div className="cup-footer"><span>{coffee.time} · {equipment[coffee.id]}</span><span aria-hidden="true">↗</span></div></div><button className="cup-open" type="button" aria-label={`Make ${coffee.name} — view brewing guide`} aria-haspopup="dialog" onClick={event=>open(coffee,event.currentTarget)} /></article>;
}

export function MenuSection() {
  const [starting, setStarting] = useState(0);
  const firstCup = startingCoffees[starting];
  const featured = coffees.find(coffee => coffee.id === firstCup.id)!;
  const [temperature, setTemperature] = useState<Temperature | 'all'>('all');
  const [family, setFamily] = useState('all');
  const [search, setSearch] = useState('');
  const { selected, open, close } = useCoffeeGuide();
  const matches = coffees.filter(coffee => (temperature === 'all' || coffee.temperature === temperature)
    && (family === 'all' || coffee.family === family)
    && `${coffee.name} ${coffee.family} ${coffee.equipment} ${coffee.note}`.toLowerCase().includes(search.trim().toLowerCase()));
  const clear = () => { setTemperature('all'); setFamily('all'); setSearch(''); };
  return <section className="coffee-discovery study-shell" id="cups" aria-labelledby="cups-title">
    <div className="study-section-head"><p className="study-label">02 / From the idea to your cup</p><span>One idea. Many expressions.</span></div>
    <div className="coffee-introduction"><h2 id="cups-title">Where will your<br /><em>curiosity take you?</em></h2><p>Start with a cup that feels like you.<br />We’ll help you make it your own.</p></div>
    <div className="coffee-selection">
      <figure className="selection-photo" key={firstCup.id}><img src={coffeeImage(featured)} alt={`${featured.name}, AI-created coffee study`} width="800" height="1200" loading="lazy" /><figcaption>0{starting + 1} / {firstCup.note}</figcaption></figure>
      <div className="selection-copy" id="selected-coffee" aria-live="polite"><p className="study-label">{featured.name}</p><h3>{firstCup.title}</h3><p>{firstCup.text}</p><span className="selection-equipment">{featured.time} <i aria-hidden="true">/</i> {equipment[featured.id]}</span><button className="study-text-link" type="button" aria-haspopup="dialog" onClick={event => open(featured, event.currentTarget)}>Make this cup <span aria-hidden="true">↗</span></button></div>
    </div>
    <div className="coffee-selection-tabs" role="group" aria-label="Choose a starting coffee">{startingCoffees.map((coffee, index) => <button type="button" key={coffee.id} aria-pressed={starting === index} aria-controls="selected-coffee" onClick={() => setStarting(index)}><small>0{index + 1}</small><span>{coffee.label}<em>{coffee.mood}</em></span><i aria-hidden="true">↗</i></button>)}</div>
    <details className="reference-drawer coffee-library" id="coffee-browser"><summary><span>Explore all 16 methods</span><small>Find a coffee for your equipment</small><span className="drawer-plus" aria-hidden="true" /></summary>
      <div className="coffee-filter-bar"><div className="temperature-tabs" role="group" aria-label="Filter coffees by temperature">{([['all','All'],['warm','Warm'],['iced','Iced']] as const).map(([value,label])=><button key={value} type="button" aria-pressed={temperature===value} onClick={()=>setTemperature(value)} aria-controls="coffee-collection">{label}</button>)}</div><label>Method<select value={family} onChange={event=>setFamily(event.target.value)}><option value="all">Every method</option>{[...new Set(coffees.map(c=>c.family))].map(value=><option key={value}>{value}</option>)}</select></label><label className="coffee-search">Find a coffee or tool<input type="search" value={search} onChange={event=>setSearch(event.target.value)} placeholder="Try French press or kettle…" /></label></div>
      <div className="coffee-result-status"><p role="status">{matches.length} matching {matches.length===1?'coffee':'coffees'}</p><button type="button" onClick={clear}>Reset filters</button></div>
      <div className="cups-grid" id="coffee-collection" key={`${temperature}-${family}-${search}`}>{matches.map(coffee=><CoffeeCard key={coffee.id} coffee={coffee} open={open} />)}</div>
      {matches.length===0 && <p className="coffee-empty">No coffees match. Try another method or reset the filters.</p>}
      <div id="coffee-finder"><CoffeeFinder onChoose={open} /></div>
    </details>
    <p className="collection-caption">Guides for brewing at home · AI coffee illustrations.</p>
    {selected && <BrewGuide coffee={selected.coffee} key={selected.coffee.id} returnFocus={selected.trigger} onClose={close} />}
  </section>;
}
