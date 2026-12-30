// LingoLand OS v7 · llV7LuxuryDelight
// Delight through precision: tactile feedback, calm celebrations, glass
// highlights, animated HUD/counters, city reactions and accessible states.
// Sound/haptics only run when the user enabled the city sound control.
(function(){
"use strict";
const $=id=>document.getElementById(id);
const fa=n=>String(n).replace(/[0-9]/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
const osReduced=matchMedia("(prefers-reduced-motion: reduce)");
const reduced=()=>osReduced.matches||document.body.classList.contains("rm");
const soundOn=()=>document.querySelector("[data-ll-sound]")?.getAttribute("aria-pressed")==="true";
let audio=null,lastCelebration=0,lastCorrect=0;

function chime(ok){
  if(!soundOn())return;
  try{
    audio ||= new (window.AudioContext||window.webkitAudioContext)();
    const t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();
    o.type="sine";o.frequency.setValueAtTime(ok?740:330,t);
    o.frequency.exponentialRampToValueAtTime(ok?1040:260,t+.16);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.055,t+.025);
    g.gain.exponentialRampToValueAtTime(.0001,t+.22);
    o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.24);
    if(navigator.vibrate)navigator.vibrate(ok?12:[18,35,18]);
  }catch(e){}
}
function centerOf(el){
  const r=el?.getBoundingClientRect?.();
  return r&&r.width?{x:r.left+r.width/2,y:r.top+r.height/2}:{x:innerWidth/2,y:innerHeight/2};
}
function sparkle(el,count=14){
  if(reduced())return;
  const c=centerOf(el),layer=document.createElement("div");
  layer.className="sparkle-layer";layer.setAttribute("aria-hidden","true");
  for(let i=0;i<count;i++){
    const s=document.createElement("i"),a=(Math.PI*2*i)/count+Math.random()*.35,d=42+Math.random()*74;
    s.className="sparkle";s.style.left=c.x+"px";s.style.top=c.y+"px";
    s.style.setProperty("--dx",Math.cos(a)*d+"px");s.style.setProperty("--dy",Math.sin(a)*d-18+"px");
    s.style.animationDelay=(Math.random()*90)+"ms";layer.appendChild(s);
  }
  document.body.appendChild(layer);setTimeout(()=>layer.remove(),1050);
}
function ring(el){
  if(reduced())return;
  const c=centerOf(el),r=document.createElement("div");
  r.className="celebration-ring";r.style.left=c.x+"px";r.style.top=c.y+"px";
  r.setAttribute("aria-hidden","true");document.body.appendChild(r);setTimeout(()=>r.remove(),1050);
}
function cityReact(ok){
  document.querySelectorAll("#llCity,#ll3dCity").forEach(city=>{
    city.classList.remove("city-celebrate");
    if(ok&&!reduced()){void city.offsetWidth;city.classList.add("city-celebrate");
      setTimeout(()=>city.classList.remove("city-celebrate"),1200);}
  });
}

/* Alive-UI layer (ideas, not untrusted packages):
   motion-canvas/two.js/Konva -> capped signal canvas; CreateJS Tween and
   the truncated juliangarnier entry -> local tween utility; ola -> smooth
   interpolation; Remotion/Manim -> frame-timed counters/chart rhythm;
   Lottie -> lightweight vector sparkles; Blender/Lume/recordmee -> the
   existing Three.js city reacts as a living component. */
const tween=(from,to,duration,onUpdate,onDone)=>{
  if(reduced()){onUpdate(to);onDone?.();return;}
  const t0=performance.now();
  const frame=t=>{const k=Math.min(1,(t-t0)/duration),e=1-Math.pow(1-k,3);
    onUpdate(from+(to-from)*e);if(k<1)requestAnimationFrame(frame);else onDone?.();};
  requestAnimationFrame(frame);
};
function signalWave(el){
  if(reduced())return;
  const c=centerOf(el),canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");
  canvas.className="signal-canvas";canvas.width=innerWidth;canvas.height=innerHeight;
  canvas.setAttribute("aria-hidden","true");document.body.appendChild(canvas);
  const t0=performance.now();
  const draw=t=>{
    const k=Math.min(1,(t-t0)/900);ctx.clearRect(0,0,canvas.width,canvas.height);
    for(let i=0;i<3;i++){
      const r=18+k*(120+i*54),a=(1-k)*(.42-i*.1);
      ctx.beginPath();ctx.arc(c.x,c.y,r,0,Math.PI*2);
      ctx.strokeStyle=`rgba(198,161,91,${Math.max(0,a)})`;ctx.lineWidth=1.4;ctx.stroke();
    }
    ctx.beginPath();
    for(let x=c.x-150;x<=c.x+150;x+=8){
      const y=c.y+Math.sin((x-c.x)/24+k*9)*10*(1-k);
      x===c.x-150?ctx.moveTo(x,y):ctx.lineTo(x,y);
    }
    ctx.strokeStyle=`rgba(122,107,214,${.34*(1-k)})`;ctx.lineWidth=1.2;ctx.stroke();
    if(k<1)requestAnimationFrame(draw);else canvas.remove();
  };
  requestAnimationFrame(draw);
}
/* Magnetic primary controls on precise pointers only. */
if(matchMedia("(pointer:fine)").matches){
  document.addEventListener("pointermove",e=>{
    const btn=e.target.closest?.(".btn,#nav button");
    if(!btn||reduced())return;
    const r=btn.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    btn.style.transform=`translate(${x*4}px,${y*3}px)`;
  },{passive:true});
  document.addEventListener("pointerout",e=>{
    const btn=e.target.closest?.(".btn,#nav button");
    if(btn&&!btn.contains(e.relatedTarget))btn.style.removeProperty("transform");
  },{passive:true});
}
/* Scroll reveal, armed only after JS runs so content is never trapped. */
if(!reduced()&&"IntersectionObserver" in window){
  document.body.classList.add("reveal-ready");
  const revealIO=new IntersectionObserver(entries=>{
    entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add("revealed");revealIO.unobserve(en.target);}});
  },{threshold:.08,rootMargin:"0px 0px -6% 0px"});
  const arm=root=>root.querySelectorAll?.(".view.on .panel,.view.on .card").forEach(el=>{
    if(!el.classList.contains("revealed"))revealIO.observe(el);
  });
  arm(document);
  document.addEventListener("ll:view",()=>setTimeout(()=>arm(document),30));
}


