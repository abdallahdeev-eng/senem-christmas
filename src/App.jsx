import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Gift, Heart, RotateCcw, Snowflake, Sparkles } from 'lucide-react';
import LanguageSelector from './components/LanguageSelector.jsx';
import Snowfall from './components/Snowfall.jsx';
import BouquetScene from './components/BouquetScene.jsx';
import { translations } from './translations/translations.js';

export default function App(){
 const [lang,setLang]=useState('en'),[opened,setOpened]=useState(false),[replay,setReplay]=useState(0),[pointer,setPointer]=useState({x:-100,y:-100});const t=translations[lang];
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=t.dir},[lang,t.dir]);
 useEffect(()=>{if(matchMedia('(pointer: fine)').matches){const move=e=>setPointer({x:e.clientX,y:e.clientY});window.addEventListener('pointermove',move,{passive:true});return()=>window.removeEventListener('pointermove',move)}},[]);
 const enter=()=>{setOpened(true);setReplay(n=>n+1);window.scrollTo({top:0,behavior:'smooth'})};
 const back=()=>{setOpened(false);window.scrollTo({top:0,behavior:'smooth'})};
 return <main className={`app ${lang==='ar'?'arabic':''}`}><span aria-hidden="true" className="cursor-glow" style={{transform:`translate3d(${pointer.x-7}px,${pointer.y-7}px,0)`}}/>
  <AnimatePresence mode="wait">
   {!opened ? <motion.section key="intro" className="intro" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,scale:1.025,filter:'blur(8px)'}} transition={{duration:.8}}>
    <div className="intro-glow"/><Snowfall count={85}/><header className="topbar"><a className="brand" href="#top" aria-label="For Senem"><span className="brand-mark"><Snowflake size={16}/></span><span>FOR SENEM</span></a><LanguageSelector value={lang} onChange={setLang}/></header>
    <motion.div className="intro-content" initial={{y:22,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.2,duration:1,ease:[.2,.7,.2,1]}}>
     <motion.div className="gift-orbit" animate={{y:[0,-8,0],rotate:[-4,4,-4]}} transition={{duration:5,repeat:Infinity,ease:'easeInOut'}}><span className="orbit-ring"/><span className="gift-box"><Gift size={23}/></span><span className="orbit-star star-one">✦</span><span className="orbit-star star-two">✧</span></motion.div>
     <p className="eyebrow">A SMALL GESTURE · A LITTLE MAGIC</p><h1>{t.opening}</h1>
     <div className="intro-copy">{t.intro.map((line,i)=><motion.p key={line} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:.5+i*.14,duration:.65}}>{line}</motion.p>)}</div>
     <p className="greeting">{t.merry}</p>
     <motion.button className="open-button" onClick={enter} whileHover={{scale:1.025}} whileTap={{scale:.98}}><Gift size={17}/>{t.open}<span className="button-sheen"/></motion.button>
     <span className="intro-caption">A winter surprise, made just for you</span>
    </motion.div><div className="intro-bottom"><span>01 — A CHRISTMAS NOTE</span><span>WITH LOVE, IN WINTER</span></div>
   </motion.section> : <motion.div key="main" className="experience" initial={{opacity:0,scale:1.02}} animate={{opacity:1,scale:1}} transition={{duration:1.05,ease:[.2,.7,.2,1]}}>
    <section className="hero" id="top"><div className="hero-topbar"><a className="brand" href="#top"><span className="brand-mark"><Snowflake size={16}/></span><span>FOR SENEM</span></a><LanguageSelector compact value={lang} onChange={setLang}/></div><div className="hero-wash"/><Snowfall count={65} className="hero-snow"/>
     <BouquetScene replayKey={replay} words={lang==='ar'?'عيد ميلاد مجيد يا Senem':lang==='tr'?'Mutlu Noeller, Senem':'Merry Christmas, Senem'}/>
     <div className="hero-copy"><motion.p className="eyebrow" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:.55}}>A LITTLE WINTER MAGIC</motion.p><motion.h1 initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.7,duration:.8}}>{t.hero}</motion.h1><motion.p className="subtitle" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1}}>{t.subtitle}</motion.p><div className="title-rule"><span/><Sparkles size={13}/><span/></div></div>
     <a className="scroll-cue" href="#note"><span>{t.scroll}</span><ArrowDown size={15}/></a><div className="hero-index">WINTER · 25 <i/> SENEM</div>
    </section>
    <section className="note-section" id="note"><div className="note-star">✧</div><motion.article className="message-card" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.35}} transition={{duration:.9,ease:[.2,.7,.2,1]}}><div className="card-top"><span>FOR YOU</span><Heart size={17}/></div><div className="card-flower">❧</div><h2>{t.noteTitle}</h2><p>{t.note}</p><div className="card-signoff">With warmth <span>♡</span></div></motion.article><div className="note-actions"><button onClick={()=>setReplay(n=>n+1)}><RotateCcw size={14}/>{t.replay}</button><button onClick={back}><Snowflake size={14}/>{t.back}</button></div><footer>{t.footer}<span className="footer-heart"> ♥ </span> Senem</footer></section>
   </motion.div>}
  </AnimatePresence>
 </main>
}
