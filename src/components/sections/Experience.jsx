import Container from '../layout/Container.jsx'
import CareerStation from '../career/CareerStation.jsx'
import {useLanguage} from '../../contexts/LanguageContext.jsx'
export default function Experience(){const jp=useLanguage().language==='jp';return <section id="experience" className="relative section overflow-hidden">{jp&&<div className="absolute inset-0 z-0 pointer-events-none" style={{background:'rgba(18, 10, 6, 0.75)'}}/>}<Container className="relative z-10"><CareerStation/></Container></section>}
