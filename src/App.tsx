import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useEngineSound } from './useEngineSound'

const images = {
  hero: ['hero', 'White 911 GT3 RS in a dark studio, seen from the front three-quarter angle'],
  reveal: ['reveal', 'White 911 GT3 RS in profile in a dark studio'],
  aero: ['aero', 'Close-up of the black swan-neck wing and rear fender'],
  engine: ['engine', 'Illustrative studio rendering of a horizontally opposed six-cylinder engine'],
  cockpit: ['cockpit', 'Driver-side view of the steering wheel and dark cockpit'],
  track: ['track', 'White 911 GT3 RS driving on a circuit at dusk'],
  rear: ['rear', 'Rear three-quarter view with illuminated red taillights'],
} as const
type ImageAsset = readonly [string, string]
const chapters = ['The introduction', 'Full vehicle reveal', 'Aerodynamic mastery', 'Heart of the machine', 'The cockpit', 'The track experience', 'Specifications', 'The final reveal']
const nav = [['Home', 'home'], ['Engineering', 'engineering'], ['Heritage', 'heritage'], ['Gallery', 'gallery'], ['Specifications', 'specifications']]
const chapterId = (n: number) => `chapter-${String(n).padStart(2, '0')}`
const button = 'inline-flex min-h-11 items-center justify-center gap-3 border border-white/25 px-5 py-2.5 text-sm font-semibold tracking-wide text-white transition hover:border-white hover:bg-white/10'
const primary = `${button} border-[#b90500] bg-[#b90500] hover:border-[#d20600] hover:bg-[#d20600]`
const kicker = 'font-mono text-xs font-medium uppercase tracking-[.24em] text-[#c6c6c6]'
const shell = 'mx-auto w-full max-w-[1600px] px-5 sm:px-9 lg:px-16'
const heading = 'font-display text-[clamp(3.5rem,8vw,8.4rem)] leading-[.81] font-bold uppercase tracking-[-.028em]'

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === 'down' ? <path d="M12 4v15m-5-5 5 5 5-5"/> : name === 'right' ? <path d="M4 12h15m-6-6 6 6-6 6"/> : name === 'left' ? <path d="M20 12H5m6-6-6 6 6 6"/> : name === 'diagonal' ? <path d="M6 18 18 6M8 6h10v10"/> : name === 'menu' ? <path d="M3 8h18M9 16h12"/> : name === 'close' ? <path d="m6 6 12 12M18 6 6 18"/> : name === 'play' ? <path d="m9 5 12 7-12 7z"/> : <><path d="M3 9h4l5-4v14l-5-4H3z"/>{name === 'sound' ? <path d="M16 9a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/> : <path d="m16 10 5 5m0-5-5 5"/>}</>}
  </svg>
}

function Brand() {
  return <a href="#/home" aria-label="Porsche GT3 RS home" className="inline-flex min-h-11 shrink-0 items-center gap-3 sm:gap-4">
    <span className="font-display text-[23px] leading-none font-bold tracking-[.18em]">PORSCHE</span>
    <span className="h-4 w-px bg-white/35"/>
    <span className="font-display text-[21px] leading-none font-bold tracking-wide text-[#ff4742] italic">GT3 RS</span>
  </a>
}

function Media({ asset, className = '', eager = false }: { asset: ImageAsset; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [asset])
  return failed ? <div role="img" aria-label={asset[1]} className={`grid place-items-center bg-[#171717] p-4 text-center text-sm text-[#bbb] ${className}`}>Image unavailable</div>
    : <img src={`${import.meta.env.BASE_URL}media/${asset[0]}.webp`} alt={asset[1]} className={className} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} onError={() => setFailed(true)}/>
}

function Tag({ children }: { children: ReactNode }) {
  return <p className={`${kicker} flex items-center gap-3`}><span className="block h-px w-6 shrink-0 bg-[#ff4742]"/>{children}</p>
}

const metrics = [
  ['525', 'PS', 'MAX. POWER'], ['3.2', 'S', '0–100 KM/H'], ['296', 'KM/H', 'TOP SPEED'], ['9,000', 'RPM', 'ENGINE REDLINE'],
]

function Metrics() {
  return <div className="relative z-10 border-y border-white/15 bg-[#101010]"><div className={`${shell} grid grid-cols-2 divide-x divide-white/15 sm:grid-cols-4`}>
    {metrics.map(([value, unit, label], i) => <div key={label} className={`py-4 text-center sm:py-5 ${i === 2 ? 'border-l-0! sm:border-l!' : ''} ${i > 1 ? 'border-t border-white/15 sm:border-t-0' : ''}`}>
      <div className="font-display text-[clamp(2.6rem,4.1vw,4.3rem)] leading-[.9] font-semibold tabular-nums">{value}<span className="ml-1.5 font-mono text-xs font-semibold tracking-tight text-[#ff4742]">{unit}</span></div>
      <p className="mt-2.5 font-mono text-xs tracking-[.15em] text-[#b6b6b6]">{label}</p>
    </div>)}
  </div></div>
}

