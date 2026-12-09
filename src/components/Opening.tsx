export function Opening() {
  return <section className="opening-scroll" aria-labelledby="opening-title">
    <div className="opening-stage">
      <div className="opening-contours" aria-hidden="true"><svg viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">{[0,1,2,3,4,5].map(i=><ellipse key={i} cx="770" cy="470" rx={260+i*95} ry={100+i*75} transform="rotate(-28 770 470)" />)}</svg></div>
      <div className="opening-orbit" aria-hidden="true"><span>WATER. <em>BEAN.</em> WATER.</span><span><em>TIME.</em> CURIOSITY. <em>TIME.</em></span></div>
      <figure className="opening-visual"><picture><source srcSet="/hero-coffee-v2-small.jpg 800w, /hero-coffee-v2.jpg 1536w" sizes="100vw" /><img src="/hero-coffee-v2.jpg" alt="AI-created concept image of black coffee in a handmade cup, lit by warm sunlight" width="1536" height="1024" fetchPriority="high" /></picture><div className="opening-shade" /><figcaption>Black coffee / AI concept image</figcaption></figure>
      <div className="opening-copy"><p className="study-label">Water. Bean. Time.</p><h1 id="opening-title"><span className="title-mask"><span>A slower cup.</span></span><span className="title-mask"><span>A closer <em>look.</em></span></span></h1><div className="opening-bottom"><p>A coffee brewery concept.<br />Black coffee, explored through science, craft, and the senses.</p><a href="#dream" className="opening-link">Explore the idea <span aria-hidden="true">↘</span></a></div></div>
      <div className="opening-echo" aria-hidden="true"><p className="study-label">More than a drink.</p><p>A world<br /><em>to discover.</em></p></div>
      <div className="opening-foot"><span>An idea by Mohnish</span><a href="#dream">Scroll to unfold ↓</a><span>Coffee. Craft. Discovery.</span></div>
    </div>
  </section>;
}
