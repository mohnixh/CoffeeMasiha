/** Original line studies: growing place, controlled brewing, and sensory comparison. */
export function StudyDiagram({ kind }: { kind: string }) {
  return <svg className="study-diagram" viewBox="0 0 180 110" fill="none" aria-hidden="true">
    <path className="diagram-guide" d="M8 94H172M90 8V102" />
    {kind === 'Provenance' ? <>
      <ellipse cx="90" cy="51" rx="34" ry="43" transform="rotate(27 90 51)" />
      <path d="M108 16C72 33 111 67 72 87M20 65C39 38 44 39 57 48M123 54C138 38 151 40 168 63" />
      <circle cx="37" cy="31" r="3" /><path className="diagram-guide" d="M37 34V72M29 72H45M129 21H161M145 13V29" />
    </> : kind === 'Craft' ? <>
      <path d="M54 16H126L106 61H74L54 16ZM65 16L82 61M114 16L98 61M82 61V73M98 61V73M56 78H124V94H56ZM124 81H137V91H124" />
      <path className="diagram-guide" d="M35 16V61M29 16H41M29 61H41M145 23V53M140 23H150M140 53H150" />
      <circle cx="90" cy="70" r="2" />
    </> : <>
      <circle cx="72" cy="51" r="33" /><circle cx="108" cy="51" r="33" />
      <path d="M90 11V91M50 51H130" className="diagram-guide" />
      <circle cx="90" cy="51" r="4" /><path d="M21 75L33 63M147 39L159 27" />
    </>}
  </svg>;
}
