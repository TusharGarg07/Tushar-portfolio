import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import {useLanguage} from '../../contexts/LanguageContext.jsx'
import city from './city.svg?raw'
import shuttle from './shuttle.svg?raw'
import data from './careerData.js'
import './CareerStation.css'
const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const total=24
const road='M200 245H482Q500 245 500 227V123Q500 105 518 105H800'
export default function CareerStation(){
 const jp=useLanguage().language==='jp',t=(en,ja)=>jp?ja:en
 const [month,setMonth]=useState(0),[moving,setMoving]=useState(false),[direction,setDirection]=useState(1)
 const map=useRef(null),path=useRef(null),pos=useRef(0),dir=useRef(1),raf=useRef(0),busy=useRef(false),monthRef=useRef(0)
 const current=month>=19?1:0,entry=data[current][jp?'ja':'en'],date=new Date(2024,4+month,1)
 const updateBus=(p)=>{
  pos.current=p;const el=map.current,route=path.current;if(!el||!route)return
  const len=route.getTotalLength(),progress=Math.min(1,Math.max(0,p/19)),d=len*progress
  const pt=route.getPointAtLength(d),a=route.getPointAtLength(Math.max(0,d-3)),b=route.getPointAtLength(Math.min(len,d+3)),box=el.getBoundingClientRect()
  const angle=Math.atan2((b.y-a.y)*box.height/350,(b.x-a.x)*box.width/1000)*180/Math.PI+(dir.current<0?180:0)
  for(const [key,val] of Object.entries({'--bus-angle':angle+'deg','--bus-x':pt.x/1000*100+'%','--bus-y':pt.y/350*100+'%','--route-length':len,'--route-offset':len*(1-progress)}))el.style.setProperty(key,val)
 }
 useLayoutEffect(()=>{updateBus(0);const resize=()=>updateBus(pos.current);window.addEventListener('resize',resize);return()=>{window.removeEventListener('resize',resize);cancelAnimationFrame(raf.current);busy.current=false}},[])
 function select(n){if(busy.current||n===current)return;busy.current=true;setMoving(true);dir.current=n===1?1:-1;setDirection(dir.current)
 const from=pos.current,to=n===1?total:0,reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches,ms=reduced?0:Math.abs(to-from)*1000,start=performance.now()
 function frame(now){const ratio=ms?Math.min(1,(now-start)/ms):1,p=from+(to-from)*ratio,tick=n===1?Math.floor(p+.001):Math.ceil(p-.001);updateBus(p);if(tick!==monthRef.current){monthRef.current=tick;setMonth(tick)}if(ratio<1)raf.current=requestAnimationFrame(frame);else{monthRef.current=to;setMonth(to);busy.current=false;setMoving(false);updateBus(to)}}raf.current=requestAnimationFrame(frame)
 }
 return <div className="career-station" lang={jp?'ja':'en'}><div className="heading"><div><div className="kicker">{t('Experience','職歴')}</div><h1>{t('Career Station','キャリアステーション')}</h1><p>{t('A route through the work that shaped my engineering.','エンジニアとしての歩みをたどる。')}</p></div></div>
 <section className="station" aria-label={t('Professional experience','実務経験')}><div className="board"><span>{t('Professional experience','実務経験')}</span><div className="year-board"><span>{jp?date.getMonth()+1+'月':months[date.getMonth()]}</span><strong key={date.getFullYear()} className="tick">{date.getFullYear()}</strong></div><span className="status">{moving?t('In transit','移動中'):t('Stop '+(current+1)+' of 2','停留所 '+(current+1))}</span></div>
 <div className={'map '+(moving?'moving':'')} ref={map}><div className="city" dangerouslySetInnerHTML={{__html:city}}/><svg className="route" viewBox="0 0 1000 350" preserveAspectRatio="none" aria-hidden="true"><path className="route-base" d={road}/><path className="route-line" d={road}/><path className="route-on" ref={path} d={road}/></svg>
 {[0,1].map(n=><button key={n} type="button" className={'stop '+(n?'two':'one')} aria-label={n?'ZenKensa':t('Anant Raj Cloud','アナント・ラージ・クラウド')} aria-current={n===current} disabled={moving} onClick={()=>select(n)}>{n+1}</button>)}
 {[0,1].map(n=><button key={n} type="button" className={'stop-card '+(n?'two':'one')+(n===current?' selected':'')} aria-current={n===current} disabled={moving} onClick={()=>select(n)}><b>{n?'ZenKensa':t('Anant Raj Cloud','アナント・ラージ・クラウド')}</b><small>{n?t('December to May','12月〜5月'):t('May to June','5月〜6月')}</small></button>)}
 <span className="vehicle" aria-hidden="true" dangerouslySetInnerHTML={{__html:shuttle}}/><div className="map-legend"><i/>{t('Engineering journey','エンジニアとしての歩み')}</div></div>
 <div className="timeline"><div className="timeline-top"><span>{month<=13?t('Anant Raj Cloud','アナント・ラージ・クラウド'):month<19?t('Personal Projects','個人プロジェクト'):'ZenKensa'}</span><span>{jp?date.getFullYear()+'年'+(date.getMonth()+1)+'月':months[date.getMonth()]+' '+date.getFullYear()}</span></div><div className="timeline-track"><div className="period first" title="May 2024 to June 2025"><span>{t('Anant Raj Cloud','アナント・ラージ')}</span></div><div className="period gap" title="July to November 2025"><span>{t('Personal Projects','個人プロジェクト')}</span></div><div className="period second" title="December 2025 to May 2026"><span>ZenKensa</span></div><i className="timeline-marker" style={{left:((month+.5)/25*100)+'%'}}/></div><div className="timeline-labels"><span className="label-start">{t('May 2024','2024年5月')}</span><span className="label-mid">{t('Jun 2025','2025年6月')}</span><span className="label-z">{t('Dec 2025','2025年12月')}</span><span className="label-end">{t('May 2026','2026年5月')}</span></div></div>
 <article key={current} className={'details refresh '+(moving?'in-transit':'')}><div><p className="role">{entry.role}</p><h2>{entry.company}</h2><span className="duration">{entry.duration}</span><p className="value">{entry.value}</p><div className="switch"><button className="navbtn" disabled={moving||current===0} onClick={()=>select(0)}>{t('← Previous stop','← 前の停留所')}</button><button className="navbtn primary" disabled={moving||current===1} onClick={()=>select(1)}>{t('Next stop →','次の停留所 →')}</button></div></div><div><h3>{t('What I contributed','主な貢献')}</h3><div className="contribution">{entry.work.map(([heading,desc])=><div className="work" key={heading}><strong>{heading}</strong>{desc}</div>)}</div></div></article>
 </section></div>
}
