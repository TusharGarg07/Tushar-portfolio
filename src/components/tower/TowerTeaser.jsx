import {useCallback,useEffect,useRef,useState} from 'react'
import {useLanguage} from '../../contexts/LanguageContext.jsx'
import city from './city.svg?url&no-inline'
import {duration,paint,stops,tourAt,levels,pickFloor,towerPosition} from './districtScene.js'
import {floorInfo} from './floorInfo.js'
import './tower.css'

const home={angle:-.66,pitch:.57,x:0,y:38,zoom:1,floor:-1}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))

const IDLE_MS=22000
export default function TowerTeaser({onOpen}) {
  const jp=useLanguage().language==='jp', t=(en,ja)=>jp?ja:en
  const canvas=useRef(null), title=useRef(null), floorTag=useRef(null), camera=useRef({...home}), pointer=useRef(null), raf=useRef(0), drawing=useRef(null)
  const tickStart=useRef(null), elapsed=useRef(null), shown=useRef(-1), trafficElapsed=useRef(0)
  const resetFrame=useRef(0), idleTimer=useRef(0), pinned=useRef(false), lastFloorTap=useRef(null)
  const [floor,setFloor]=useState(-1),[selected,setSelected]=useState(-1),[run,setRun]=useState(false),[available,setAvailable]=useState(true),[hovered,setHovered]=useState(-1)
  const render=useCallback(()=>{
    const c=canvas.current;if(!c)return
    const ratio=Math.min(devicePixelRatio||1,2), w=Math.round(c.clientWidth*ratio), h=Math.round(c.clientHeight*ratio)
    if(!w||!h)return
    if(c.width!==w)c.width=w
    if(c.height!==h)c.height=h
    drawing.current=paint(c,camera.current,elapsed.current,trafficElapsed.current)
    if(!drawing.current){setAvailable(false);return}
    if(title.current){const [x,y]=drawing.current.label;title.current.style.left=x+'%';title.current.style.top=y+'%';title.current.hidden=camera.current.floor>=0||x<10||x>90||y<5||y>90}
    if(floorTag.current){
      const [x,y]=drawing.current.floorLabel
      floorTag.current.style.left=clamp(x+9,19,80)+'%'
      floorTag.current.style.top=clamp(y,16,84)+'%'
      floorTag.current.hidden=shown.current<0||camera.current.floor>=0||x<0||x>100||y<0||y>100
    }
    c.dataset.zoom=camera.current.zoom.toFixed(2)
    c.dataset.angle=camera.current.angle.toFixed(2)
    c.dataset.pitch=camera.current.pitch.toFixed(2)
    c.dataset.selection=String(camera.current.floor)
    c.dataset.traffic=drawing.current.cars.map(car=>car.slice(0,2).map(x=>x.toFixed(1)).join(',')).join(';')
  },[])
  const cancelReturn=useCallback(()=>{clearTimeout(idleTimer.current);cancelAnimationFrame(resetFrame.current)},[])
  const reset=useCallback((smooth=true)=>{
    cancelReturn();pinned.current=false;setSelected(-1);setHovered(-1)
    const from={...camera.current}, start=performance.now()
    if(!smooth||matchMedia('(prefers-reduced-motion: reduce)').matches){camera.current={...home};render();return}
    const angle=((home.angle-from.angle+3*Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI
    const frame=time=>{
      const p=Math.max(0,Math.min((time-start)/580,1)), e=1-Math.pow(1-p,3)
      camera.current={angle:from.angle+angle*e,pitch:from.pitch+(home.pitch-from.pitch)*e,x:from.x+(home.x-from.x)*e,y:from.y+(home.y-from.y)*e,zoom:from.zoom+(home.zoom-from.zoom)*e,floor:-1}
      if(p===1)camera.current={...home}
      render();if(p<1)resetFrame.current=requestAnimationFrame(frame)
    }
    resetFrame.current=requestAnimationFrame(frame)
  },[cancelReturn,render])
  const scheduleReturn=useCallback(()=>{
    cancelReturn()
    if(!pinned.current&&!pointer.current)idleTimer.current=setTimeout(()=>reset(),IDLE_MS)
  },[cancelReturn,reset])
  const zoomBy=useCallback((scale,clientX,clientY)=>{
    const c=camera.current, old=c.zoom
    c.zoom=clamp(old*scale,.75,3.3)
    if(clientX!=null&&canvas.current&&drawing.current){
      const box=canvas.current.getBoundingClientRect(), s=drawing.current.scale
      const dx=((clientX-box.left)/box.width-.5)*canvas.current.width/s
      const dy=((clientY-box.top)/box.height-.53)*canvas.current.height/s
      c.x=clamp(c.x+dx*(old/c.zoom-1),-330,330);c.y=clamp(c.y+dy*(old/c.zoom-1),-300,335)
    }
    render();scheduleReturn()
  },[render,scheduleReturn])
  useEffect(()=>{
    const target=canvas.current
    render()
    const ro=new ResizeObserver(render);ro.observe(target)
    const wheel=e=>{if(document.activeElement!==target||e.ctrlKey||e.metaKey)return;e.preventDefault();const d=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?target.clientHeight:1);zoomBy(Math.exp(-clamp(d,-130,130)*.003),e.clientX,e.clientY)}
    target.addEventListener('wheel',wheel,{passive:false})
    return()=>{ro.disconnect();target.removeEventListener('wheel',wheel);cancelAnimationFrame(raf.current);cancelReturn()}
  },[render,zoomBy,cancelReturn])
  useEffect(()=>{
    const map=canvas.current, motion=matchMedia('(prefers-reduced-motion: reduce)')
    let frame=0, inView=true, prev=0
    const draw=time=>{
      if(!inView||document.hidden||motion.matches){frame=0;prev=0;return}
      if(!prev)prev=time
      if(time-prev>=48){trafficElapsed.current+=Math.min(110,time-prev);prev=time;render()}
      frame=requestAnimationFrame(draw)
    }
    const sync=()=>{if(!frame&&inView&&!document.hidden&&!motion.matches)frame=requestAnimationFrame(draw)}
    const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()})
    observer.observe(map)
    document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);sync()
    return()=>{cancelAnimationFrame(frame);observer.disconnect();document.removeEventListener('visibilitychange',sync);motion.removeEventListener('change',sync)}
  },[render])
  function travel(){
    cancelAnimationFrame(raf.current);tickStart.current=null;shown.current=-1;elapsed.current=0
    setRun(true);setFloor(-1);camera.current.floor=-1;pinned.current=false;setSelected(-1);scheduleReturn()
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){elapsed.current=duration;shown.current=3;setFloor(3);render();return}
    const tick=time=>{
      if(tickStart.current===null)tickStart.current=time
      elapsed.current=Math.min(duration,time-tickStart.current)
      const f=tourAt(elapsed.current).floor
      if(f!==shown.current){shown.current=f;setFloor(f)}
      render();if(elapsed.current<duration)raf.current=requestAnimationFrame(tick)
    }
    raf.current=requestAnimationFrame(tick)
  }
  function focusFloor(index){
    cancelReturn();pinned.current=true;setHovered(-1)
    const c=camera.current,[x,z]=towerPosition,sin=Math.sin(c.angle),cos=Math.cos(c.angle)
    c.floor=index;c.zoom=2.35;c.x=-(x*cos-z*sin)
    c.y=(levels[index]+levels[index+1])/2-(x*sin+z*cos)*c.pitch
    setSelected(index);render()
  }
  function pointerStart(e){
    if(pointer.current||(e.button!==0&&e.button!==2))return
    cancelReturn();setHovered(-1);e.currentTarget.focus({preventScroll:true});e.currentTarget.setPointerCapture(e.pointerId)
    pointer.current={id:e.pointerId,x:e.clientX,y:e.clientY,length:0,pan:e.shiftKey||e.button===2}
  }
  function pointerMove(e){
    const state=pointer.current
    if(!state){if(e.pointerType==='mouse')setHovered(hitIndex(e));return}
    if(state.id!==e.pointerId)return
    const dx=e.clientX-state.x,dy=e.clientY-state.y;state.x=e.clientX;state.y=e.clientY;state.length+=Math.hypot(dx,dy)
    if(state.length<4)return
    const c=camera.current
    if(state.pan){const k=Math.min(e.currentTarget.clientWidth/638,e.currentTarget.clientHeight/478)*c.zoom;c.x=clamp(c.x+dx/k,-330,330);c.y=clamp(c.y+dy/k,-300,335)}
    else{c.angle=(c.angle+dx*.008)%(Math.PI*2);c.pitch=clamp(c.pitch+dy*.003,.29,.87)}
    render()
  }
  function hitIndex(e){
    if(!drawing.current)return -1
    const box=e.currentTarget.getBoundingClientRect()
    return pickFloor(drawing.current.hits,(e.clientX-box.left)*e.currentTarget.width/box.width,(e.clientY-box.top)*e.currentTarget.height/box.height)
  }
  function pointerEnd(e){
    const state=pointer.current
    if(!state||state.id!==e.pointerId)return
    pointer.current=null
    if(state.length<4&&!state.pan){
      const now=performance.now(), last=lastFloorTap.current
      if(last&&now-last.time<450&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<12)return
      const index=hitIndex(e)
      if(index!==-1){lastFloorTap.current={time:now,x:e.clientX,y:e.clientY};focusFloor(index);return}
    }
    scheduleReturn()
  }
  function closeCard(){pinned.current=false;camera.current.floor=-1;setSelected(-1);render();scheduleReturn()}
  function onKeyDown(e){
    const key=e.key.toLowerCase()
    if(!['r','home','+','=','-','1','2','3','4'].includes(key))return
    e.preventDefault();e.stopPropagation()
    if(key==='r'||key==='home')reset()
    else if(key==='+'||key==='=')zoomBy(1.18)
    else if(key==='-')zoomBy(1/1.18)
    else focusFloor(Number(key)-1)
  }
  return <figure className="tg-tower-teaser tg-explorable" aria-label={t('Project district','プロジェクト地区')}>
    <div className="tg-tower-scene">
      <canvas ref={canvas} data-floor={floor} className={available?(hovered>=0?'tg-floor-target':''):'tg-canvas-fallback'} tabIndex={available?0:-1}
        aria-label={t('District map. Drag to orbit and tilt, Shift-drag to pan, scroll to zoom, click a tower floor to focus. R resets.','地図：ドラッグで回転・傾斜、Shift＋ドラッグで移動、スクロールで拡大縮小、階をクリックして拡大。Rでリセット。')}
        onKeyDown={onKeyDown} onContextMenu={e=>e.preventDefault()} onPointerLeave={()=>setHovered(-1)}
        onPointerDown={pointerStart} onPointerMove={pointerMove} onPointerUp={pointerEnd}
        onLostPointerCapture={()=>{pointer.current=null}} onPointerCancel={()=>{pointer.current=null;scheduleReturn()}} />
      {!available&&<img src={city} width="620" height="440" alt={t('Project district illustration','プロジェクト地区のイラスト')} />}
      <span ref={title} className="tg-district-title" aria-hidden="true">{t('Project District','プロジェクト地区')}</span>
      {floor>=0&&<span ref={floorTag} key={floor} className="tg-journey-floor" data-level={floor} aria-hidden="true">{stops[floor]}</span>}
      {hovered>=0&&<span className="tg-floor-tooltip" aria-hidden="true">{floorInfo[hovered].name}</span>}
    </div>
    {selected>=0&&<aside key={selected} className="tg-project-peek" aria-label={t('Selected project','選択した作品')}>
      <div><span className="tg-tower-kicker">{floorInfo[selected].floor[jp?1:0]}</span><h2>{floorInfo[selected].name}</h2><p>{floorInfo[selected].intro[jp?1:0]}</p></div>
      <a href="#projects" onClick={e=>{e.preventDefault();onOpen(selected)}}>{t('Go to project','作品を見る')} <span aria-hidden="true">↗</span></a>
      <button className="tg-peek-close" type="button" aria-label={t('Close project preview','プレビューを閉じる')} onClick={closeCard}>×</button>
    </aside>}
    <figcaption className="tg-tower-caption">
      <p className="tg-journey-status" aria-live="polite">{floor>=0?stops[floor]:''}</p>
      <button type="button" onClick={travel}>{t(run?'Replay journey':'Start my journey',run?'もう一度':'旅をはじめる')} <span aria-hidden="true">✦</span></button>
    </figcaption>
  </figure>
}
