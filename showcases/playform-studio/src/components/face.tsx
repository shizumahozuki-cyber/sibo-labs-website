import type { Person } from "@/data/people";

/** Portraits cut from paper. They look up when you point at them. */
export function Face({ p }: { p: Person }) {
  const ink = "#0c0a12";
  return (
    <svg viewBox="0 0 300 300" className="face block w-full" aria-hidden="true">
      <rect width="300" height="300" fill={p.bg} />
      {p.head !== 4 && <path d="M56 300q8-66 94-66t94 66Z" fill={p.hair === "#0c0a12" ? "#f3f0ea" : ink} />}
      <g className="face-head">
        {p.top === 0 && <circle cx="150" cy="128" r="92" fill={p.hair} />}
        {p.top === 2 && <path d="M66 130a84 84 0 0 1 168 0v116h-40V150H106v96H66Z" fill={p.hair} />}
        {p.top === 6 && <g fill={p.hair}><path d="M88 74q-54 4-46 96 40 4 60-50Z" className="ear" /><path d="M212 74q54 4 46 96-40 4-60-50Z" className="ear" /></g>}
        {p.head !== 4 && <rect x="126" y="200" width="48" height="58" rx="20" fill={p.skin} />}
        {p.head === 0 && <rect x="84" y="78" width="132" height="152" rx="66" fill={p.skin} />}
        {p.head === 1 && <path d="M84 84h132v82a66 66 0 0 1-132 0Z" fill={p.skin} />}
        {p.head === 2 && <circle cx="150" cy="154" r="72" fill={p.skin} />}
        {p.head === 3 && <path d="M150 238 78 118a72 52 0 0 1 144 0Z" fill={p.skin} />}
        {p.head === 4 && <path d="M150 268c-54 0-60-34-60-60 0-34-12-52-12-82a72 62 0 0 1 144 0c0 30-12 48-12 82 0 26-6 60-60 60Z" fill={p.skin} />}
        {p.top === 1 && <path d="M78 98q6-62 72-62t72 62q-20 14-40 0t-36 0-34 0-34 0Z" fill={p.hair} />}
        {p.top === 3 && <path d="M70 112V84a80 56 0 0 1 160 0v28Z" fill={p.hair} />}
        {p.top === 4 && <path d="M80 134V96a70 62 0 0 1 140 0v38h-14v-22H94v22Z" fill={p.hair} />}
        {p.top === 5 && <g fill={p.hair}><path d="M94 188q0 56 56 56t56-56q-28 14-56 0-28 14-56 0Z" /><path d="M84 92 98 52l18 26 18-34 18 32 20-32 14 34 22-24 8 38Z" /></g>}
        <g className="face-eyes">
          {p.eyes === 3 ? <g fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round"><path d="M108 148q12-12 24 0M168 148q12-12 24 0" /></g> : <g fill={p.head === 4 || p.skin === "#7a4028" ? "#fff" : ink}><circle cx="122" cy="146" r="9" /><circle cx="178" cy="146" r="9" /></g>}
          {p.eyes === 1 && <g fill="none" stroke={ink} strokeWidth="7"><circle cx="122" cy="146" r="24" /><circle cx="178" cy="146" r="24" /><path d="M146 146h8" /></g>}
        </g>
        {p.head === 4 ? <g><ellipse cx="150" cy="206" rx="24" ry="17" fill={ink} /><path d="M150 222v14M150 236q-16 14-30 2M150 236q16 14 30 2" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" /><path className="tongue" d="M140 240h24v14a12 12 0 0 1-24 0Z" fill="#ff5cab" /></g> : <g><path d="M150 150v26h-10" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity=".55" />{p.eyes === 2 ? <ellipse className="mouth" cx="150" cy="198" rx="14" ry="10" fill="#e3173e" /> : <path className="mouth" d="M128 194q22 18 44 0" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" />}</g>}
      </g>
    </svg>
  );
}
