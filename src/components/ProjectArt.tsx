import type { ArtKind } from '../data'

const S = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

function Wave() {
  const d = Array.from({ length: 80 }, (_, i) => {
    const x = 12 + i * 3.8
    const y = 62 + Math.sin(i / 4) * 22 * Math.sin(i / 17 + 1) + Math.sin(i * 1.3) * 4
    return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
  }).join(' ')
  return (
    <>
      <path d={d} stroke="#70452F" strokeWidth="2" {...S} />
      {Array.from({ length: 26 }, (_, i) => {
        const h = Math.abs(Math.sin(i * 1.7)) * 38 + 8
        return <rect key={i} x={14 + i * 11.4} y={178 - h} width="7" height={h} rx="2" fill={i % 3 ? '#C99A6B' : '#A87952'} />
      })}
      <text x="14" y="124" fontSize="10" fill="#70452F" fontFamily="ui-monospace,monospace">MFCC → CNN → colony state</text>
    </>
  )
}

function Plc() {
  return (
    <>
      <path d="M40 20V180M280 20V180" stroke="#34251E" strokeWidth="3" {...S} />
      {[50, 100, 150].map((y, i) => (
        <g key={y} stroke="#70452F" strokeWidth="2.4" {...S}>
          <path d={`M40 ${y}H96M96 ${y - 14}V${y + 14}M116 ${y - 14}V${y + 14}M116 ${y}H${i === 1 ? 170 : 200}`} />
          {i === 1 && <path d={`M170 ${y}H190M190 ${y - 14}V${y + 14}M210 ${y - 14}V${y + 14}M210 ${y}H200`} />}
          <path d={`M${i === 1 ? 210 : 200} ${y}H232M232 ${y - 14}Q220 ${y} 232 ${y + 14}M248 ${y - 14}Q260 ${y} 248 ${y + 14}M248 ${y}H280`} stroke="#A87952" />
        </g>
      ))}
      <text x="76" y="40" fontSize="10" fill="#70452F" fontFamily="ui-monospace,monospace">natural language → ladder / ST</text>
    </>
  )
}

function Lattice() {
  const nodes: [number, number][] = []
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) nodes.push([40 + c * 48 + (r % 2) * 24, 34 + r * 44])
  return (
    <>
      {nodes.map(([x, y], i) =>
        nodes.slice(i + 1).map(([x2, y2], j) =>
          Math.hypot(x - x2, y - y2) < 52 ? <line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke="#C99A6B" strokeWidth="1.6" /> : null,
        ),
      )}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 5 === 0 ? 8 : 5.5} fill={i % 5 === 0 ? '#70452F' : i % 3 === 0 ? '#A87952' : '#34251E'} />
      ))}
    </>
  )
}

function Timing() {
  const chans = [[1, 0, 1, 1, 0, 0, 1, 0, 1], [0, 1, 1, 0, 1, 0, 0, 1, 1], [1, 1, 0, 0, 1, 1, 0, 1, 0]]
  return (
    <>
      {chans.map((ch, k) => {
        const y0 = 55 + k * 52
        let d = `M20 ${ch[0] ? y0 - 20 : y0}`
        ch.forEach((v, i) => (d += `H${20 + (i + 1) * 30}${ch[i + 1] !== undefined && ch[i + 1] !== v ? `V${ch[i + 1] ? y0 - 20 : y0}` : ''}`))
        return <path key={k} d={d} stroke={['#70452F', '#A87952', '#34251E'][k]} strokeWidth="2.4" {...S} />
      })}
      <path d="M20 20V180" stroke="rgba(52,37,30,.25)" strokeWidth="1" strokeDasharray="4 4" />
      <text x="22" y="16" fontSize="10" fill="#70452F" fontFamily="ui-monospace,monospace">CH1 · CH2 · CH3 over CAN</text>
    </>
  )
}

