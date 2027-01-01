import BuildSnapshot from './BuildSnapshot.jsx'
import {useReducer} from 'react'

export const initialLift={role:'employee',status:'draft',denied:false,log:[]}
export function liftReducer(s,a){
  switch(a){
    case 'reset': return initialLift
    case 'switch': return {...s,role:s.role==='employee'?'reviewer':'employee',denied:false}
    case 'submit': return s.status==='draft'&&s.role==='employee'?{...s,status:'pending',log:[...s.log,'submitted']}:s
    case 'approve':
      if(s.status!=='pending')return s
      if(s.role!=='reviewer')return s.denied?s:{...s,denied:true,log:[...s.log,'denied']}
      return {...s,status:'approved',denied:false,log:[...s.log,'approved']}
    default:return s
  }
}
export default function ApprovalLift({jp=false}) {
  const [s,dispatch]=useReducer(liftReducer,initialLift), t=(en,ja)=>jp?ja:en
  const note=s.denied?t('This needs a reviewer. The receipt is still pending.','承認者が必要です。領収書は承認待ちのままです。'):
    s.status==='approved'?t('Approved. Receipt FR-024 reached the penthouse.','承認済み。領収書 FR-024 が最上階に到着しました。'):
    s.status==='pending'?t('Waiting for approval. Try approving as an employee or switch roles.','承認待ちです。社員として承認を試すか、役割を切り替えてください。'):
    t('A sample ¥4,800 travel receipt is ready at the lobby.','4,800円の交通費領収書がロビーにあります。')
  const statuses={submitted:t('Employee submitted the receipt','社員が領収書を提出'),denied:t('Employee approval denied. Receipt unchanged.','社員の承認を拒否・領収書の状態は変更なし'),approved:t('Reviewer approved the receipt','承認者が領収書を承認')}
  return <>
   <div className="tg-lift-layout">
    <div className="tg-lift" data-status={s.status} data-denied={s.denied} aria-hidden="true">
      <span>{t('Penthouse','最上階')}</span><span>{t('Review gate','審査階')}</span><span>{t('Lobby','ロビー')}</span>
      <div className="tg-lift-shaft"><div className="tg-lift-car">FR‑024</div></div>
    </div>
    <div>
     <p>{t('You are','現在の役割：')} <strong>{s.role==='employee'?t('Employee','社員'):t('Reviewer','承認者')}</strong></p>
     <div className="tg-tower-step" role="status">{note}</div>
     <div className="tg-lift-actions">
       {s.status==='draft'?<button type="button" onClick={()=>dispatch('submit')}>{t('Send receipt','領収書を提出')}</button>:
        s.status==='pending'?<><button type="button" onClick={()=>dispatch('approve')}>{t('Try to approve','承認する')}</button><button type="button" onClick={()=>dispatch('switch')}>{s.role==='employee'?t('Switch to Reviewer','承認者に切り替え'):t('Switch to Employee','社員に切り替え')}</button></>:
        <button type="button" onClick={()=>dispatch('reset')}>{t('Restart demo','最初からやり直す')}</button>}
     </div>
    </div>
   </div>
   <BuildSnapshot project='FinKizuna ERP' jp={jp}>
     <p>{t('Submission and approval are separate permissions. This preview simulates the checks in the browser; in a real deployment you enforce the rule on the server. A denied approval must leave the receipt pending.','提出と承認は別の権限です。このプレビューはブラウザー上で権限チェックを再現しています。本番ではサーバー側で制御し、拒否された場合は承認待ちのままにします。')}</p>
     {s.log.length>0&&<ol className="tg-lift-log" aria-label={t('Demo event log','イベントログ')}>{s.log.map(e=><li key={e}>{statuses[e]}</li>)}</ol>}
   </BuildSnapshot>
  </>
}
