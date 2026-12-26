import { useId, type CSSProperties } from "react";

function Blossom({ x, y, scale = 1, color = "#f7a3c0", rotate = 0 }: { x: number; y: number; scale?: number; color?: string; rotate?: number }) {
  return <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`rotate(${i * 45})`}>
      <path d="M0 1 C-13 -9 -15 -30 -5 -33 C2 -37 8 -29 7 -23 C13 -30 17 -20 10 -12 Z" fill={color} stroke="#d8799b" strokeWidth=".8"/>
      <path d="M0 -3 Q-3 -15 -4 -25" fill="none" stroke="#df86a6" strokeWidth=".8"/>
    </g>)}
    <circle r="8" fill="#e9b66b" stroke="#c99155" strokeWidth="1"/>
    {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={Math.cos(i * 2.4) * 5} cy={Math.sin(i * 2.4) * 5} r="1.1" fill="#a96e42"/>)}
  </g>;
}

function Leaf({ x, y, rotate = 0, scale = 1 }: { x: number; y: number; rotate?: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <path d="M0 0 Q-23 -14 -13 -43 Q10 -29 0 0" fill="#99ae8d" stroke="#758c70" strokeWidth="1"/>
    <path d="M0 0 Q-8 -19 -13 -39" fill="none" stroke="#71886c" strokeWidth="1"/>
  </g>;
}

export function LetterArt({ className = "" }: { className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return <svg className={className} viewBox="0 0 520 490" role="img" aria-label="Illustrated pink envelope surrounded by flowers">
    <defs>
      <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fffaf2"/><stop offset="1" stopColor="#fce4db"/></linearGradient>
      <linearGradient id={`${id}-env`} x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#ffc1d4"/><stop offset="1" stopColor="#ef81a7"/></linearGradient>
      <filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="180%"><feGaussianBlur stdDeviation="12"/></filter>
    </defs>
    <ellipse cx="263" cy="410" rx="170" ry="21" fill="#bb6c89" opacity=".19" filter={`url(#${id}-shadow)`}/>
    <g className="art-envelope" transform="rotate(-8 260 260)">
      <path d="M91 215 Q91 208 100 201 L250 102 Q260 95 271 103 L424 205 Q432 210 432 221 V362 Q432 376 417 376 H105 Q91 376 91 362Z" fill="#ef8eae" stroke="#c86f91" strokeWidth="2"/>
      <g transform="rotate(3 260 230)">
        <rect x="123" y="128" width="272" height="211" rx="5" fill={`url(#${id}-paper)`} stroke="#d6a8a1" strokeWidth="1.5"/>
        <rect x="136" y="141" width="246" height="181" rx="2" fill="none" stroke="#e7c7b7"/>
        <path d="M173 182 Q203 169 232 180 T296 180 T350 175 M166 197 Q200 185 229 196 T290 194 T350 192 M177 212 Q204 205 229 212 T287 210 T339 209" fill="none" stroke="#c88a91" strokeWidth="1.5" strokeLinecap="round" opacity=".7"/>
        <path d="M258 162 C245 151 234 143 240 135 C248 125 258 137 258 137 C267 124 281 133 276 144 C273 150 265 157 258 162Z" fill="#e89bb0"/>
      </g>
      <path d="M91 218 L260 315 L432 218 V362 Q432 376 417 376 H105 Q91 376 91 362Z" fill={`url(#${id}-env)`} stroke="#c86f91" strokeWidth="1.7"/>
      <path d="M94 371 L234 271 Q261 251 286 271 L429 371" fill="#f4a2bb" stroke="#d7799b" strokeWidth="1.5"/>
      <path d="M100 362 L230 274 M420 362 L292 275" fill="none" stroke="#ffe0e9" strokeWidth="1.5" opacity=".8"/>
      <g transform="translate(260 293)">
        <path d="M0 19 C-8 12 -22 3 -20 -7 C-17 -20 -4 -19 0 -10 C7 -22 23 -18 22 -6 C20 4 8 14 0 19Z" fill="#d85d89" stroke="#bd4d78" strokeWidth="1.5"/>
        <path d="M-12 -8 Q-10 -14 -4 -12" stroke="#ffbed1" strokeWidth="2" fill="none" strokeLinecap="round"/>
      </g>
    </g>
    <g className="art-botanical">
      <path d="M102 397 Q59 340 67 265 M105 398 Q87 327 111 286 M390 407 Q443 358 453 286 M386 407 Q412 352 398 310" fill="none" stroke="#758c70" strokeWidth="2.5"/>
      <Leaf x={79} y={349} rotate={-55}/><Leaf x={91} y={370} rotate={38}/><Leaf x={68} y={309} rotate={-45} scale={.8}/>
      <Leaf x={100} y={385} rotate={56}/><Leaf x={425} y={364} rotate={57}/><Leaf x={436} y={338} rotate={-30}/><Leaf x={404} y={392} rotate={-55}/>
      <Blossom x={66} y={270} scale={1.05} rotate={15}/><Blossom x={112} y={302} scale={.78} color="#ffd0df"/>
      <Blossom x={452} y={288} scale={1.08} color="#f6a5c1"/><Blossom x={398} y={320} scale={.72} color="#ffd1df"/>
      <Blossom x={80} y={390} scale={.7} color="#ffc4d7"/><Blossom x={422} y={390} scale={.66}/>
    </g>
    <g fill="#df8fa9">
      <path d="M67 164 Q73 181 89 186 Q73 191 67 207 Q61 191 45 186 Q61 181 67 164Z"/>
      <path d="M433 132 Q437 145 449 149 Q437 153 433 166 Q429 153 417 149 Q429 145 433 132Z"/>
      <path d="M386 72 Q389 82 398 85 Q389 88 386 98 Q383 88 374 85 Q383 82 386 72Z"/>
    </g>
    <g fill="#f3a6bf"><circle cx="102" cy="126" r="3"/><circle cx="461" cy="190" r="3"/><circle cx="154" cy="78" r="2.5"/></g>
  </svg>;
}

export function Bouquet({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 250 230" role="img" aria-label="A small illustrated flower bouquet">
    <g stroke="#71886c" strokeWidth="2.4" fill="none">
      <path d="M124 209 Q92 132 67 68"/><path d="M124 209 Q130 113 133 43"/><path d="M124 209 Q153 133 187 82"/>
    </g>
    <Leaf x={106} y={151} rotate={-55}/><Leaf x={132} y={151} rotate={52}/><Leaf x={91} y={119} rotate={-40}/><Leaf x={151} y={133} rotate={65}/>
    <Blossom x={65} y={68} scale={1.1} color="#ffc1d6"/><Blossom x={133} y={43} scale={1.16}/><Blossom x={188} y={82} scale={.96} color="#ffd5e3"/>
    <path d="M124 181 Q92 157 97 181 Q100 195 124 184 Q148 160 152 176 Q157 190 125 184 M124 184 L107 211 M125 184 L144 211" fill="none" stroke="#dc7299" strokeWidth="4" strokeLinecap="round"/>
  </svg>;
}

export function FloatingHearts() {
  return <div className="floating-hearts" aria-hidden="true">{Array.from({ length: 6 }, (_, i) =>
    <span key={i} style={{ "--i": i } as CSSProperties}>♥</span>)}</div>;
}
