import {useRef,useState} from 'react'
import {useLanguage} from '../../contexts/LanguageContext.jsx'
import microscope from './microscope.svg?raw'
import eyepiece from './eyepiece.svg?raw'
import smallview from './smallview.svg?raw'
import './BioResearchLab.css'

const steps=[
['Genomic data analysis','ゲノムデータ分析','Convert viral sequence information into meaningful features for computational analysis.','ウイルス配列情報を計算分析に利用できる特徴へ変換。'],
['Resistance prediction','薬剤耐性予測','Apply machine learning to explore patterns associated with drug resistance.','機械学習を用いて薬剤耐性に関連するパターンを探索。'],
['Explainable AI','説明可能AI','Use SHAP-based explanations to make model predictions more interpretable.','SHAPによる説明を活用し、モデルの予測を解釈しやすくする。'],
['Batch research workflow','バッチ研究ワークフロー','Support analysis of multiple sequences and clear visualization for research review.','複数の配列分析と、研究レビューのための分かりやすい可視化を支援。']]
function Art({content}) {return <div className="art" dangerouslySetInnerHTML={{__html:content}}/>}
export default function BioResearchLab({project}){
 const jp=useLanguage().language==='jp',t=(en,ja)=>jp?ja:en
 const [focus,setFocus]=useState(false),dialog=useRef(null),focusButton=useRef(null)
 const toggle=()=>setFocus(v=>!v)
 return <div className="bio-lab" lang={jp?'ja':'en'}><section className="lab" aria-label={t('Bio Research Lab','バイオ研究ラボ')}>
  <div className="strip"><span><i className="dot" aria-hidden="true"/>{t('Bio Research Lab','バイオ研究ラボ')}</span><span>{t('Computational research','計算生物学研究')}</span></div>
  <div className="grid"><div className={'scene '+(focus?'focused':'')}><Art content={microscope}/><button className="lens-button" onClick={toggle} aria-expanded={focus} aria-label={t('Focus microscope','顕微鏡をフォーカス')}><span>⊕</span></button>
  <div className="scope" aria-hidden={!focus}><div className="scope-label">{t('Inside the microscope','顕微鏡の中')}</div><div className="scope-rim"><div className="scope-glass"><Art content={eyepiece}/><span className="scope-cross"/><span className="scan"/></div></div><div className="scope-foot"><span>{t('In focus','フォーカス完了')}</span><span>{t('Illustrative sequence pattern','配列パターンの概念図')}</span></div></div><span className="caption">{t('Computational biology','計算生物学')}</span></div>
  <div className={'detail '+(focus?'active':'')}><div className={'view '+(focus?'focused-view':'')}><Art content={smallview}/></div><div className="eyebrow">{focus?t('Research in focus','研究を観察中'):t('Ready to explore','観察を開始')}</div>
  {!focus?<div className="initial"><h2>{t('Look closer.','もっと深く見る。')}</h2><p className="placeholder">{t('Focus the microscope to discover the research where biology meets software engineering.','顕微鏡をフォーカスして、生物学とソフトウェア工学が交わる研究をご覧ください。')}</p></div>:null}
  <div className="reveal" hidden={!focus}><h2>{t('Explainable HIV Drug Resistance','説明可能AIによるHIV薬剤耐性研究')}</h2><p className="desc">{t('A computational research system exploring drug-resistance patterns in viral sequence data, with explainable machine learning to understand model predictions.','ウイルス配列データの薬剤耐性パターンを探索し、説明可能な機械学習を通じてモデルの予測を理解する研究システム。')}</p><div className="research"><span className="tag">{t('Bioinformatics','バイオインフォマティクス')}</span><span className="tag">{t('Explainable AI','説明可能AI')}</span><span className="tag">{t('Dry lab','ドライラボ')}</span></div>
  <div className="actions"><a className="btn" href={project?.githubUrl??'https://github.com/TusharGarg07/Explainable-HIV-Drug-Resistance-System'} target="_blank" rel="noopener noreferrer">{t('Explore project ↗','プロジェクトを見る ↗')}</a>{project?.liveUrl&&<a className="btn secondary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">{t('Live demo ↗','ライブデモ ↗')}</a>}<button className="btn secondary" onClick={()=>dialog.current?.showModal()}>{t('Research approach','研究アプローチ')}</button></div></div>
  <button ref={focusButton} className="btn secondary focus-control" onClick={toggle}>{focus?t('Reset focus','フォーカスをリセット'):t('Focus microscope','顕微鏡をフォーカス')}</button></div></div>
  <div className="footer"><span>{t('For research and education only. Not for clinical use.','研究と教育を目的としています。臨床用途ではありません。')}</span><span>{t('Illustrative molecular visualization','分子の概念図')}</span></div></section>
  <dialog className="modal" ref={dialog} aria-labelledby="bio-approach-title"><button className="close" onClick={()=>dialog.current?.close()} aria-label={t('Close','閉じる')}>×</button><div className="eyebrow">{t('Research approach','研究アプローチ')}</div><h3 id="bio-approach-title">{t('From biological data to explainable insight.','生物学データから説明可能な知見へ。')}</h3><div className="approach-grid">{steps.map(([en,ja,desc,jdesc],i)=><article key={en} className="approach-step"><span className="step-n">0{i+1}</span><h4>{t(en,ja)}</h4><p>{t(desc,jdesc)}</p></article>)}</div><p className="approach-note">{t('Research and education only. Not for clinical use.','研究・教育目的のみ。臨床用途ではありません。')}</p></dialog>
 </div>
}
