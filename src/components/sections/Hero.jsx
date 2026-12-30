import {useEffect, useRef, useState} from 'react'
import {useLanguage} from '../../contexts/LanguageContext.jsx'
import WorkflowDeck from '../tower/WorkflowDeck.jsx'

const welcomeGlyphs={
  W:['10001','10001','10001','10101','10101','10101','01010'],
  E:['11111','10000','10000','11110','10000','10000','11111'],
  L:['10000','10000','10000','10000','10000','10000','11111'],
  C:['01111','10000','10000','10000','10000','10000','01111'],
  O:['01110','10001','10001','10001','10001','10001','01110'],
  M:['10001','11011','10101','10101','10001','10001','10001'],
}
function WelcomeSign(){
  return <svg className="tg-boot-welcome" viewBox="0 0 43 9" aria-hidden="true">
    {'WELCOME'.split('').map((letter,i)=><g key={i} style={{'--letter-index':i}}>
      {welcomeGlyphs[letter].flatMap((row,y)=>Array.from(row,(dot,x)=>dot==='1'
        ? <circle key={y*5+x} cx={i*6+x+1.5} cy={y+1.5} r=".31"/> : null))}
    </g>)}
  </svg>
}

const snowFlakes = Array.from({length:32},(_,i)=>{
  const duration=10+(i*7%13)*.56
  return {
    '--snow-x': `${(i*31+9)%101}%`,
    '--snow-size': `${1.2+(i*5%9)*.34}px`,
    '--snow-alpha': .24+(i*3%11)*.038,
    '--snow-duration': `${duration.toFixed(2)}s`,
    '--snow-phase': `${(-duration*((i*19+5)%37)/37).toFixed(2)}s`,
    '--snow-drift': `${(i%2?1:-1)*(25+i*11%72)}px`,
  }
})
function NightSnow(){
  return <div className="tg-boot-snow" aria-hidden="true">
    {snowFlakes.map((style,i)=><i key={i} style={style}/>)}
  </div>
}

export default function Hero({towerTeaser}) {
  const jp=useLanguage().language==='jp'
  const dialog=useRef(null)
  const title=useRef(null)
  const [phase,setPhase]=useState('initial')
  const finish=(skipped=false)=>{
    if(dialog.current?.open) dialog.current.close()
    setPhase(skipped?'skipped':'played')
    if(skipped) requestAnimationFrame(()=>title.current?.focus({preventScroll:true}))
  }
  useEffect(()=>{
    const node=dialog.current
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || typeof node?.showModal!=='function' || location.hash) {
      setPhase('skipped')
      return
    }
    node.showModal()
    setPhase('opening')
    const revealTimer=window.setTimeout(()=>{if(node.open)setPhase('played')},7280)
    const closeTimer=window.setTimeout(()=>{if(node.open)node.close()},7900)
    const onMotion=()=>{if(motion.matches && node.open){node.close();setPhase('skipped')}}
    motion.addEventListener('change',onMotion)
    return ()=>{window.clearTimeout(revealTimer);window.clearTimeout(closeTimer);motion.removeEventListener('change',onMotion);if(node.open)node.close()}
  },[])
  return <section className={`tg-editorial-hero ${phase==='played'?'tg-engine-online tg-boot-played':''}`} id="hero" aria-label={jp?'ポートフォリオ':'Portfolio introduction'} lang={jp?'ja':'en'}>
    <dialog className="tg-boot" ref={dialog} aria-labelledby="tg-boot-title" onCancel={e=>{e.preventDefault();finish(true)}}>
      <div className="tg-boot-grid" aria-hidden="true"/>
      <div className="tg-boot-facade" aria-hidden="true">
        <div className="tg-boot-glass"><span className="tg-boot-window-light" /></div>
      </div>
      <NightSnow />
      <WelcomeSign />
      <p className="tg-boot-title" id="tg-boot-title">{jp?'街をライトアップ':'Power up the city'}</p>
    </dialog>
    <div className="tg-editorial-copy">
      <div id="tg-engine-intro" key={phase==='played'?'revealed':'base'}>
        <p className="tg-editorial-eyebrow">{jp?'ソフトウェアエンジニア':'Software engineer'}</p>
        <h1 id="tg-hero-title" ref={title} tabIndex={-1}><span className="tg-hero-neon-name">Tushar Garg</span><span>.</span></h1>
        <p className="tg-editorial-lead">{jp?'複雑な業務を支えるバックエンドをつくる。':'I build backends for complex workflows.'}</p>
        <p className="tg-editorial-note">{jp?'API、権限管理、非同期処理を設計し、作業がどこまで進んだかを追えるようにします。':'I design APIs, permissions, and background jobs so people can see where work stands and what happens next.'}</p>
      </div>
      <div className="tg-boot-skills"><WorkflowDeck jp={jp} /></div>
      <a className="tg-editorial-cta" href="#projects">{jp?'作品を見る':'Explore projects'} <span aria-hidden="true">↗</span></a>
    </div>
    {towerTeaser}
  </section>
}
