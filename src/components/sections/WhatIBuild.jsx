import {useId,useState} from 'react'
import {useLanguage} from '../../contexts/LanguageContext.jsx'
import en from '../../content/en'
import jp from '../../content/jp'
import Container from '../layout/Container.jsx'
import SectionTitle from '../ui/SectionTitle.jsx'

const flows={
  submissions:{
    en:[['Save','Save again'],'Check request ID','One saved record','What if the details changed?','Ask for a new save','If the same request ID arrives with different details, reject it instead of quietly changing what was saved.'],
    jp:[['保存','もう一度保存'],'リクエストIDを確認','保存は1件だけ','内容が変わっていたら？','新しい保存操作を案内','同じIDで異なる内容が届いた場合は、既存データを上書きせずに処理を拒否します。']
  },
  latency:{
    en:[['Visitor opens page','Map still loading'],'Separate the map','Project links ready','What if the map never loads?','Keep project links visible','Leave a static city image and working links. The map is an enhancement, not the only way in.'],
    jp:[['ページを開く','地図を読み込み中'],'地図を分けて読み込む','作品リンクは表示済み','地図の読み込みに失敗したら？','作品リンクを残す','地図が表示できなくても、街の静止画と作品へのリンクは使えるようにします。']
  },
  'job-failures':{
    en:[['Job stopped','Error reported'],'Check if replay is safe','Retry safely or stop','What if rerunning could duplicate work?','Stop and ask for review','Do not retry automatically. Keep the failure visible and show the operator what to check before restarting.'],
    jp:[['ジョブが停止','エラーを検出'],'再実行の安全性を確認','安全なら再試行','処理が重複する恐れがあるなら？','止めて人に確認を求める','自動で再試行せず、失敗の内容と再開前に確認すべき点を表示します。']
  },
  uncertainty:{
    en:[['Model result','Low confidence'],'Show evidence and uncertainty','Human makes the call','What if the evidence is missing?','Leave the result undecided','Ask for better input instead of treating an incomplete result as a confident answer.'],
    jp:[['モデルの結果','確信度が低い'],'根拠と不確かさを表示','人が最終判断する','判断材料が不足していたら？','判断を保留する','不完全な結果を確定扱いせず、より良いデータの入力を求めます。']
  }
}

const converge=['M0 20 C46 20 36 40 80 40','M0 60 C46 60 36 40 80 40']
const forward=['M0 40 H80']
function FlowWire({paths,tail=false}){
  return <svg className={tail?'tg-flow-wire tg-flow-tail':'tg-flow-wire'} viewBox="0 0 80 80" preserveAspectRatio="none" aria-hidden="true">
    {paths.map(d=><path className="tg-flow-track" key={'track'+d} d={d} vectorEffect="non-scaling-stroke"/>)}
    {paths.map(d=><path className="tg-flow-signal" key={d} d={d} pathLength="1" vectorEffect="non-scaling-stroke"/>)}
  </svg>
}

export default function WhatIBuild(){
  const {language}=useLanguage()
  const japanese=language==='jp'
  const {heading,subtitle,items}=(japanese?jp:en).whatIBuild
  const [selected,select]=useState(0)
  const [stage,setStage]=useState('ready')
  const panelId=useId()
  const item=items[selected]
  const [inputs,action,result,whatIf,alternate,alternateCopy]=flows[item.id][japanese?'jp':'en']
  return <section id="what-i-build" className="relative section overflow-hidden">
    <Container className="relative z-10">
      <SectionTitle title={heading} subtitle={subtitle}/>
      <div className="tg-decision-lab mt-10">
        <div className="tg-lab-picker" role="group" aria-label={japanese?'場面を選ぶ':'Choose a scenario'}>
          {items.map((entry,i)=><button key={entry.id} type="button" aria-pressed={i===selected} aria-controls={panelId} onClick={()=>{select(i);setStage('ready')}}>
            <span aria-hidden="true">{String(i+1).padStart(2,'0')}</span>{entry.label}
          </button>)}
        </div>
        <div className="tg-lab-panel" id={panelId}>
          <p className="tg-lab-label">{japanese?'場面を試す':'Try a scenario'}</p>
          <h3>{item.question}</h3>
          <div className="tg-lab-flow" data-stage={stage} aria-label={japanese?'設計フロー':'Decision flow'}>
            <div className="tg-lab-inputs">{inputs.map(input=><span key={input}>{input}</span>)}</div>
            <FlowWire key={item.id+stage+'input'} paths={converge}/>
            <span className="tg-lab-step">{stage==='ready'?'?':action}</span>
            <FlowWire key={item.id+stage+'output'} paths={forward} tail/>
            <span className="tg-lab-result" key={item.id+stage}>{stage==='ready'?(japanese?'結果待ち':'Awaiting decision'):stage==='alternate'?alternate:result}</span>
          </div>
          <div className="tg-lab-note" role="status">{stage==='main'?item.decision:stage==='alternate'?alternateCopy:''}</div>
          <div className="tg-lab-controls">
            <button type="button" aria-pressed={stage==='main'} onClick={()=>setStage('main')}>{japanese?'設計判断を見る':'See my decision'}</button>
            {stage!=='ready'&&<button type="button" aria-pressed={stage==='alternate'} onClick={()=>setStage('alternate')}>{whatIf}</button>}
            <button type="button" className="tg-lab-reset" aria-disabled={stage==='ready'} onClick={()=>{if(stage!=='ready')setStage('ready')}}>{japanese?'最初に戻す':'Reset scenario'}</button>
          </div>
        </div>
      </div>
    </Container>
  </section>
}