function Hero() {
  return <>
    <section id={chapterId(1)} data-chapter="1" className="relative isolate flex h-[max(650px,calc(100svh-111px))] scroll-mt-16 flex-col overflow-hidden bg-[#080808] sm:h-[max(650px,calc(100svh-119px))]">
      <div className="absolute inset-x-0 top-[23%] bottom-[5%] -z-20 mx-auto max-w-[1720px] sm:top-[16%] sm:bottom-0 [mask-image:linear-gradient(to_bottom,transparent,black_17%,black_80%,transparent)] motion-safe:[transform:scale(calc(1+var(--p,0)*.12))]">
        <Media asset={images.hero} eager className="h-full w-full object-cover object-center max-sm:w-[119%] max-sm:max-w-none max-sm:-translate-x-[8%] max-sm:object-contain motion-safe:animate-[ignite_1.5s_ease-out_both]"/>
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#080808_8%,transparent_46%,transparent_74%,#080808_100%)]"/>
      <div className="relative mx-auto mt-[110px] flex flex-col items-center px-5 text-center motion-safe:animate-[fade-in-scale_1.2s_ease-out_both] sm:mt-[111px] lg:mt-[clamp(112px,13vh,155px)]">
        <p className={`${kicker} mb-3 flex items-center gap-3`}><span className="h-1.5 w-1.5 bg-[#f22b24]"/> THE 992 GENERATION</p>
        <h1 className="font-display text-[clamp(4.1rem,13.1vw,13rem)] leading-[.78] font-extrabold tracking-[-.042em] whitespace-nowrap text-white">911 GT3 <span className="text-[#ef271f]">RS</span></h1>
        <p className="mt-5 max-w-[22rem] text-sm font-semibold tracking-[.15em] text-[#e7e7e7] sm:mt-6 sm:max-w-none sm:tracking-[.25em]">BORN ON THE TRACK. BUILT FOR THE ROAD.</p>
      </div>
      <div className={`${shell} pointer-events-none absolute inset-x-0 top-[48%] hidden justify-between lg:flex`}>
        <div className="flex items-start gap-3 font-mono text-xs tracking-widest"><span className="relative mt-1 h-16 w-px bg-white/30 before:absolute before:h-4 before:w-px before:bg-[#ff4742]"/><span>01<span className="block pt-1 text-[#aaa]">/ 08</span></span></div>
        <div className="text-right font-mono text-xs leading-relaxed tracking-[.2em] text-[#c4c4c4]"><span className="text-white">TYPE 992</span><br/>FLACHT, DE</div>
      </div>
      <div className={`${shell} absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 pb-5 sm:pb-6`}>
        <a href={`#${chapterId(2)}`} className="group flex min-h-11 items-center gap-3 text-sm font-semibold tracking-[.12em] sm:tracking-[.18em]">
          <span className="grid size-11 place-items-center rounded-full border border-white/35 bg-black/35 transition group-hover:border-white group-hover:bg-white group-hover:text-black"><Icon name="down" size={17}/></span><span>SCROLL TO EXPLORE</span>
        </a>
        <div className="hidden text-right font-mono text-xs tracking-[.17em] text-[#bdbdbd] sm:block"><span className="text-[#ff4742]">01 / 08</span><br/>THE INTRODUCTION</div>
      </div>
    </section>
    <Metrics/>
  </>
}

function Scene({ n, asset, title, children, align = 'left' }: { n: number; asset: ImageAsset; title: ReactNode; children?: ReactNode; align?: 'left' | 'center' }) {
  return <section id={chapterId(n)} data-chapter={n} className="relative isolate min-h-[105svh] scroll-mt-16 border-b border-white/10 bg-[#0c0c0c] sm:min-h-[124svh] motion-reduce:min-h-0">
    <div className="sticky top-0 min-h-[100svh] overflow-hidden motion-reduce:relative">
      <div className="absolute inset-0 -z-10 bg-black">
        <Media asset={asset} className="h-full w-full object-cover opacity-90 motion-safe:[transform:scale(calc(1+var(--p,0)*.16))_translateX(calc(var(--p,0)*1.8%))]"/>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#080808_2%,#080808b8_29%,transparent_70%),linear-gradient(90deg,#0808088a,transparent_70%)]"/>
      </div>
      <div className={`${shell} flex min-h-[100svh] flex-col justify-end gap-5 pt-24 pb-12 lg:pb-16 ${align === 'center' ? 'items-center text-center' : 'items-start'}`}>
        <Tag>{chapterId(n).slice(-2)} / 08 <span className="hidden sm:inline"> — {chapters[n - 1]}</span></Tag>
        <h2 className={`${heading} max-w-[1000px] text-balance`}>{title}</h2>
        {children}
      </div>
    </div>
  </section>
}