function signalKeeper(){
  if(reduced()||document.querySelector(".signal-keeper"))return;
  const el=document.createElement("div");el.className="signal-keeper";el.setAttribute("aria-hidden","true");
  el.innerHTML=`<svg viewBox="0 0 76 96" fill="none" stroke="#241d38" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
   <circle cx="38" cy="18" r="10" fill="#fffaf0"/>
   <path d="M38 28v30M38 58 27 84M38 58l13 26M38 40 24 52"/>
   <g class="keeper-arm"><path d="M38 40l18-12"/></g>
   <g class="keeper-lantern"><circle cx="61" cy="24" r="9" fill="#e8d9b8" stroke="#c6a15b"/><path d="M61 12v-5M50 24h-5M72 24h5" stroke="#c6a15b"/></g>
  </svg>`;
  document.body.appendChild(el);setTimeout(()=>el.remove(),2800);
}

function celebrate(el,kind="correct"){
  const now=Date.now();
  if(kind==="correct"&&now-lastCorrect<420)return;
  if(kind!=="correct"&&now-lastCelebration<900)return;
  if(kind==="correct")lastCorrect=now;else lastCelebration=now;
  sparkle(el,kind==="correct"?12:26);signalWave(el);
  if(kind!=="correct"){ring(el);signalKeeper();}
  cityReact(true);chime(true);
}
function pointsFloat(n){
  if(reduced()||!n)return;
  const hud=$("hudPoints")?.closest(".pill"),c=centerOf(hud),el=document.createElement("div");
  el.className="points-float";el.textContent="+"+fa(n)+" امتیاز";
  el.style.left="50%";el.style.marginLeft="-42px";el.style.bottom="calc(104px + env(safe-area-inset-bottom))";el.setAttribute("aria-hidden","true");
  document.body.appendChild(el);setTimeout(()=>el.remove(),1200);
  if(hud){hud.classList.remove("hud-pop");void hud.offsetWidth;hud.classList.add("hud-pop");}
}

