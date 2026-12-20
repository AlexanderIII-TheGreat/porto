import { useRef } from 'react'
import BrandIcon from './BrandIcon'

export function Waves({id = 'hero'}) {
  return (
    <svg className="waves" aria-hidden="true" viewBox="0 0 1600 720" preserveAspectRatio="none">
      <defs>
        <linearGradient id={id+'-swell'} x1="0" x2="1" y1="0.5" y2="0.2">
          <stop stopColor="#88caff" stopOpacity=".34"/>
          <stop offset=".32" stopColor="#eefaff" stopOpacity=".05"/>
          <stop offset=".65" stopColor="#379aff" stopOpacity=".5"/>
          <stop offset="1" stopColor="#0a54db" stopOpacity=".83"/>
        </linearGradient>
        <linearGradient id={id+'-shine'} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="white" />
          <stop offset="1" stopColor="#c6efff" stopOpacity=".06"/>
        </linearGradient>
      </defs>
      <g fill={'url(#'+id+'-swell)'}>
      <path d="M-10 485 Q290 760 820 510 T1650 120 V735 H-10Z" opacity=".4" />
      <path d="M-10 536 C620 835 760 228 1140 355 S1460 364 1610 135 V735 H-10Z" opacity=".38"/>
      <path d="M-10 544 C520 820 770 331 1100 450 S1530 396 1610 230 L1610 690 Q1200 480 740 632 Q150 810 -10 544"/>
      {Array.from({length: 33}, (_, i) => (
        <path key={i} fill="none" stroke="white" opacity={0.93 - i * .023} strokeWidth={i ? 1.1 : 3}
          d={`M-10 ${544 + i * 3} C520 ${820 - i * 3} 770 ${331 + i * 6} 1100 ${450 + i * 3} S1530 ${396 + i * 5} 1610 ${230 + i * 7}`}/>
      ))}
      <path fill={'url(#'+id+'-shine)'} d="M-10 690 C650 680 1020 297 1610 490 L1610 735 H-10Z"/>
      <path d="M-10 549 C520 900 1190 245 1610 525 V735 H-10Z" opacity=".53"/>
      </g>
      <path stroke="white" strokeWidth="2" fill="none" d="M-10 549 C520 900 1190 245 1610 525" />
    </svg>
  )
}

export default function Portrait({onSelect}) {
  const frame = useRef(null)
  function move(event) {
    if (event.pointerType !== 'mouse') return
    const box = frame.current.getBoundingClientRect()
    frame.current.style.setProperty('--dx', ((event.clientX-box.left)/box.width-.5)*20+'px')
    frame.current.style.setProperty('--dy', ((event.clientY-box.top)/box.height-.5)*20+'px')
  }
  function reset() {
    frame.current.style.removeProperty('--dx')
    frame.current.style.removeProperty('--dy')
  }

  return (
    <div className="portrait" ref={frame} onPointerMove={move} onPointerLeave={reset}>
      <div className="halo" aria-hidden="true" />
      <div className="portrait-core">
        <img width="853" height="1280" fetchPriority="high" src="/assets/profile.jpeg" alt="Abiyyu Abdiffatir Al Majid mengenakan kacamata dengan latar merah" />
      </div>
      <svg className="arc" aria-hidden="true" viewBox="0 0 560 560">
        <defs>
          <linearGradient id="titanium" x1="0" x2="1" y1=".5" y2=".5">
            <stop stopColor="#1856bd"/><stop offset=".05" stopColor="#97d8ff"/><stop offset=".135" stopColor="#fff"/>
            <stop offset=".21" stopColor="#8ec6fc"/><stop offset=".35" stopColor="#2769dd"/><stop offset=".51" stopColor="#95dbff"/>
            <stop offset=".62" stopColor="#fff"/><stop offset=".78" stopColor="#a9dbff"/><stop offset=".89" stopColor="#307df2"/>
            <stop offset=".97" stopColor="#d4f6ff"/><stop offset="1" stopColor="#468bef"/>
          </linearGradient>
        </defs>
        <g transform="rotate(-24 280 280)">
          <path d="M27 274 C-12 439 573 455 533 274 C583 476 -27 470 27 274" fill="url(#titanium)" />
          <path d="M27 274 C-12 439 573 455 533 274" stroke="#fff" strokeWidth="2" fill="none"/>
          <path d="M12 274 C-22 477 582 479 548 274" stroke="white" strokeOpacity=".76" strokeWidth="1.6" fill="none"/>
        </g>
      </svg>
      {['React','Python','Go','Docker'].map(name =>
        <button key={name} className={'satellite '+ name.toLowerCase()} onClick={()=>onSelect(name)}
          aria-label={'Keahlian '+name} title={name}>
          <BrandIcon name={name} size={44} />
        </button>
      )}
    </div>
  )
}