function Circuit() {
  return (
    <>
      {[50, 100, 150].map((y) => <path key={y} d={`M20 ${y}H300`} stroke="#34251E" strokeWidth="1.8" />)}
      <rect x="56" y="36" width="28" height="28" rx="4" fill="#FFFDF9" stroke="#70452F" strokeWidth="2" />
      <text x="63" y="56" fontSize="15" fill="#70452F" fontFamily="ui-monospace,monospace">H</text>
      <circle cx="140" cy="50" r="5" fill="#70452F" />
      <path d="M140 50V100" stroke="#70452F" strokeWidth="2" />
      <circle cx="140" cy="100" r="11" fill="#FFFDF9" stroke="#70452F" strokeWidth="2" />
      <path d="M140 89V111M129 100H151" stroke="#70452F" strokeWidth="2" />
      <circle cx="200" cy="100" r="5" fill="#A87952" />
      <path d="M200 100V150" stroke="#A87952" strokeWidth="2" />
      <circle cx="200" cy="150" r="11" fill="#FFFDF9" stroke="#A87952" strokeWidth="2" />
      <path d="M200 139V161M189 150H211" stroke="#A87952" strokeWidth="2" />
      {[50, 100, 150].map((y) => (
        <g key={y}>
          <rect x="256" y={y - 14} width="28" height="28" rx="4" fill="#E9DFD1" stroke="#34251E" strokeWidth="2" />
          <path d={`M262 ${y + 6}Q270 ${y - 10} 278 ${y + 6}M270 ${y + 6}L277 ${y - 6}`} stroke="#34251E" strokeWidth="1.6" fill="none" />
        </g>
      ))}
    </>
  )
}

function Road() {
  return (
    <>
      <path d="M130 20L40 190H280L190 20Z" fill="#5A3A2B" opacity=".85" />
      <path d="M160 24V190" stroke="#E9DFD1" strokeWidth="3" strokeDasharray="12 10" />
      {[[120, 140, 46, 22], [190, 110, 30, 14], [150, 70, 18, 9]].map(([x, y, w, h], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={w / 2.4} ry={h / 2.4} fill="#241710" />
          <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="3" fill="none" stroke="#C99A6B" strokeWidth="2" strokeDasharray="5 3" />
        </g>
      ))}
      <text x="14" y="18" fontSize="10" fill="#70452F" fontFamily="ui-monospace,monospace">YOLOv8 · image → pothole boxes</text>
    </>
  )
}

function Sync() {
  return (
    <>
      <circle cx="100" cy="100" r="42" fill="none" stroke="#70452F" strokeWidth="3" />
      <circle cx="220" cy="100" r="42" fill="none" stroke="#A87952" strokeWidth="3" />
      <path d="M142 86Q160 62 178 86M178 114Q160 138 142 114" stroke="#34251E" strokeWidth="2.6" {...S} />
      <path d="M172 80l7 7-9 3M148 120l-7-7 9-3" stroke="#34251E" strokeWidth="2.6" {...S} />
      {[[100, 100], [220, 100]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="10" fill="#34251E" />)}
    </>
  )
}

function Speech() {
  return (
    <>
      <circle cx="70" cy="120" r="26" fill="#C99A6B" />
      {[[48, 86], [62, 78], [76, 78], [90, 86]].map(([x, y], i) => <rect key={i} x={x - 5} y={y - 22} width="10" height="34" rx="5" fill="#A87952" transform={`rotate(${(i - 1.5) * 10} ${x} ${y + 10})`} />)}
      <path d="M118 100H178" stroke="#34251E" strokeWidth="3" {...S} />
      <path d="M168 90l12 10-12 10" stroke="#34251E" strokeWidth="3" {...S} />
      <rect x="190" y="60" width="104" height="70" rx="16" fill="#FFFDF9" stroke="#70452F" strokeWidth="2.4" />
      <path d="M210 130l-8 22 26-22" fill="#FFFDF9" stroke="#70452F" strokeWidth="2.4" strokeLinejoin="round" />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={206 + i * 14} y={95 - (i % 3 + 1) * 6} width="6" height={(i % 3 + 1) * 12} rx="3" fill="#70452F" />)}
      <text x="14" y="190" fontSize="10" fill="#70452F" fontFamily="ui-monospace,monospace">gesture → speech</text>
    </>
  )
}

const arts = { wave: Wave, plc: Plc, lattice: Lattice, timing: Timing, circuit: Circuit, road: Road, sync: Sync, speech: Speech }

export default function ProjectArt({ kind }: { kind: ArtKind }) {
  const Art = arts[kind]
  return (
    <svg viewBox="0 0 320 200" className="art" role="img" aria-label={`${kind} technical illustration`}>
      <rect width="320" height="200" rx="14" fill="rgba(255,253,249,.7)" />
      <Art />
    </svg>
  )
}
