import type { CSSProperties } from 'react';

const chapters = [
  { id: 'bean', label: 'The bean', first: 'A small bean.', second: 'A whole world.', text: 'Black coffee. Open curiosity. A brewery concept exploring the science, craft, and senses of coffee.', note: 'Origin / character / possibility', link: '#cups', action: 'Find your cup' },
  { id: 'brewer', label: 'The brew', first: 'Made slowly.', second: 'Understood deeply.', text: 'Coffee, water, a little attention. Change one measure. Discover a different cup.', note: 'Weigh / grind / pour', link: '#practice', action: 'Explore the brew notebook' },
  { id: 'cup', label: 'The discovery', first: 'A closer taste.', second: 'A new perspective.', text: 'Notice the aroma. Compare the texture. Share what you find. The discovery is yours.', note: 'Taste / compare / share', link: '#experiences', action: 'Discover the experiences' },
];

function CoffeeObject({ name, priority = false }: { name: string; priority?: boolean }) {
  return <img src={`/journey/${name}-1000.webp`} srcSet={`/journey/${name}-640.webp 640w, /journey/${name}-1000.webp 1000w`} sizes="(max-width:700px) 88vw, 48vw" alt="" width="1000" height="1000" fetchPriority={priority ? 'high' : 'auto'} decoding="async" />;
}

/** Real HTML content first; the shared scroll clock enhances it into one scene. */
export function CoffeeJourney() {
  return <>
    <section className="coffee-journey" id="dream" aria-label="From bean to cup">
      <div className="journey-stage">
        <div className="journey-topline" aria-hidden="true"><span>Black coffee. Open curiosity.</span><span>CM / A study in coffee</span></div>
        <div className="journey-scenes">
          {chapters.map((chapter, index) => <article className={`journey-chapter journey-${chapter.id}`} key={chapter.id} aria-labelledby={`journey-title-${index}`}>
            <div className="journey-copy"><p className="study-label"><span>0{index + 1}</span> / {chapter.label}</p>
              {index === 0 ? <h1 id={`journey-title-${index}`}>{chapter.first}<br /><em>{chapter.second}</em></h1> : <h2 id={`journey-title-${index}`}>{chapter.first}<br /><em>{chapter.second}</em></h2>}
              <p className="journey-description">{chapter.text}</p>
              <a className="journey-link" href={chapter.link}>{chapter.action}<span aria-hidden="true">↗</span></a>
            </div>
            <figure className="journey-art" aria-label={index === 0 ? 'Sculptural study of a roasted coffee bean' : index === 1 ? 'A glass pour-over dripper and coffee carafe' : 'Black coffee in a handmade ceramic cup'}>
              <div className="journey-orbits" aria-hidden="true"><i /><i /><i /><span className="orbit-point" /></div>
              <div className="object-shadow" aria-hidden="true" />
              <div className="journey-object" aria-hidden="true">
                {index === 1 ? <><div className="brewer-upper"><CoffeeObject name="brewer" /></div><div className="brewer-lower"><CoffeeObject name="brewer" /></div></> : <CoffeeObject name={chapter.id} priority={index === 0} />}
              </div>
              {index > 0 && <svg className="journey-stream" viewBox="0 0 600 600" aria-hidden="true"><path d={index === 1 ? 'M292 -20 C282 45 306 80 292 140' : 'M315 -20 C300 85 285 155 282 244'} /></svg>}
              {index === 2 && <svg className="journey-steam" viewBox="0 0 600 600" aria-hidden="true"><path d="M270 260 C225 220 290 200 255 153" /><path d="M310 260 C270 220 345 182 308 123" /></svg>}
              <div className="object-annotation" aria-hidden="true"><span>0{index + 1}</span><i /><small>{chapter.note}</small></div>
              <figcaption>AI concept study / {chapter.label.toLowerCase()}</figcaption>
            </figure>
          </article>)}
          <div className="journey-particles" aria-hidden="true">{Array.from({length:14}, (_, index) => <i key={index} style={{'--x': `${((index * 47) % 100) - 50}px`, '--y': `${((index * 37) % 140) - 70}px`, '--turn': `${index * 43}deg`, '--size': `${3 + index % 4}px`} as CSSProperties} />)}</div>
        </div>
        <div className="journey-footer"><span className="journey-scroll-hint">Scroll to discover <span aria-hidden="true">↓</span></span><nav className="journey-steps" aria-label="Coffee journey chapters">{chapters.map((chapter, index) => <button type="button" key={chapter.id} data-journey-step={index} aria-label={`View ${chapter.label.toLowerCase()}`}><small>0{index + 1}</small><span>{chapter.label}</span><i aria-hidden="true" /></button>)}</nav><a href="#cups" className="journey-skip">Explore coffees ↗</a></div>
      </div>
    </section>
    <section className="journey-manifest" aria-label="The CoffeeMasiha idea"><p className="study-label">The CoffeeMasiha idea</p><p>Coffee is the beginning.<br /><em>Understanding is the experience.</em></p><span>Origin. Craft. Discovery.</span></section>
  </>;
}
