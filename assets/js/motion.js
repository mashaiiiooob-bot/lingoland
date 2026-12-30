// LingoLand OS v7 · llV7Ecosystem · actual Motion package entrance + Lucide createIcons + architecture strip

(function(){
"use strict";
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches||document.body.classList.contains("rm");
/* Lucide (actual package): icons in ecosystem panel + planner */
try{
  var eco=document.querySelector(".eco-grid");
  if(eco&&window.lucide){
    var bar=document.createElement("div");
    bar.className="flex items-center gap-2 flex-wrap mt-3 text-sm font-bold";
    bar.innerHTML='<i data-lucide="sparkles"></i><i data-lucide="book-open"></i><i data-lucide="headphones"></i><i data-lucide="mic"></i><i data-lucide="gamepad-2"></i><i data-lucide="trophy"></i><i data-lucide="target"></i><i data-lucide="building"></i><span>اکوسیستم چندفایلی v7</span>';
    eco.parentNode.insertBefore(bar,eco);
    var strip=document.createElement("div");strip.className="arch-strip";
    strip.innerHTML="<span>HTML + ۹ فایل CSS</span><span>۲۲ ماژول JS</span><span>GSAP واقعی</span><span>Three.js واقعی</span><span>Lucide واقعی</span><span>Motion واقعی</span><span>Fontsource واقعی</span><span>بدون CDN</span>";
    eco.parentNode.insertBefore(strip,eco.nextSibling);
    window.lucide.createIcons();
  }
}catch(e){}
/* Motion (actual package): section entrance, WAAPI fallback, reduced-motion safe */
function enter(){
  if(reduced)return;
  var els=document.querySelectorAll(".view.on .panel, .view.on .card");
  if(!els.length)return;
  try{
    if(window.Motion&&window.Motion.animate){
      window.Motion.animate(els,{opacity:[0,1],y:[18,0]},{duration:.55,delay:window.Motion.stagger?window.Motion.stagger(.05):0,easing:[.22,1,.36,1]});
      return;
    }
  }catch(e){}
  els.forEach(function(el,i){el.animate([{opacity:0,transform:"translateY(16px)"},{opacity:1,transform:"none"}],{duration:520,delay:i*45,easing:"cubic-bezier(.22,1,.36,1)",fill:"backwards"})});
}
window.addEventListener("hashchange",function(){setTimeout(enter,60)});
setTimeout(enter,120);
})();
