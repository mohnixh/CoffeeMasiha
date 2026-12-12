/** Decorative only. The shared scroll clock draws the thread in the page gutter. */
export function StoryThread() {
  return <svg className="story-thread" aria-hidden="true" focusable="false">
    <path className="story-thread-track" fill="none" />
    <path className="story-thread-ink" fill="none" />
    <g className="story-thread-bean"><ellipse rx="5.5" ry="9" /><path d="M1 -7 C-5 -3 5 2 -1 7" fill="none" /></g>
  </svg>;
}
