export function DeskSketch() {
  return <svg className="studio-desk" viewBox="0 0 520 380" aria-hidden="true" focusable="false">
    <path className="desk-floor" d="M33 298Q255 286 484 302" />
    <g className="desk-notebook"><path className="desk-paper-shadow" d="M113 87l248 18-17 200-248-20z" />
      <path className="desk-paper" d="M105 66l249 24-18 197-251-21z" />
      <path className="desk-line" d="M146 91l-17 173M171 131l142 13M168 161l128 10M166 191l141 14M162 222l91 8" />
      <path className="desk-red" d="M285 83l30 4-9 69-12-12-17 9z" />
    </g>
    <g className="desk-cup"><path className="desk-paper" d="M365 214q-3 57 8 68 28 14 55 0l8-68z" />
      <path className="desk-line" d="M434 226q42-7 28 27-10 13-29 8M366 214q37-13 69 0-30 12-69 0" />
      <path className="desk-steam" d="M382 194q-12-16 2-30M401 192q-13-21 2-40M420 195q-12-14 0-28" />
    </g>
    <g className="desk-pencil"><path className="desk-yellow" d="M267 282l103-135 12 9-105 134z" />
      <path className="desk-line" d="M267 282l-4 20 14-12M372 149l7 6" />
    </g>
    <g className="desk-star"><path className="desk-line" d="M75 94l7-30 9 29 28-4-24 16 13 25-25-16-22 15 10-26-24-13z" /></g>
    <path className="desk-line desk-scribble" d="M52 327q28-19 47-3-35 3-27 14 24 8 45-9M121 334l18-4" />
  </svg>;
}

export function StudioCover({ index }: { index: number }) {
  return <div className={'studio-cover studio-cover-' + index % 3} aria-hidden="true">
    <svg viewBox="0 0 640 440" focusable="false">
      {index % 3 === 0 ? <g className="studio-cover-art">
        <path className="art-shadow" d="M143 84l328-19 19 310-329 21z" />
        <path className="art-paper" d="M130 61l326-17 17 311-326 19z" />
        <path className="art-ink" d="M176 121l185-10M177 147l246-15M184 238l232-12M184 266l218-13M187 294l164-9" />
        <path className="art-accent" d="M176 191q109-23 229-12" />
        <path className="art-ink" d="M378 318q24-34 41-8-40 9-20 21 18 6 38-18" />
        <path className="art-tape" d="M264 32l63 2-4 49-62-2z" />
      </g> : index % 3 === 1 ? <g className="studio-cover-art">
        <path className="art-paper" d="M71 80l498 13-5 269-501-6z" />
        <path className="art-ink" d="M98 125l433 12M232 138l-3 191M398 143l-4 190" />
        <path className="art-note" d="M102 158l101-8 10 102-102 8zM263 177l98-3 3 75-98 3zM427 184l99 10-10 124-99-9z" />
        <path className="art-ink" d="M122 185l57-4M125 209l49-4M282 201l54-1M448 218l53 5M444 244l44 5" />
        <path className="art-accent" d="M294 286l17 18 34-42" />
      </g> : <g className="studio-cover-art">
        <path className="art-paper" d="M112 60l409 5-4 320-413-8z" />
        <path className="art-note" d="M137 128l161-1 2 166-163 1z" />
        <path className="art-ink" d="M133 96l113 1M333 145l150 2M333 173l117 1M332 233l126 1M330 261l93 1" />
        <path className="art-accent" d="M181 205q-8-39 25-37 41-11 41 30-4 36-41 37-30 5-25-30z" />
        <path className="art-ink" d="M140 331l104 1M329 317l117 2" />
      </g>}
    </svg><span className="studio-cover-caption">Phác thảo minh họa</span>
  </div>;
}
