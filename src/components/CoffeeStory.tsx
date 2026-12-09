const chapters = [
  { id: 'origin', label: 'Origin', title: <>Every bean.<br /><em>A place.</em></>, text: 'Discover the people, landscapes, and processing choices behind the cup.', detail: 'Producer / place / process', image: '/study/bean-selection.jpg', alt: 'Coffee beans being poured into a hand grinder' },
  { id: 'brew', label: 'Brew', title: <>Small measures.<br /><em>Real differences.</em></>, text: 'Weigh, grind, pour. Change one variable and explore what it changes.', detail: 'Coffee / water / time', image: '/study/brewing-practice.jpg', alt: 'A brewer measuring a careful pour into a coffee dripper' },
  { id: 'taste', label: 'Taste', title: <>Two cups.<br /><em>A conversation.</em></>, text: 'Compare aroma, texture, and finish. Learn to describe what you notice.', detail: 'Observe / compare / share', image: '/study/shared-pour.jpg', alt: 'Fresh black coffee being poured into a shared tasting cup' },
];

export function CoffeeStory() {
  return <section className="coffee-story" id="dream" aria-labelledby="story-title">
    <div className="story-stage">
      <div className="story-heading"><p className="study-label" id="story-title">01 / The idea</p><p>Coffee is the beginning.<br /><span>Understanding is the experience.</span></p><a href="#cups">Explore the coffees <span aria-hidden="true">↗</span></a></div>
      <div className="story-chapters">{chapters.map((chapter, index) => <article className="story-chapter" id={`story-${chapter.id}`} key={chapter.id}>
        <div className="story-copy"><p className="study-label">0{index + 1} / {chapter.label}</p><h2>{chapter.title}</h2><p>{chapter.text}</p><span className="story-measure">{chapter.detail}</span></div>
        <figure className="story-photo"><img src={chapter.image} alt={chapter.alt} width="800" height="1000" loading="lazy" /><figcaption>Process reference / {chapter.label.toLowerCase()}</figcaption></figure>
      </article>)}</div>
      <div className="story-progress" aria-hidden="true">{chapters.map((chapter, index) => <span key={chapter.id}><small>0{index + 1}</small>{chapter.label}<i /></span>)}</div>
    </div>
  </section>;
}
