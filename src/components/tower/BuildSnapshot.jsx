const snapshots={
 'FinKizuna ERP':[
 ['Expense submission and approval should not share the same permissions.','経費の申請と承認に同じ権限を与えない。'],
 ['Separate employee and reviewer roles; a denied approval leaves the receipt pending.','社員と承認者の権限を分離し、承認拒否時は確認待ちのままにする。'],
 ['Mock receipt and browser simulation. Production enforcement belongs on the server.','サンプル領収書とブラウザー上の再現。本番ではサーバー側で制御します。']],
 'DataFlowX':[
 ['Research jobs can outlast the web request that starts them.','研究ジョブの処理は、開始リクエストより長く続くことがあります。'],
 ['Dispatch the job in the background and keep its status visible to the user.','バックグラウンドで実行し、処理状況を表示する。'],
 ['The sample shows job states, not actual research computation.','サンプルは実際の計算ではなく、処理状況を示します。']],
 'ZenKensa':[
 ['Inspectors need to spot surface defects without giving up final judgment.','表面の欠陥を見つけ、最終判断は検査員が行う。'],
 ['Show AI results as a reference; keep the pass or fail decision with the inspector.','AIは参考情報を提示し、合否は検査員が決める。'],
 ['Illustrative inspection; no live model is running in this preview.','サンプル検査であり、プレビューでは実際のモデルを実行しません。']],
 'VERITAS':[
 ['A single reading can miss risks that appear only when factors combine.','個別の測定値だけでは見落とす複合リスクがある。'],
 ['Present a scenario from several readings instead of highlighting just one threshold.','単一の基準値ではなく、複数の測定値から状況を示す。'],
 ['Mock sensor inputs; not a real-world safety assessment.','架空のセンサー入力です。実際の安全性評価ではありません。']]
}
export default function BuildSnapshot({project,jp=false,children}){
  const labels=jp?['課題','設計判断','デモの範囲']:['Problem','Key decision','Demo scope']
  return <details><summary>{jp?'設計の裏側':'Behind the Build'}</summary>
    <dl className="tg-build-review">{snapshots[project].map((pair,i)=><div key={i} style={{display:'contents'}}><dt>{labels[i]}</dt><dd>{pair[jp?1:0]}</dd></div>)}</dl>
    {children&&<details><summary>{jp?'実装の詳細':'Read the build notes'}</summary>{children}</details>}
  </details>
}
