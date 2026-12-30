import { useId, useState } from 'react'

const cards=[
 {label:['Permissions','権限管理'],topic:['Role-based access','ロールベースのアクセス制御'], question:['Who gets to approve an expense?','経費を承認できるのは誰？'], answer:['Employees submit. Reviewers approve. A blocked attempt leaves the receipt pending.','社員が申請し、承認者が承認します。権限がなければ承認待ちのままです。'], trace:[['Receipt','Review','Approved'],['領収書','確認','承認']]},
 {label:['Background jobs','非同期処理'],topic:['Job lifecycle','ジョブの状態管理'], question:['What if the job outlasts the request?','リクエストより処理に時間がかかるときは？'], answer:['Run the job in the background and show its status as it moves through the queue.','ジョブをバックグラウンドで実行し、キューから完了までの進捗を表示します。'], trace:[['Queued','Running','Complete'],['待機','実行','完了']]},
 {label:['Human review','人による確認'],topic:['Human-in-the-loop AI','人が判断するAI'], question:['What happens when AI flags a defect?','AIが欠陥の可能性を示したら？'], answer:['Show the flag for review. The inspector, not the model, makes the final call.','AIの指摘は参考情報として表示し、最終判断は検査員が行います。'], trace:[['Image','AI flag','Human decision'],['画像','AIで検出','検査員の判断']]}
,
 {label:['Explainable predictions','説明可能な予測'],topic:['Model interpretability','モデルの解釈可能性'],question:['Can you see why a model made its prediction?','モデルが予測した理由を確認できる？'],answer:['This research prototype shows which inputs influenced a prediction, rather than showing a score alone. Not a clinical tool.','この研究用プロトタイプは、スコアだけでなく予測に影響した入力を説明します。臨床用途ではありません。'],trace:[['Prediction','Explanation','Research review'],['予測','説明','研究レビュー']]},
 {label:['Sensor analytics','センサー分析'],topic:['Multi-signal monitoring','複数の測定値を使った分析'],question:['What if one air reading misses the bigger picture?','一つの測定値だけでは全体像が見えないときは？'],answer:['I look at readings together to surface indoor-air patterns that a single threshold could miss. This card uses mock readings.','VERITASは複数の測定値を組み合わせ、単独の基準値では見えにくい室内環境の傾向を示します。表示はサンプルです。'],trace:[['Sensor readings','Combined signals','Risk summary'],['測定値','複合シグナル','リスク概要']]}
]
export default function WorkflowDeck({jp=false}){
 const [index,setIndex]=useState(0),[open,setOpen]=useState(false),id=useId()
 const l=jp?1:0, card=cards[index], health=index>=3
 const select=(i)=>{setIndex(i);setOpen(false)}
 return <section className="tg-deck" aria-label={jp?'設計のフラッシュカード':'Engineering flashcards'}>
  <div className="tg-deck-options" role="group" aria-label={jp?'テーマを選ぶ':'Choose a workflow'}>
   {cards.slice(0,3).map((item,i)=><button key={item.label[0]} type="button" aria-pressed={index===i} onClick={()=>select(i)}>{item.label[l]}</button>)}
   <button type="button" aria-pressed={health} onClick={()=>{if(!health)select(3)}}>{jp?'健康データ':'Health data'}</button>
  </div>
  {health&&<div className="tg-deck-health" role="group" aria-label={jp?'健康プロジェクト':'Health topics'}>
    {cards.slice(3).map((item,i)=><button key={item.label[0]} type="button" aria-pressed={index===3+i} onClick={()=>select(3+i)}>{item.label[l]}</button>)}
  </div>}
  <button type="button" className={'tg-deck-card'+(open?' tg-deck-revealed':'')} aria-expanded={open} aria-controls={id} onClick={()=>setOpen(v=>!v)}>
   <span className="tg-deck-rotor" key={card.label[0]}>
    <span className="tg-deck-side tg-deck-front" aria-hidden={open}>
     <span className="tg-deck-project">{card.topic[l]}</span>
     <span className="tg-deck-question">{card.question[l]}</span>
     <span className="tg-deck-affordance">{jp?'設計判断を見る':'Reveal decision'} <span aria-hidden="true">↻</span></span>
    </span>
    <span className="tg-deck-side tg-deck-back" id={id} aria-hidden={!open}>
     <span className="tg-deck-project">{card.topic[l]}</span>
     <span className="tg-deck-answer">{card.answer[l]}</span>
     <span className="tg-deck-trace">{card.trace[l].map((c,i)=><span key={c}>{i>0&&<span aria-hidden="true" className="tg-deck-arrow"> → </span>}{c}</span>)}</span>
     <span className="tg-deck-affordance">{jp?'カードに戻る':'Flip back'} <span aria-hidden="true">↶</span></span>
    </span>
   </span>
  </button>
 </section>
}
