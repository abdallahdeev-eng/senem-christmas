import { useEffect, useState } from 'react';

/* A rose grows from its seed in four timed botanical stages. */
export default function BouquetScene({ replayKey=0, words='Merry Christmas, Senem' }) {
 const [stage,setStage]=useState('seed');
 useEffect(()=>{setStage('seed');const a=setTimeout(()=>setStage('growing'),750),b=setTimeout(()=>setStage('walking'),1800),c=setTimeout(()=>setStage('budding'),2800),d=setTimeout(()=>setStage('bloom'),4400),e=setTimeout(()=>setStage('offering'),5900),f=setTimeout(()=>setStage('speaking'),7600);return()=>[a,b,c,d,e,f].forEach(clearTimeout)},[replayKey]);
 return <div className={`flower-stage stage-${stage}`} aria-label="A rose grows from a seed, blooms, and sends Senem a Christmas wish">
  <svg className="rose-art" viewBox="0 0 520 680" role="img" aria-label="A realistic red rose growing from a seed">
   <defs>
    <radialGradient id="petalOuter" cx="38%" cy="28%" r="78%"><stop stopColor="#ffb1a3"/><stop offset=".25" stopColor="#ed4b4e"/><stop offset=".68" stopColor="#ae102b"/><stop offset="1" stopColor="#4a0719"/></radialGradient>
    <linearGradient id="petalLight" x1=".15" y1="0" x2=".8" y2="1"><stop stopColor="#ffbeb1"/><stop offset=".34" stopColor="#ed5360"/><stop offset=".72" stopColor="#b31436"/><stop offset="1" stopColor="#5b0920"/></linearGradient>
    <radialGradient id="petalInner" cx="45%" cy="28%" r="75%"><stop stopColor="#ffc0a8"/><stop offset=".3" stopColor="#f14a55"/><stop offset=".72" stopColor="#c20d32"/><stop offset="1" stopColor="#6b0923"/></radialGradient>
    <linearGradient id="stem" x1="0" x2="1"><stop stopColor="#071c16"/><stop offset=".38" stopColor="#34744c"/><stop offset=".62" stopColor="#8ab077"/><stop offset="1" stopColor="#153b2b"/></linearGradient>
    <linearGradient id="leaf" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#0c3928"/><stop offset=".4" stopColor="#2d7548"/><stop offset=".72" stopColor="#75a56a"/><stop offset="1" stopColor="#16452f"/></linearGradient>
    <radialGradient id="seed" cx="33%" cy="25%" r="75%"><stop stopColor="#d5ac72"/><stop offset=".35" stopColor="#73502e"/><stop offset="1" stopColor="#241a18"/></radialGradient>
    <filter id="softShadow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="10"/></filter>
    <filter id="petalShadow" x="-50%" y="-40%" width="200%" height="190%"><feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#020611" floodOpacity=".42"/></filter>
    <filter id="warmGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="16"/></filter>
   </defs>
   <g className="winter-backdrop">
    <path d="M0 486Q63 455 122 476T255 470q70-26 131-3t134-5v218H0Z" fill="#a8c3d8" opacity=".1"/>
    <path d="M0 544q90-42 171-3t162-5q104-38 187 10v134H0Z" fill="#dce8f0" opacity=".095"/>
    <g fill="#112b31" opacity=".7"><path d="m30 487 40-117 41 117h-20l27 58H20l28-58Z"/><path d="m431 483 35-106 39 106h-19l25 54h-87l26-54Z"/><path d="m0 512 27-81 30 81H43l17 38H-4l18-38Z"/></g>
    <g fill="#d9e8ef" opacity=".58"><path d="M63 390h14l-7-20Z"/><path d="M459 407h13l-7-19Z"/><path d="M14 455h12l-6-17Z"/></g>
    <path d="M0 568q71-15 135 0t130 0 126 0 129 0v112H0Z" fill="#d6e4ef" opacity=".09"/>
   </g>
   <ellipse cx="260" cy="601" rx="132" ry="24" fill="#9ab9d3" opacity=".11" filter="url(#softShadow)"/>
   <ellipse className="soil" cx="260" cy="603" rx="103" ry="19" fill="#172129" stroke="#8296a8" strokeOpacity=".23"/>
   <path className="soil-glint" d="M180 600q80-23 160 0" fill="none" stroke="#cad9e7" strokeOpacity=".25"/>
   <g className="story-man"><g className="man-walk">
    <ellipse cx="112" cy="579" rx="40" ry="7" fill="#020713" opacity=".35"/>
    <path d="m94 516-7 55q-1 10 9 11h13l5-62Zm25 1 5 53q1 12 12 11h12l-4-65Z" fill="#182335" stroke="#8390a0" strokeOpacity=".25"/>
    <path d="M88 574q12-5 25 3l-1 10H83q-8-2 5-13m36-1q11-3 18 5l2 9h-32q-1-8 12-14" fill="#101621"/>
    <path d="M81 402q28-17 59 1l12 105q-30 21-74 3l9-77Z" fill="#25364b" stroke="#8295aa" strokeOpacity=".55" strokeWidth="1.5"/>
    <path d="m91 400 23 10 25-8-8 75-44 1Z" fill="#31475d"/><path d="m108 400 11 13 10-11-4 69-13 4Z" fill="#9b3444"/>
    <path d="m87 414-24 48 8 7 26-37m40-25 19 38-7 8-24-28" fill="none" stroke="#25364b" strokeWidth="13" strokeLinecap="round"/>
    <path d="m68 465 7 5 7 12-8 4-10-14Zm87-5 7 8-2 12-9-1-5-10Z" fill="#bd8669"/>
    <path d="M96 387q-3-32 22-34 27 1 26 33l-8 20-32-1Z" fill="#bd8669"/><path d="M91 384q-2-38 29-40 31 3 29 33l-8-9-4 7-11-13-4 18-10-13-8 12-7-5Z" fill="#17202c"/><path d="m98 371-5-20q-1-7 9-8l5 22m26-1 8-18q4-7 12-1l-13 26" fill="#182431"/><path d="M105 385h5m20 0h5" stroke="#17202a" strokeWidth="2" strokeLinecap="round"/><path d="M112 397q9 7 17 0" fill="none" stroke="#853c3c" strokeWidth="2"/>
   </g></g>
   <g className="story-girl"><ellipse cx="437" cy="578" rx="35" ry="6" fill="#020713" opacity=".34"/><path d="m420 505-7 63q-1 10 8 11h12l6-69Zm24 1 8 59q2 12 12 11l11-2-9-69Z" fill="#22263a" stroke="#a1a4bd" strokeOpacity=".25"/><path d="M413 573q10-6 21 2v11h-31q-3-7 10-13m40-2q13-3 18 8l9 7h-32q-6-9 5-15" fill="#161621"/><path d="M409 414q26-20 54-1l15 95q-37 21-77 1l8-69Z" fill="#5a263d" stroke="#c47a86" strokeOpacity=".55" strokeWidth="1.5"/><path d="m408 424-18 42 8 8 25-34m40-26 22 38-8 8-24-27" fill="none" stroke="#5a263d" strokeWidth="12" strokeLinecap="round"/><path d="m393 465 8 5 6 12-8 4-10-14Zm91 0 6 8-3 11-9-2-4-10Z" fill="#e4ad91"/><path d="M412 387q-2-34 24-35 29 2 27 36l-9 20-32-4Z" fill="#e8b99a"/><path d="M407 386q-4-44 29-46 36 5 32 49l-10-6-4-21-13 10-6-15-12 15-7-10-4 27Z" fill="#372638"/><path d="M416 391q-3 38 20 45 27-6 27-43l-10 5-4 21-13 9-11-11-2-20Z" fill="#372638"/><path d="M419 389h5m20 0h5" stroke="#402f35" strokeWidth="2" strokeLinecap="round"/><path d="M425 401q7 5 14 0" fill="none" stroke="#a45e63" strokeWidth="2"/><path d="M413 412q22 10 41 0l-2 10q-20 13-39 0Z" fill="#c3915a"/></g>
   <ellipse className="seed" cx="260" cy="591" rx="14" ry="21" transform="rotate(27 260 591)" fill="url(#seed)" stroke="#ebcf99" strokeOpacity=".45" strokeWidth="1.5"/>
   <path className="seed" d="M253 576q-2 13 6 28" fill="none" stroke="#f2d6a2" strokeOpacity=".5" strokeWidth="2"/>
   <g className="plant-stem"><path d="M258 584c8-87-7-166 9-247 8-39 25-67 35-87" fill="none" stroke="#071911" strokeOpacity=".7" strokeWidth="15" strokeLinecap="round"/><path d="M258 584c8-87-7-166 9-247 8-39 25-67 35-87" fill="none" stroke="url(#stem)" strokeWidth="9" strokeLinecap="round"/><path d="M262 553c7-82-7-144 8-212" fill="none" stroke="#b7ce91" strokeOpacity=".54" strokeWidth="1.6" strokeLinecap="round"/>
    <g className="leaf-left"><path d="M267 445c-59-55-117-40-116-7 1 38 57 60 116 7Z" fill="url(#leaf)" stroke="#91ae7e" strokeOpacity=".68" strokeWidth="1.2"/><path d="M160 438q48 7 104 8m-58-5-23-20m44 23-5-27m8 29 22-18" fill="none" stroke="#b1c895" strokeOpacity=".68" strokeWidth="1.2"/></g>
    <g className="leaf-right"><path d="M267 384c42-52 97-55 104-24 8 34-39 62-100 48Z" fill="url(#leaf)" stroke="#91ae7e" strokeOpacity=".65" strokeWidth="1.2"/><path d="M273 402q50-29 90-42m-57 27 7-26m9 20 24-19m-47 33-3-23" fill="none" stroke="#b1c895" strokeOpacity=".65" strokeWidth="1.2"/></g>
    <g className="leaf-upper"><path d="M270 357c-34-40-32-72-9-76 26-4 43 35 9 76Z" fill="url(#leaf)" stroke="#91ae7e" strokeOpacity=".58"/><path d="M266 354q-8-38-2-64" fill="none" stroke="#b1c895" strokeOpacity=".7"/></g>
    <g className="thorns" fill="#50764a"><path d="m264 482 13-13-4 18Z"/><path d="m263 421-12-12 3 17Z"/><path d="m275 353 12-12-4 17Z"/></g>
   </g>
   <g className="bud"><path d="M302 259c-34-4-48-28-39-53 5-15 20-26 38-30 20 6 34 19 38 34 6 23-9 43-37 49Z" fill="url(#stem)" stroke="#9ab885" strokeOpacity=".55"/><path d="M300 247c-20-8-24-23-16-39 7 13 14 14 17-17 8 20 14 22 22 10 2 21-5 38-23 46Z" fill="url(#petalInner)" stroke="#ffb0a2" strokeOpacity=".55"/></g>
   <g className="bloom" filter="url(#petalShadow)">
    <ellipse className="bloom-light" cx="302" cy="213" rx="95" ry="88" fill="#c62445" opacity=".2" filter="url(#warmGlow)"/>
    <g fill="url(#petalOuter)" stroke="#ffb1a2" strokeOpacity=".32" strokeWidth="1.1">
     <path d="M302 218C247 191 233 145 260 119c30-29 70-9 75 34 28-40 76-29 80 7 5 41-43 61-113 58Z"/>
     <path d="M302 217c-60 17-104-11-91-48 11-31 49-34 82-4-17-49 11-80 43-65 35 17 28 69-34 117Z"/>
     <path d="M304 219c4 61-31 100-64 77-29-20-22-57 14-82-52 4-72-34-47-58 27-26 75-7 97 63Z"/>
     <path d="M304 217c53 34 59 86 22 101-33 13-59-15-54-59-28 45-69 36-76 1-7-37 38-68 108-43Z"/>
     <path d="M303 217c52-32 100-13 91 25-8 34-45 41-81 14 23 47 0 81-34 70-37-12-38-64 24-109Z"/>
     <path d="M303 217c-3-58 36-94 66-68 25 22 15 58-23 80 52 1 68 42 40 63-31 23-77-1-83-75Z"/>
    </g>
    <g fill="url(#petalLight)" stroke="#ffc0ae" strokeOpacity=".4" strokeWidth="1">
     <path d="M302 219c-38-27-39-63-13-77 24-13 48 5 48 37 23-30 55-22 57 5 3 30-34 47-92 35Z"/>
     <path d="M302 219c-44 9-70-16-55-40 13-21 40-17 56 7-5-39 21-55 41-35 22 21 8 53-42 68Z"/>
     <path d="M302 220c6 45-20 69-43 52-20-15-13-42 11-55-39 1-51-28-32-44 22-18 52 2 64 47Z"/>
     <path d="M303 219c36 23 39 58 13 70-23 11-44-8-43-40-20 32-52 26-56 0-5-28 29-49 86-30Z"/>
     <path d="M303 219c40-23 72-8 65 20-7 25-34 29-57 9 16 36-5 59-29 48-27-13-25-50 21-77Z"/>
    </g>
    <g fill="url(#petalInner)" stroke="#ffd0b6" strokeOpacity=".45">
     <path d="M303 218c-29-18-23-44-4-48 15-3 24 10 20 27 16-25 40-17 37 1-2 20-25 31-53 20Z"/>
     <path d="M302 218c-28 1-37-20-21-31 11-8 24-1 24 14 4-27 29-30 34-13 6 18-10 32-37 30Z"/>
     <path d="M303 218c-20 17-41 6-37-12 3-13 18-17 28-5-14-24 3-41 18-30 15 12 12 33-9 47Z"/>
     <path d="M303 218c-9 24-32 25-39 8-5-13 5-24 19-21-26-10-24-35-6-37 18-2 31 19 26 50Z"/>
     <path d="M303 218c14 19 3 40-15 36-14-3-17-17-5-27-25 13-41-5-29-20 12-15 34-10 49 11Z"/>
    </g>
    <path d="M301 216q8-14 15-4t-10 18q-13 7-17-4" fill="none" stroke="#ffd0a0" strokeWidth="3" strokeLinecap="round" opacity=".7"/>
   </g>
   <g className="pollen" fill="#ffe3aa"><circle cx="302" cy="220" r="2.6"/><circle cx="313" cy="216" r="1.8"/><circle cx="297" cy="228" r="1.6"/><circle cx="310" cy="230" r="1.4"/></g>
   <g className="gift-rose"><g><path d="M0 0q-4 26 7 48" stroke="#6b935c" strokeWidth="3" fill="none"/><path d="M2 31q-20-18-23-3 9 13 23 3m4 10q16-17 21-3-7 14-21 3" fill="#36764a"/><g transform="translate(0 -5)"><path d="M0 0c-16-9-13-23-3-22 7 1 8 8 5 12 13-15 25-6 19 3-5 9-13 10-21 7Z" fill="#d92549"/><path d="M1 0c-8 4-16-4-10-10 4-4 10-1 10 4 2-12 13-12 14-4 1 7-5 12-14 10Z" fill="#fa6980"/><circle cx="1" cy="-2" r="3" fill="#ffd0a7"/></g></g></g>
  </svg>
  <div className="flower-words" aria-live="polite"><span>{words}</span><i>✧</i></div>
 </div>
}
