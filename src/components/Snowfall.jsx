import { useEffect, useRef } from 'react';
export default function Snowfall({ count=70, className='' }) {
 const ref=useRef(null);
 useEffect(()=>{const c=ref.current,ctx=c.getContext('2d');let w=0,h=0,raf;const flakes=Array.from({length:count},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2.1+.45,s:Math.random()*.65+.2,a:Math.random()*.55+.15,drift:Math.random()*.4-.2}));
 const resize=()=>{w=c.clientWidth;h=c.clientHeight;const d=Math.min(devicePixelRatio||1,1.5);c.width=w*d;c.height=h*d;ctx.setTransform(d,0,0,d,0,0)};resize();window.addEventListener('resize',resize);
 const draw=()=>{ctx.clearRect(0,0,w,h);for(const f of flakes){f.y+=f.s*.0016;f.x+=f.drift*.00065;if(f.y>1.02){f.y=-.02;f.x=Math.random()}if(f.x>1)f.x=0;if(f.x<0)f.x=1;ctx.beginPath();ctx.arc(f.x*w,f.y*h,f.r,0,Math.PI*2);ctx.fillStyle=`rgba(226,239,255,${f.a})`;ctx.shadowColor='#c5e1ff';ctx.shadowBlur=7;ctx.fill()}raf=requestAnimationFrame(draw)};draw();return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize)}},[count]);
 return <canvas aria-hidden="true" className={`snow-canvas ${className}`} ref={ref}/>;
}
