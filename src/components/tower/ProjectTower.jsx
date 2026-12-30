import BuildSnapshot from './BuildSnapshot.jsx'
import ApprovalLift from './ApprovalLift.jsx'
import { useState, useRef, useEffect } from 'react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
const floors=[
 {name:'FinKizuna ERP',level:'Penthouse',ja:'最上階',desc:['Follow an expense from receipt to approval.','領収書から経費承認までの流れを体験。'],steps:[['Receipt ready','領収書を準備'],['Awaiting review','承認待ち'],['Approved','承認済み']],actions:[['Submit receipt','領収書を提出'],['Approve as reviewer','承認する']],why:['Role permissions separate expense submission from approval.','申請者と承認者の権限を分離しています。']},
 {name:'DataFlowX',level:'Floor 03',ja:'3階',desc:['Follow a simulated job through its lifecycle.','サンプルジョブの処理状況を確認。'],steps:[['Sample ready','準備完了'],['Queued','待機中'],['Running','実行中'],['Completed','完了']],actions:[['Submit job','ジョブを送信'],['Start worker','処理を開始'],['Finish job','処理を完了']],why:['Background work and status tracking are separate from the request that starts the job. The computation is simulated.','ジョブの実行と進捗管理をリクエストから分離しています。計算処理はシミュレーションです。']},
 {name:'ZenKensa',level:'Floor 02',ja:'2階',desc:['You spot a thin scratch on a sample metal surface. What would you do?','金属表面に細い傷を見つけました。どう判断しますか？'],steps:[['Choose an inspection decision','検査結果を選択'],['Sample AI assessment: possible defect','AIの参考結果：欠陥の可能性']],actions:[['Flag for review','要確認として記録']],why:['AI provides a reference; the human inspector owns the final decision.','AIの判定は参考情報です。最終判断は検査員が行います。']},
 {name:'VERITAS',level:'Ground floor',ja:'1階・入口',desc:['View a mock environmental assessment as sensor readings change.','センサー値が変化した場合の環境リスク判定を確認。'],steps:[['Baseline sample','基準サンプル'],['Higher CO₂ and humidity flagged for review','CO₂と湿度の上昇を確認'],['Ventilation scenario recorded','換気シナリオを記録']],actions:[['Simulate sensor readings','センサー値を再現'],['Try a ventilation scenario','換気シナリオを試す']],why:['The assessment considers combinations of readings. These values are illustrative and not safety guidance.','複数の測定値を組み合わせて判定します。表示はサンプルで、安全性の判断には使えません。']}
]
export default function ProjectTower({directFinKizuna = false, initialProject = 0}) {
  const jp=useLanguage().language==='jp', l=jp?1:0
  const [selected,setSelected]=useState(initialProject),[step,setStep]=useState(0)
  const f=floors[selected], heading=useRef(null)
  useEffect(()=>{if(directFinKizuna) heading.current?.focus()},[directFinKizuna])
  return <section className="tg-tower-projects" aria-labelledby="tg-tower-title">
    <span className="tg-tower-kicker">{jp?'階を選ぶ':'Choose a floor'}</span>
    <h2 id="tg-tower-title">{jp?'プロジェクトタワー':'Project Tower'}</h2>
    <div className="tg-tower-layout">
      <nav aria-label={jp?'プロジェクトの一覧':'Project floors'}>{floors.map((v,i)=><button key={v.name} type="button" aria-pressed={i===selected} onClick={()=>{setSelected(i);setStep(0)}}><small>{jp?v.ja:v.level}</small>{v.name}</button>)}</nav>
      <article key={selected} className="tg-tower-demo">
        <span className="tg-tower-kicker">{jp?'サンプルデータ':'Illustrative demo · mock data'}</span>
        <h3 tabIndex={-1} ref={heading}>{f.name}</h3><p>{f.desc[l]}</p>
        {selected===0 ? <ApprovalLift jp={jp} /> : <>
        <div className="tg-tower-step" aria-live="polite">{f.steps[step][l]}</div>
        <button type="button" onClick={()=>setStep(i=>(i+1)%f.steps.length)}>{f.actions[step]?.[l]??(jp?'もう一度':'Restart demo')}</button>
        <BuildSnapshot project={f.name} jp={jp}><p>{f.why[l]}</p></BuildSnapshot>
        </>}
      </article>
    </div>
  </section>
}
