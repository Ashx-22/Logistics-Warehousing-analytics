const Box = ({ x, y, s = 18 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={s} height={s} rx="2" fill="#d9a35f" stroke="#8a5a2b" />
    <path d={`M${s / 2} 0V${s / 2}`} stroke="#f3d3a4" strokeWidth="3" />
  </g>
);
const Wheel = ({ x, y, r = 14 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y})`}><g className="wheel">
    <circle r={r} fill="#14233D" /><circle r={r / 2.2} fill="#DCEBFF" />
    <path d={`M${-r / 2} 0H${r / 2}M0 ${-r / 2}V${r / 2}`} stroke="#2463C5" strokeWidth="2" />
  </g></g>
);
const Worker = ({ n }: { n: number }) => (
  <g transform="translate(470 296)"><g className={`worker w${n}`}><g className="bob">
    <path className="leg" d="M0 -18L-6 0" stroke="#14233D" strokeWidth="6" strokeLinecap="round" />
    <path className="leg alt" d="M0 -18L6 0" stroke="#14233D" strokeWidth="6" strokeLinecap="round" />
    <rect x="-9" y="-42" width="18" height="26" rx="6" fill="#2463C5" />
    <circle cy="-51" r="8" fill="#e8b48c" /><path d="M-9 -53a9 9 0 0 1 18 0z" fill="#14233D" />
    <g className={`carry c${n}`}><path d="M0 -34L-15 -30" stroke="#e8b48c" strokeWidth="5" strokeLinecap="round" /><Box x={-30} y={-42} /></g>
  </g></g></g>
);
export default function Scene() {
  return (
    <svg viewBox="0 0 560 380" role="img" aria-label="Animated warehouse: workers load a truck while a forklift and conveyor move cartons" className="w-full overflow-hidden rounded-3xl bg-[#DCEBFF]">
      <path d="M40 80L280 25L520 80V235H40Z" fill="#fff" />
      <path d="M28 82L280 22L532 82" fill="none" stroke="#2463C5" strokeWidth="16" strokeLinejoin="round" />
      {[80, 190, 300, 410].map((x) => <g key={x}><rect x={x} y="115" width="80" height="90" rx="3" fill="#b9d2f5" /><path d={`M${x} 135h80M${x} 155h80M${x} 175h80`} stroke="#fff" strokeWidth="3" /></g>)}
      <path d="M0 215H560V380H0Z" fill="#c4d8f6" />
      <g className="forklift"><g transform="translate(70 215)">
        <rect x="20" y="-32" width="54" height="28" rx="6" fill="#2463C5" /><path d="M30 -32V-62H62V-32" fill="none" stroke="#14233D" strokeWidth="5" />
        <path d="M12 -70V-2" stroke="#14233D" strokeWidth="5" />
        <g className="lift"><path d="M12 -8H-24" stroke="#14233D" strokeWidth="5" /><rect x="-26" y="-15" width="36" height="6" fill="#8a5a2b" /><Box x={-25} y={-33} /><Box x={-7} y={-33} /></g>
        <Wheel x={30} y={0} r={10} /><Wheel x={66} y={0} r={10} />
      </g></g>
      <g className="truck">
        <rect x="200" y="175" width="145" height="82" rx="6" fill="#2463C5" /><rect x="208" y="183" width="129" height="66" fill="#14233D" />
        <path d="M197 257H155V222L170 197H197Z" fill="#fff" stroke="#2463C5" strokeWidth="4" /><path d="M165 220L175 205H190V220Z" fill="#9ec0f0" />
        <rect x="155" y="250" width="190" height="10" fill="#14233D" />
        {[0, 1, 2].map((i) => <g key={i} className={`loaded l${i}`}><Box x={215 + i * 32} y={219} s={30} /></g>)}
        <Wheel x={180} y={262} /><Wheel x={285} y={262} /><Wheel x={320} y={262} />
      </g>
      <Box x={482} y={278} /><Box x={501} y={278} /><Box x={492} y={260} />
      <Worker n={0} />
      <g transform="translate(0 340)">
        <rect x="-20" width="420" height="14" rx="7" fill="#14233D" />
        <path className="belt" d="M-10 7H390" stroke="#94a3b8" strokeWidth="4" strokeDasharray="8 12" />
        <g className="parcels">{[-80, 0, 80, 160, 240].map((x) => <Box key={x} x={x} y={-24} s={24} />)}</g>
        <path d="M30 14v24M200 14v24M370 14v24" stroke="#14233D" strokeWidth="6" />
      </g>
      {[[70, 55], [500, 50], [250, 80]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><g className="pin" style={{ animationDelay: `${-i}s` }}><path d="M0 18C-22-6-10-20 0-20S22-6 0 18Z" fill="#2463C5" /><circle cy="-6" r="5" fill="#fff" /></g></g>)}
    </svg>
  );
}