const aero = [
  ['Front air intakes', 'Air drawn in through the nose feeds a large, angled central radiator. Relocating the radiator frees space for active aerodynamic elements at the front.'],
  ['Front splitter', 'The splitter separates flow above and below the nose. Together with the underbody and the active front aero elements, it helps manage front-axle downforce.'],
  ['Fender vents', 'Louvers in the front wings release high-pressure air from the wheel arches. This helps reduce front-axle lift.'],
  ['Roof air guides', 'Fins on the roof guide hot radiator exhaust away from the rear air intakes so they can draw in cooler air.'],
  ['Swan-neck rear wing', 'Mounting the wing from above keeps supports away from its sensitive underside. The upper blade adjusts for downforce or reduced drag.'],
  ['Rear diffuser', 'The expanding passage at the rear lets fast-moving underbody air slow and recover pressure as it exits. This supports downforce generated by the underbody.'],
]

function AeroPanel({ compact = false }: { compact?: boolean }) {
  const [selected, select] = useState(4)
  const airPaths = [
    'M19 120 Q58 120 89 128 T151 128', 'M17 151 Q74 150 117 153 T230 154',
    'M102 140 Q119 99 155 92 Q180 88 204 88', 'M111 102 Q170 83 202 62 Q245 47 307 77',
    'M236 76 Q291 70 334 75 T417 76', 'M206 156 Q279 157 326 150 Q369 144 419 126',
  ]
  if (compact) return <div className="max-w-lg border-l border-[#ff4742] bg-[#101010]/95 p-3 sm:px-4">
    <label className="flex flex-wrap items-center gap-2 text-sm text-[#ddd]"><span className="font-semibold">Explore a component</span>
      <select className="min-h-11 min-w-0 grow border border-white/25 bg-[#151515] px-2 text-white" value={selected} onChange={event => select(Number(event.currentTarget.value))}>{aero.map(([label], i) => <option key={label} value={i}>{label}</option>)}</select>
    </label>
    <p aria-live="polite" className="mt-2 text-sm leading-relaxed text-[#ddd]">{aero[selected][1]}</p>
  </div>
  return <div className="grid min-w-0 gap-px border border-white/15 bg-white/15 lg:grid-cols-[1.25fr_1fr]">
    <div className="relative grid min-h-[250px] place-items-center overflow-hidden bg-[#111] p-3 sm:p-7">
      <Media asset={images.aero} className="absolute inset-0 size-full object-cover opacity-25"/>
      <svg viewBox="0 0 440 210" className="relative w-full max-w-[620px]" role="img" aria-label={`Conceptual airflow schematic: ${aero[selected][0]}. Not a simulation.`}>
        <defs><marker id="air-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#ff4742"/></marker></defs>
        <path d="M50 145Q48 123 67 118l62-14q44-7 78-32 43-22 97 13l36 24 34 8 11 22-13 12h-31a28 28 0 0 0-55 0H147a28 28 0 0 0-55 0H61zM345 107l-10-20 32-4 13 6-38 4M166 103l103 1 40-8q-53-40-91-22z" fill="#171717" stroke="#b4b4b4" strokeWidth="1.2"/>
        <circle cx="120" cy="151" r="22" fill="#191919" stroke="#aaa"/><circle cx="314" cy="151" r="22" fill="#191919" stroke="#aaa"/>
        <path key={selected} d={airPaths[selected]} fill="none" stroke="#ff4742" strokeWidth="2.5" markerEnd="url(#air-arrow)" className="motion-safe:animate-[draw_1s_ease-out_both]" pathLength="1"/>
      </svg>
      <p className="relative self-end font-mono text-xs tracking-widest text-white">DIRECTIONAL SCHEMATIC · NOT CFD</p>
    </div>
    <div className="bg-[#151515] p-4 sm:p-7">
      <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">{aero.map(([label], i) => <button type="button" key={label} aria-pressed={selected === i} onClick={() => select(i)} className={`flex min-h-11 items-center gap-2 border px-3 py-2 text-left text-sm ${selected === i ? 'border-[#ff4742] bg-[#281211]' : 'border-white/15 text-[#c5c5c5] hover:bg-white/10'}`}><span className="font-mono text-xs text-[#ff736f]">0{i + 1}</span>{label}</button>)}</div>
      <div className="mt-5 sm:min-h-28" aria-live="polite"><h3 className="mb-1 font-display text-3xl font-semibold uppercase">{aero[selected][0]}</h3><p className="text-sm leading-relaxed text-[#ccc]">{aero[selected][1]}</p></div>
    </div>
  </div>
}

const engine = [['Configuration', 'Naturally aspirated flat-six'], ['Displacement', '3,996 cm³'], ['Max. power', '386 kW / 525 PS at 8,500 rpm'], ['Max. torque', '465 Nm at 6,300 rpm'], ['Max. engine speed', '9,000 rpm']]
const interior = [
  ['Steering wheel', 'Four steering-wheel rotary controls put drive modes, damper settings, differential adjustment and traction control within reach.', 39, 39],
  ['Instrument cluster', 'Track Screen reduces the information shown to priority driving data, keeping it close to the central rev counter.', 52, 27],
  ['Centre console', 'The PDK selector and key controls sit on the raised centre console, close to the driver.', 73, 63],
  ['Bucket seats', 'Carbon-fibre reinforced plastic full bucket seats provide the lateral support needed under high cornering loads.', 25, 74],
] as const

function Cockpit() {
  const [point, setPoint] = useState(0)
  return <div className="grid gap-px border border-white/15 bg-white/15 lg:grid-cols-[1.4fr_1fr]">
    <div className="relative aspect-[16/10] bg-[#151515]"><Media asset={images.cockpit} className="size-full object-cover"/>
      {interior.map(([label, , x, y], i) => <button key={label} aria-label={label} aria-pressed={point === i} onClick={() => setPoint(i)} style={{ left: `${x}%`, top: `${y}%` }} className={`absolute grid size-11 -translate-1/2 place-items-center rounded-full border text-xl ${point === i ? 'border-white bg-[#b90500]' : 'border-white/70 bg-black/70 hover:bg-[#b90500]'}`}>{point === i ? '−' : '+'}</button>)}
    </div>
    <div className="flex min-w-0 flex-col justify-center gap-3 bg-[#151515] p-5 sm:p-9"><Tag>Driver interface / 0{point + 1}</Tag><div aria-live="polite"><h3 className="font-display text-4xl font-semibold uppercase">{interior[point][0]}</h3><p className="mt-2 text-sm leading-relaxed text-[#ccc]">{interior[point][1]}</p></div></div>
  </div>
}

const specGroups = [
  { name: 'Engine & performance', rows: [['Engine', '4.0-litre naturally aspirated flat-six', '4.0-litre naturally aspirated flat-six'], ['Maximum power', '386 kW / 525 PS', '375 kW / 510 PS'], ['Maximum torque', '465 Nm', '470 Nm'], ['Maximum engine speed', '9,000 rpm', '9,000 rpm'], ['0–100 km/h', '3.2 s', '3.4 s'], ['Top speed', '296 km/h', '318 km/h']] },
  { name: 'Aerodynamics', rows: [['Rear wing', 'Active, two-element swan-neck', 'Manually adjustable swan-neck'], ['Drag reduction system', 'Driver-activated DRS', 'Not fitted'], ['Front aero elements', 'Actively adjustable', 'Manually adjustable diffuser'], ['Downforce at 200 km/h', '409 kg', '—'], ['Downforce at 285 km/h', '860 kg', '—']] },
  { name: 'Chassis & suspension', rows: [['Front suspension', 'Double wishbone', 'Double wishbone'], ['Rear suspension', 'Multi-link', 'Multi-link'], ['Rear-axle steering', 'Standard', 'Standard'], ['Front / rear tyres', '275/35 ZR 20 / 335/30 ZR 21', '255/35 ZR 20 / 315/30 ZR 21']] },
  { name: 'Transmission', rows: [['Transmission', '7-speed Porsche Doppelkupplung', '7-speed Porsche Doppelkupplung'], ['Driven wheels', 'Rear-wheel drive', 'Rear-wheel drive']] },
  { name: 'Dimensions & weight', rows: [['Unladen weight (DIN)', '1,450 kg', '1,435 kg'], ['Length', '4,572 mm', '4,573 mm'], ['Width (without mirrors)', '1,900 mm', '1,852 mm'], ['Wheelbase', '2,457 mm', '2,457 mm']] },
]

function Specs() {
  const [group, setGroup] = useState(0)
  const [compare, setCompare] = useState(false)
  return <div className="space-y-4">
    <div className="flex flex-wrap justify-between gap-3">
      <div className="flex flex-wrap gap-1" aria-label="Specification categories">{specGroups.map(({ name }, i) => <button key={name} onClick={() => setGroup(i)} aria-pressed={group === i} className={`min-h-11 border px-3 py-2 text-sm ${group === i ? 'border-[#ff4742] bg-[#281211]' : 'border-white/15 text-[#c7c7c7] hover:bg-white/10'}`}>{name}</button>)}</div>
      <button className={button} aria-pressed={compare} onClick={() => setCompare(!compare)}>{compare ? 'Hide comparison' : 'Compare with 911 GT3'} <span aria-hidden="true">{compare ? '−' : '+'}</span></button>
    </div>
    <table className="w-full table-fixed border-collapse border border-white/15 bg-[#151515] text-left text-sm [overflow-wrap:anywhere]">
      <thead className="border-b border-white/20 bg-[#1e1e1e]"><tr><th scope="col" className="p-3 sm:p-4">{specGroups[group].name}</th><th scope="col" className="p-3 text-[#ff736f] sm:p-4">911 GT3 RS (992)</th>{compare && <th scope="col" className="p-3 sm:p-4">911 GT3 (992, PDK)</th>}</tr></thead>
      <tbody key={group} className="motion-safe:animate-[appear_.32s_ease-out_both]">{specGroups[group].rows.map(([label, rs, gt3]) => <tr key={label} className="border-b border-white/15"><th scope="row" className="p-3 font-medium text-[#ccc] sm:p-4">{label}</th><td className="p-3 font-mono sm:p-4">{rs}</td>{compare && <td className="p-3 font-mono sm:p-4">{gt3}</td>}</tr>)}</tbody>
    </table>
    <p className="text-sm text-[#aaa]">Manufacturer figures for the 992.1 generation. <a href="https://newsroom.porsche.com/en/2022/products/porsche-911-gt3-rs-world-premiere-29430.html" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-white">Porsche Newsroom <span aria-hidden="true">↗</span></a></p>
  </div>
}

function Story({ active, onPlayEngine, audioStatus }: { active: number; onPlayEngine: () => void; audioStatus: string }) {
  return <main id="main-content" tabIndex={-1}>
    <Hero/>
    <Scene n={2} asset={images.reveal} title={<>Not just a sports car.<br/>A statement of engineering.</>}>
      <p className="max-w-md text-base leading-relaxed text-[#ddd]">The closest a road-going 911 gets to a race car. Built around a single idea: every decision should make it faster on track.</p>
    </Scene>
    <Scene n={3} asset={images.aero} title={<>Every detail<br/>has a purpose.</>}>
      <AeroPanel compact/>
      <a href="#/engineering" className={button}>View the airflow schematic <Icon name="diagonal" size={16}/></a>
    </Scene>
    <Scene n={4} asset={images.engine} title={<>Six cylinders.<br/>One obsession.</>}>
      <dl className="grid w-full max-w-5xl grid-cols-2 gap-3 border-t border-white/30 pt-4 sm:grid-cols-5">{engine.map(([name, value]) => <div key={name}><dt className="text-sm text-[#ccc]">{name}</dt><dd className="mt-1 font-semibold">{value}</dd></div>)}</dl>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={`${button} bg-black/60`} onClick={onPlayEngine}><Icon name="play" size={16}/> Play engine audio</button>
        <span className="text-sm text-[#ddd]">0:08</span>
      </div>
      <p role="status" className="text-sm text-[#ff8a86]" hidden={!audioStatus}>{audioStatus}</p>
    </Scene>
    <section id={chapterId(5)} data-chapter="5" className="scroll-mt-16 border-b border-white/15 bg-[#0d0d0d] py-16 sm:py-24">
      <div className={`${shell} space-y-7`}><Tag>05 / 08 — The cockpit</Tag><h2 className={heading}>Everything between<br/>you and the road.</h2><Cockpit/></div>
    </section>
    <Scene n={6} asset={images.track} title={<>Precision at<br/>every corner.</>}>
      <p className="font-display text-5xl font-semibold tabular-nums text-white sm:text-7xl">6:49.328</p><p className={`${kicker} -mt-4`}>Nürburgring Nordschleife · 20.832 km lap</p>
    </Scene>
    <section id={chapterId(7)} data-chapter="7" className="scroll-mt-16 border-b border-white/15 bg-[#0e0e0e] py-16 sm:py-24">
      <div className={`${shell} space-y-7`}><Tag>07 / 08 — Specifications</Tag><h2 className={heading}>Engineered without<br/>compromise.</h2><Specs/></div>
    </section>
    <Scene n={8} asset={images.rear} align="center" title={<>The road is yours.<br/>The track is its home.</>}>
      <div className="flex flex-wrap justify-center gap-2">{nav.slice(1).map(([label, path]) => <a key={path} href={`#/${path}`} className={`${button} bg-black/50`}>{label} <Icon name="diagonal" size={15}/></a>)}</div>
    </Scene>
    {active > 1 && <nav aria-label="Story chapters" className="fixed top-1/2 right-0 z-20 hidden -translate-y-1/2 flex-col bg-black/60 p-1 backdrop-blur-md xl:flex">{chapters.map((name, i) => <a key={name} href={`#${chapterId(i + 1)}`} aria-label={`${i + 1}: ${name}`} aria-current={active === i + 1 ? 'step' : undefined} className="group grid size-11 place-items-center"><span className={`h-px transition-all ${active === i + 1 ? 'w-5 bg-[#ff4742]' : 'w-2.5 bg-[#bdbdbd] group-hover:w-5'}`}/></a>)}</nav>}
  </main>
}

const heritage = [
  ['2003', '996.2', 'The original', 'The first 911 GT3 RS borrowed its lightweight ethos from the Carrera RS. Red or blue graphics over a white body made the connection unmistakable.', ['heritage-996', 'Illustration of a white and red 996 GT3 RS']],
  ['2010', '997.2', 'Turning up the intensity', 'A 3.8-litre flat-six and a wider front track marked the evolution of the road-going RS formula.', ['heritage-997', 'Illustration of a dark 997 GT3 RS with red wheels']],
  ['2018', '991.2', 'A new benchmark', 'A 520 PS, naturally aspirated 4.0-litre engine and revised aero brought the RS closer still to contemporary racing machinery.', ['heritage-991', 'Illustration of a green 991 GT3 RS']],
  ['2022', '992', 'Active by design', 'A central radiator, active front and rear aero, and extensive track adjustment define this generation.', images.hero],
] as const

const gallery: { title: string; image: ImageAsset; video?: { src: string; captions?: string } }[] = [
  { title: 'Studio / Front three-quarter', image: images.hero }, { title: 'Studio / Profile', image: images.reveal }, { title: 'Detail / Swan-neck wing', image: images.aero }, { title: 'Interior / Driver’s seat', image: images.cockpit }, { title: 'Circuit / At dusk', image: images.track }, { title: 'Studio / Rear three-quarter', image: images.rear },
]

function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const [item, setItem] = useState(0)
  const [video, setVideo] = useState(false)
  const move = (direction: number) => { setVideo(false); setItem(i => (i + direction + gallery.length) % gallery.length) }
  const entry = gallery[item]
  return <>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{gallery.map(({ title, image }, i) => <button className="group overflow-hidden border border-white/15 bg-[#121212] text-left hover:border-white/50" key={title} onClick={event => { opener.current = event.currentTarget; setVideo(false); setItem(i); dialog.current?.showModal() }}>
      <div className="aspect-[16/10] overflow-hidden"><Media asset={image} className="size-full object-cover transition duration-500 group-hover:scale-105"/></div><span className="flex min-h-12 items-center justify-between p-3 text-sm">{title}<Icon name="diagonal" size={16}/></span>
    </button>)}</div>
    <dialog ref={dialog} onClose={() => { setVideo(false); opener.current?.focus() }} onKeyDown={e => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1) }} aria-labelledby="gallery-caption" className="m-auto w-[min(95vw,1250px)] max-w-none border border-white/25 bg-[#101010] p-3 text-white backdrop:bg-black/90 sm:p-5">
      <div className="mb-2 flex items-center justify-between gap-3"><p id="gallery-caption" className="text-sm" aria-live="polite">{entry.title} · {item + 1} / {gallery.length}</p><button autoFocus className="grid size-11 place-items-center border border-white/25 hover:bg-white/15" onClick={() => dialog.current?.close()} aria-label="Close image"><Icon name="close"/></button></div>
      {video && entry.video ? <video key={entry.video.src} controls src={entry.video.src} className="max-h-[68svh] w-full">{entry.video.captions && <track kind="captions" src={entry.video.captions} srcLang="en" label="English"/>}</video> : <Media asset={entry.image} className="max-h-[68svh] w-full object-contain"/>}
      <div className="mt-3 flex justify-between gap-2"><button className={button} onClick={() => move(-1)} aria-label="Previous image"><Icon name="left"/></button>{entry.video && !video && <button className={button} onClick={() => setVideo(true)}><Icon name="play"/> Watch film</button>}<button className={button} onClick={() => move(1)} aria-label="Next image"><Icon name="right"/></button></div>
    </dialog>
  </>
}

