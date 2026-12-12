/** The original sunlit room returns as the destination of the coffee story. */
export function TableDream() {
  return <section className="table-dream" id="approach" aria-labelledby="table-title">
    <div className="table-stage">
      <figure className="table-window"><picture><source srcSet="/dream-interior-small.webp 800w, /dream-interior.jpg 1536w" sizes="100vw" /><img src="/dream-interior.jpg" alt="An imagined sunlit coffee space with a stone brewing counter, soft chairs, and a small wooden table" width="1536" height="1024" loading="lazy" /></picture><div className="table-shade" /><figcaption>AI-imagined space / a feeling we’re working towards</figcaption></figure>
      <div className="table-copy"><p className="study-label">03 / Stay a little longer</p><h2 id="table-title">A little sunlight.<br /><em>A place at the table.</em></h2><p>Bring your people. Bring your book.<br />There’s a little room here for your everyday.</p><a href="#connect">Help shape the dream <span aria-hidden="true">↗</span></a></div>
      <span className="table-margin-note" aria-hidden="true">Good coffee. Warm company.</span>
    </div>
  </section>;
}
