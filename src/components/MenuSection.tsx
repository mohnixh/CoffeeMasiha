import { useState } from 'react';
import { coffees, coffeeImage, type Coffee, type Temperature } from '../data/content';
import { BrewGuide } from './BrewGuide';
import { CoffeeFinder } from './CoffeeFinder';
import { useCoffeeGuide } from '../useCoffeeGuide';

type MenuIdea = { name: string; text: string; image: string; guide?: string };
const coffeeMoods: { label: string; note: string; drinks: MenuIdea[] }[] = [
  { label: 'Something warm', note: 'A familiar beginning', drinks: [
    { name: 'V60 pour-over', text: 'Water poured slowly, a cup made just for you. Pull up to the counter and watch it unfold.', image: 'pour-over', guide: 'pour-over' },
    { name: 'Americano', text: 'Espresso and hot water. A straightforward cup for a conversation, a notebook, or the start of your day.', image: 'hot-americano', guide: 'hot-americano' },
    { name: 'Espresso', text: 'A small cup with plenty to say. Enjoy it slowly, or let it be the beginning of something brighter.', image: 'espresso', guide: 'espresso' },
    { name: 'French press', text: 'Coffee, water, a little time. Pour a cup and settle into the company around you.', image: 'french-press', guide: 'french-press' },
  ] },
  { label: 'Over ice', note: 'For longer afternoons', drinks: [
    { name: 'Iced Americano', text: 'Espresso, water, and ice. Something simple to keep you company while the afternoon takes its time.', image: 'iced-americano', guide: 'iced-americano' },
    { name: 'Cold brew', text: 'Brewed with cool water and patience. Made ahead, poured over ice, enjoyed at your own pace.', image: 'cold-brew', guide: 'cold-brew' },
    { name: 'Japanese iced coffee', text: 'A fresh pour-over meets ice in the carafe. Watch the brew, then take a cool first sip.', image: 'japanese-iced', guide: 'japanese-iced' },
  ] },
  { label: 'Fruit & fizz', note: 'A playful little detour', drinks: [
    { name: 'Espresso tonic', text: 'Espresso meeting tonic over ice. A bittersweet, bubbly direction for our future menu.', image: 'sparkling-espresso' },
    { name: 'Orange & coffee soda', text: 'Coffee, orange, and club soda. A bright idea for days that call for a little sunshine in the glass.', image: 'sparkling-espresso' },
    { name: 'Blueberry cold brew', text: 'Cold brew with a splash of blueberry juice. A fruit-led combination we’re looking forward to exploring.', image: 'cold-brew' },
    { name: 'Cranberry & lime spritz', text: 'Coffee, cranberry, lime, and sparkling water. A lively combination to try at the open counter.', image: 'sparkling-espresso' },
  ] },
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
  const [mood, setMood] = useState(0);
  const [drink, setDrink] = useState(0);
  const collection = coffeeMoods[mood];
  const idea = collection.drinks[drink];
  const featured = coffees.find(coffee => coffee.id === idea.image)!;
  const guide = coffees.find(coffee => coffee.id === idea.guide);
  const [temperature, setTemperature] = useState<Temperature | 'all'>('all');
  const [family, setFamily] = useState('all');
  const [search, setSearch] = useState('');
  const { selected, open, close } = useCoffeeGuide();
  const matches = coffees.filter(coffee => (temperature === 'all' || coffee.temperature === temperature)
    && (family === 'all' || coffee.family === family)
    && `${coffee.name} ${coffee.family} ${coffee.equipment} ${coffee.note}`.toLowerCase().includes(search.trim().toLowerCase()));
  const clear = () => { setTemperature('all'); setFamily('all'); setSearch(''); };
  return <section className="coffee-discovery study-shell" id="cups" aria-labelledby="cups-title">
    <div className="study-section-head"><p className="study-label">01 / Find your cup</p><span>A future café, with an open door.</span></div>
    <div className="coffee-introduction"><h2 id="cups-title">Good coffee.<br /><em>Your kind of everyday.</em></h2><p>Hot, iced, or a little unexpected. Coffee and water at heart; fruit and fizz when the mood calls.</p></div>
    <div className="coffee-selection-tabs" role="group" aria-label="Choose your coffee mood">{coffeeMoods.map((item, index) => <button type="button" key={item.label} aria-pressed={mood === index} aria-controls="selected-coffee" onClick={() => { setMood(index); setDrink(0); }}><small>0{index + 1}</small><span>{item.label}<em>{item.note}</em></span><i aria-hidden="true">↗</i></button>)}</div>
    <div className={`coffee-selection coffee-mood-${mood}`}>
      <figure className="selection-photo" key={idea.name}><img src={coffeeImage(featured)} alt={`${featured.name}, an AI illustration of this style of coffee`} width="800" height="1200" loading="lazy" /><figcaption>{mood === 2 ? 'An idea in the making / illustrative coffee image' : 'Coffee + water / a good place to begin'}</figcaption></figure>
      <div className="selection-copy"><div className="drink-choices" role="group" aria-label={`Explore ${collection.label.toLowerCase()}`}>{collection.drinks.map((item, index) => <button key={item.name} type="button" aria-pressed={drink === index} aria-controls="selected-coffee" onClick={() => setDrink(index)}>{item.name}</button>)}</div>
        <div id="selected-coffee" aria-live="polite"><p className="study-label">{mood === 2 ? 'Flavours we’re exploring' : collection.note}</p><h3>{idea.name}</h3><p>{idea.text}</p>
          {guide ? <button className="study-text-link" type="button" aria-haspopup="dialog" onClick={event => open(guide, event.currentTarget)}>Try brewing it at home <span aria-hidden="true">↗</span></button> : <a className="study-text-link" href="#connect">Bring your own idea <span aria-hidden="true">↗</span></a>}
        </div>
      </div>
    </div>
    <p className="menu-vision-note">A taste of the café we’re imagining. The menu is still taking shape.</p>
    <details className="reference-drawer coffee-library" id="coffee-browser"><summary><span>16 ways to brew</span><small>Explore the home brewing library</small><span className="drawer-plus" aria-hidden="true" /></summary>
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