const pages = {
  engineering: ['Technology / 01', 'Engineered by the air.', 'Explore the airflow, flat-six and chassis of the 992-generation 911 GT3 RS.'],
  heritage: ['History / 02', 'Twenty years in pursuit.', 'From the lightweight 996 to the active aerodynamics of the 992: four milestones in the GT3 RS story.'],
  gallery: ['Visual archive / 03', 'A closer look.', 'The 911 GT3 RS, from the studio to the circuit. Select a frame to open the full-screen viewer.'],
  specifications: ['Technical data / 04', 'The numbers behind it.', 'Explore the 992 GT3 RS by system, or compare it side by side with the 992 GT3 PDK.'],
} as const
type Page = keyof typeof pages | 'home'

function Detail({ page }: { page: Exclude<Page, 'home'> }) {
  const [tag, title, description] = pages[page]
  return <main id="main-content" tabIndex={-1} className={`${shell} min-h-[80svh] pt-32 pb-20 sm:pt-40`}>
    <div className="mb-9 space-y-5 sm:mb-12"><Tag>{tag}</Tag><h1 className={heading}>{title}</h1><p className="max-w-xl text-base leading-relaxed text-[#ccc]">{description}</p></div>
    {page === 'engineering' && <div className="space-y-11"><AeroPanel/><div className="grid gap-3 md:grid-cols-2">
      <section className="border border-white/15 bg-[#151515] p-5 sm:p-8"><Tag>01 / Powertrain</Tag><h2 className="my-4 font-display text-5xl font-bold uppercase">The flat-six</h2><dl className="divide-y divide-white/15">{engine.map(([label, data]) => <div key={label} className="grid grid-cols-2 gap-3 py-3 text-sm"><dt className="text-[#ccc]">{label}</dt><dd className="font-medium">{data}</dd></div>)}</dl></section>
      <section className="border border-white/15 bg-[#151515] p-5 sm:p-8"><Tag>02 / Chassis</Tag><h2 className="my-4 font-display text-5xl font-bold uppercase">Stability at speed</h2><p className="leading-relaxed text-[#ccc]">Double wishbones locate the front wheels, while rear-axle steering helps the car turn in and remain stable at speed. With the car in Track mode, the driver can adjust rebound and compression damping for the front and rear axles directly from the steering wheel.</p><a className={`${button} mt-6`} href="#/specifications">Open specifications <Icon name="diagonal" size={16}/></a></section>
    </div><Cockpit/></div>}
    {page === 'heritage' && <><ol className="space-y-5">{heritage.map(([year, generation, label, copy, asset]) => <li key={generation} className="grid border border-white/15 bg-[#151515] md:grid-cols-2"><Media asset={asset} className="aspect-video size-full object-cover"/><div className="space-y-3 self-center p-5 sm:p-8"><Tag>{year} / Type {generation}</Tag><h2 className="font-display text-5xl font-bold uppercase">{label}</h2><p className="max-w-lg text-[#ccc]">{copy}</p></div></li>)}</ol><p className="mt-5 text-sm text-[#aaa]">Vehicles shown in illustrative reconstructions, not archival photographs.</p></>}
    {page === 'gallery' && <Gallery/>}
    {page === 'specifications' && <Specs/>}
  </main>
}