/* Tactile ripple (animate-ui / emil micro-interactions), pointer-safe. */
document.addEventListener("pointerdown",e=>{
  const btn=e.target.closest?.("button,.chip,.opt,.choice,.tile,.mcard,.plan-chip");
  if(!btn||btn.disabled||reduced())return;
  const r=btn.getBoundingClientRect(),s=document.createElement("span"),size=Math.max(r.width,r.height)*1.45;
  s.className="ripple";s.style.width=s.style.height=size+"px";
  s.style.left=(e.clientX-r.left)+"px";s.style.top=(e.clientY-r.top)+"px";
  btn.appendChild(s);setTimeout(()=>s.remove(),680);
},{passive:true});

/* Restrained glass highlight + 3deg tilt; touch gets highlight without tilt. */
let tiltFrame=0,tiltCard=null,tiltEvent=null;
document.addEventListener("pointermove",e=>{
  const card=e.target.closest?.(".card");
  if(!card||reduced())return;
  tiltCard=card;tiltEvent=e;
  if(tiltFrame)return;
  tiltFrame=requestAnimationFrame(()=>{
    tiltFrame=0;if(!tiltCard||!tiltEvent)return;
    const r=tiltCard.getBoundingClientRect(),x=(tiltEvent.clientX-r.left)/r.width,y=(tiltEvent.clientY-r.top)/r.height;
    tiltCard.style.setProperty("--mx",(x*100)+"%");tiltCard.style.setProperty("--my",(y*100)+"%");
    if(matchMedia("(pointer:fine)").matches){
      tiltCard.style.setProperty("--ry",((x-.5)*5).toFixed(2)+"deg");
      tiltCard.style.setProperty("--rx",((.5-y)*5).toFixed(2)+"deg");
    }
  });
},{passive:true});
document.addEventListener("pointerout",e=>{
  const card=e.target.closest?.(".card");
  if(card&&!card.contains(e.relatedTarget)){card.style.removeProperty("--rx");card.style.removeProperty("--ry");}
},{passive:true});

/* Feedback, toast and achievement observer: covers vocab, grammar,
   listening, speaking, story, games, mistakes, tests and judge demo. */
function classifyToast(text){
  const t=$("toast");if(!t)return;
  const kind=/مأموریت کامل|بردی|نشان|سطح جدید/.test(text)?"toast-celebrate":
    /اشکالی ندارد|قفل|پشتیبانی نمی|انجام نشد|بررسی کن/.test(text)?"toast-warn":
    /درست|آفرین|عالی|خوب بود|ذخیره شد|روشن شدند/.test(text)?"toast-ok":"";
  if(kind&&t.classList.contains(kind))return;
  t.classList.remove("toast-ok","toast-warn","toast-celebrate");
  if(kind)t.classList.add(kind);
}
const seenFeedback=new WeakMap();
function enhanceFeedback(el){
  if(!el||!el.textContent.trim())return;
  const sig=(el.classList.contains("ok")?"ok":el.classList.contains("no")?"no":"")+"|"+el.textContent;
  if(seenFeedback.get(el)===sig)return;seenFeedback.set(el,sig);
  el.classList.remove("feedback-pop");void el.offsetWidth;el.classList.add("feedback-pop");
  if(el.classList.contains("ok"))celebrate(el,"correct");
  else if(el.classList.contains("no"))chime(false);
}
function enhanceEmpty(root=document){
  root.querySelectorAll?.(".panel.center,.panel").forEach(p=>{
    if(/اشتباه فعالی ثبت نشده|هنوز لغتی در صف مرور نیست|هنوز داده نشده/.test(p.textContent))p.classList.add("empty-state");
  });
}
const observer=new MutationObserver(mutations=>{
  for(const m of mutations){
    if(m.type==="attributes"&&m.target.classList){
      const el=m.target;
      if(el.classList.contains("feedback"))enhanceFeedback(el);
      if(el.id==="toast"&&el.classList.contains("show"))classifyToast(el.textContent);
      if((el.classList.contains("right")||el.classList.contains("matched"))&&!el.dataset.delightSeen){
        el.dataset.delightSeen="1";celebrate(el,"correct");
      }
      if(el.classList.contains("wrong")&&!el.dataset.delightWrong){
        el.dataset.delightWrong="1";chime(false);
        setTimeout(()=>delete el.dataset.delightWrong,900);
      }
    }
    if(m.type==="childList"){
      m.addedNodes.forEach(node=>{
        if(node.nodeType!==1)return;
        if(node.classList?.contains("feedback"))enhanceFeedback(node);
        node.querySelectorAll?.(".feedback").forEach(enhanceFeedback);
        enhanceEmpty(node.parentElement||document);
        const score=node.classList?.contains("scorebig")?node:node.querySelector?.(".scorebig");
        if(score)celebrate(score,"milestone");
      });
      if(m.target.id==="toast"&&m.target.classList.contains("show"))classifyToast(m.target.textContent);
      if(m.target.classList?.contains("feedback"))enhanceFeedback(m.target);
    }
  }
});
observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["class"]});
enhanceEmpty();