function getRoute(): Page {
  const key = window.location.hash.replace(/^#\//, '')
  return key in pages ? key as keyof typeof pages : 'home'
}

export default function App() {
  const [page, setPage] = useState<Page>(getRoute)
  const [active, setActive] = useState(1)
  const [scrolled, setScrolled] = useState(false)
  const [panel, setPanel] = useState<'sound' | 'menu'>('menu')
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [volume, setVolume] = useState(() => { const value = Number(sessionStorage.getItem('gt3-volume') ?? .65); return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : .65 })
  const modal = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const { status, unlock, stop, preview } = useEngineSound(page === 'home' ? active : 0, soundEnabled, volume)

  function playEngine() {
    setActive(4)
    setSoundEnabled(true)
    preview()
  }

  function toggleSound() {
    if (soundEnabled) stop(.08)
    else unlock()
    setSoundEnabled(!soundEnabled)
  }

  useEffect(() => { sessionStorage.setItem('gt3-volume', String(volume)) }, [volume])
  useEffect(() => {
    function navigate() {
      if (window.location.hash === '#main-content') return
      const next = getRoute()
      setPage(next)
      if (modal.current?.open) modal.current.close()
      requestAnimationFrame(() => {
        const id = window.location.hash.slice(1)
        const chapter = id.startsWith('chapter-') ? document.getElementById(id) : null
        if (chapter) chapter.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
        else window.scrollTo({ top: 0, behavior: 'instant' })
      })
    }
    window.addEventListener('hashchange', navigate)
    if (window.location.hash) navigate()
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => {
    let frame = 0
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'))
    const update = () => {
      setScrolled(window.scrollY > 20)
      let current = 1
      const height = window.innerHeight
      elements.forEach(element => {
        const rect = element.getBoundingClientRect()
        if (rect.top <= height * .46) current = Number(element.dataset.chapter)
        if (rect.bottom > 0 && rect.top < height) element.style.setProperty('--p', String(Math.max(0, Math.min(1, -rect.top / Math.max(rect.height - height * .55, 1)))))
      })
      setActive(current)
    }
    const queue = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update) }
    queue()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue) }
  }, [page])

  function open(which: 'sound' | 'menu', trigger: HTMLButtonElement) {
    opener.current = trigger
    setPanel(which)
    modal.current?.showModal()
  }

  return <>
    <a href="#main-content" className="fixed top-3 left-3 z-[70] -translate-y-[150%] bg-white p-3 text-black focus:translate-y-0">Skip to content</a>
    <header className={`fixed inset-x-0 top-0 z-30 border-b transition-colors ${scrolled || page !== 'home' ? 'border-white/15 bg-[#080808]/90 backdrop-blur-lg' : 'border-white/10 bg-transparent'}`}>
      <div className={`${shell} flex h-[68px] items-center justify-between gap-3 sm:h-[72px]`}>
        <Brand/>
        <nav className="hidden h-full items-center gap-5 lg:flex xl:gap-8" aria-label="Main navigation">{nav.map(([label, path]) => <a key={path} href={`#/${path}`} aria-current={page === path ? 'page' : undefined} className={`relative flex h-full items-center text-sm transition hover:text-white ${page === path ? 'font-semibold text-white after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#e10600]' : 'text-[#bdbdbd]'}`}>{label}</a>)}</nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-4">
          <button onClick={e => open('sound', e.currentTarget)} aria-haspopup="dialog" aria-label={`Sound settings, ${soundEnabled ? 'on' : 'off'}`} className={`flex min-h-11 min-w-11 items-center justify-center gap-1 text-sm hover:text-white sm:gap-2 ${soundEnabled ? 'text-[#ff736f]' : 'text-[#ddd]'}`}><Icon name={soundEnabled ? 'sound' : 'mute'} size={18}/><span><span className="hidden sm:inline">Sound </span><strong>{soundEnabled ? 'ON' : 'OFF'}</strong></span></button>
          <button onClick={e => open('menu', e.currentTarget)} aria-haspopup="dialog" aria-label="Open menu" className="flex min-h-11 min-w-11 items-center justify-center gap-2 border border-white/25 px-2.5 text-sm hover:bg-white/10 sm:px-3"><span className="hidden sm:inline">Menu</span><Icon name="menu" size={19}/></button>
        </div>
      </div>
    </header>
    {page === 'home' ? <Story active={active} onPlayEngine={playEngine} audioStatus={status}/> : <Detail key={page} page={page}/>}
    <footer className="border-t border-white/15 bg-[#0b0b0b]"><div className={`${shell} flex flex-wrap items-center justify-between gap-3 py-8`}><Brand/><p className="text-sm text-[#a9a9a9]">Independent concept · Illustrative imagery</p><a href="#/home" onClick={() => { if (page === 'home') window.scrollTo({ top: 0, behavior: 'instant' }) }} className="flex min-h-11 items-center gap-2 text-sm text-[#ccc] hover:text-white">Back to start <Icon name="diagonal" size={16}/></a></div></footer>
    <dialog ref={modal} aria-labelledby="panel-title" onClose={() => opener.current?.focus()} className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-[445px] border-l border-white/15 bg-[#111] p-6 text-white backdrop:bg-black/75 sm:p-9">
      <div className="mb-8 flex items-center justify-between"><Tag>911 GT3 RS</Tag><button autoFocus onClick={() => modal.current?.close()} className="grid size-11 place-items-center border border-white/25 hover:bg-white/10" aria-label="Close panel"><Icon name="close"/></button></div>
      <h2 id="panel-title" className="mb-6 font-display text-6xl leading-none font-bold uppercase">{panel === 'menu' ? 'Explore' : 'Engine audio'}</h2>
      {panel === 'menu' ? <nav aria-label="Explore the site">{nav.map(([label, path], i) => <a key={path} href={`#/${path}`} onClick={() => modal.current?.close()} className="flex min-h-14 items-center gap-4 border-b border-white/15 py-2 text-lg hover:text-[#ff736f]"><span className="font-mono text-xs text-[#ff736f]">0{i + 1}</span>{label}<span className="ml-auto"><Icon name="diagonal" size={16}/></span></a>)}</nav> :
        <div className="space-y-5"><p className="text-sm leading-relaxed text-[#ccc]">Enable sound for short engine cues as you move through the story. To hear the featured excerpt again, select Play engine audio in Chapter 04.</p>
          <button aria-pressed={soundEnabled} onClick={toggleSound} className={primary}><Icon name={soundEnabled ? 'sound' : 'mute'}/> Engine sound: {soundEnabled ? 'ON' : 'OFF'}</button>
          <label className="block text-sm">Volume · {Math.round(volume * 100)}%<input className="block h-11 w-full accent-[#ed332d]" type="range" min={0} max={1} step={.01} value={volume} onChange={e => setVolume(e.currentTarget.valueAsNumber)}/></label>
          <p aria-live="polite" className="text-sm text-[#ff8a86]">{status}</p>
        </div>}
    </dialog>
  </>
}