/* Points / mission / level events dispatched by state.js. */
document.addEventListener("ll:points",e=>pointsFloat(e.detail?.points||0));
document.addEventListener("ll:mission",e=>{
  const el=document.querySelector(".mission.done .check")||$("hudBadges")?.closest(".pill");
  celebrate(el,"milestone");
});
document.addEventListener("ll:level",e=>{
  celebrate($("hudLevel")?.closest(".pill"),"milestone");
});

/* HUD number-flow: animate only the points value, preserve Persian digits. */
const hudPoints=$("hudPoints");
if(hudPoints){
  let shown=parseInt(hudPoints.textContent.replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d)),10)||0,frame=0;
  new MutationObserver(()=>{
    const target=parseInt(hudPoints.textContent.replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d)),10);
    if(!Number.isFinite(target)||target===shown||reduced()){shown=target||shown;return;}
    cancelAnimationFrame(frame);const from=shown,t0=performance.now();
    const tick=t=>{const k=Math.min(1,(t-t0)/620),e=1-Math.pow(1-k,3);
      shown=Math.round(from+(target-from)*e);hudPoints.textContent=fa(shown);
      if(k<1)frame=requestAnimationFrame(tick);};
    frame=requestAnimationFrame(tick);
  }).observe(hudPoints,{childList:true,characterData:true,subtree:true});
}

/* Section arrival: calm district reveal + city loading state. */
document.addEventListener("ll:view",e=>{
  document.body.dataset.view=e.detail.view;
  const view=$("view-"+e.detail.view),district=view?.querySelector(".district");
  if(district&&!reduced()&&window.Motion?.animate){
    window.Motion.animate(district,{opacity:[0,1],y:[12,0]},{duration:.48,easing:[.22,1,.36,1]});
  }
  enhanceEmpty(view||document);
});
const city=$("ll3dCity");
if(city){
  city.classList.add("city-loading");city.setAttribute("aria-busy","true");
  const done=()=>{if(city.querySelector("canvas")){city.classList.remove("city-loading");city.removeAttribute("aria-busy");}};
  new MutationObserver(done).observe(city,{childList:true,subtree:true});done();
  setTimeout(()=>{city.classList.remove("city-loading");city.removeAttribute("aria-busy");},9000);
}

/* Chips expose pressed state; progress bars glow only at completion. */
function syncPressed(root=document){
  root.querySelectorAll?.(".chip").forEach(chip=>chip.setAttribute("aria-pressed",chip.classList.contains("on")?"true":"false"));
}
document.addEventListener("click",e=>{if(e.target.closest?.(".chip"))setTimeout(()=>syncPressed(),0);});
syncPressed();

window.LLDelight={celebrate,sparkle,ring,pointsFloat,cityReact,reduced,tween,signalWave,signalKeeper};
})();
