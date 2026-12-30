// LingoLand OS v7 · llV7Ecosystem · llV7TopNav · router/navigation, hash routing, home district cards
const NAV_GROUPS=[["",["home","خانه"]],["یادگیری",["vocab","واژگان"],["grammar","گرامر"],["listen","شنیداری"],["speak","مکالمه"]],["تمرین",["story","داستان تعاملی"],["games","تمرین تعاملی"],["mistakes","باشگاه اشتباه‌ها"]],["سنجش",["test","آزمون"],["progress","پیشرفت من"]],["پروژه",["about","درباره پروژه"]]];
const VIEWS=["home","vocab","grammar","listen","speak","story","games","mistakes","test","progress","about"];
const NAV_META={
 home:["خانه","شهر سیگنال و داشبورد","M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6"],
 vocab:["واژگان","۷۲ لغت و فلش‌کارت","M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h13"],
 grammar:["گرامر","۶ درس و تست فوری","M9 3h6M10 3v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3"],
 listen:["شنیداری","گوش کن و پاسخ بده","M4 10v4h4l5 5V5l-5 5H4Zm13.5 2a4.5 4.5 0 0 0-2.5-4M18 5a9 9 0 0 1 0 14"],
 speak:["مکالمه","تلفظ و گفت‌وگو","M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Zm7 8a7 7 0 0 1-14 0M12 18v3"],
 story:["داستان","سیگنال گمشده","M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6"],
 games:["تمرین","پنج بازی تعاملی","M6 12h4M8 10v4M15 13h.01M18 10h.01M7 5h10a5 5 0 0 1 5 5v3a4 4 0 0 1-7 2.6L13.6 14H10.4L9 15.6A4 4 0 0 1 2 13v-3a5 5 0 0 1 5-5Z"],
 mistakes:["اشتباه‌ها","باشگاه و بازآزمایی","M12 9v4m0 4h.01M10.3 3.9 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"],
 test:["آزمون","قبل و بعد","M9 12l2 2 4-5M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3Z"],
 progress:["پیشرفت","مأموریت، نشان و کارنامه","M4 20V10M10 20V4M16 20v-8M22 20H2"],
 about:["درباره پروژه","معرفی و مبنای علمی","M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1M7.7 16.3l-2.1 2.1"]};
const MAIN_NAV=["home","vocab","grammar","listen","speak","games","test","progress"];
const SECONDARY_NAV=["story","mistakes","about"];
const MOBILE_MORE_NAV=["grammar","listen","speak","story","mistakes","progress","about"];
let moreMode="desktop",lastMoreTrigger=null,currentView="home";
const navIcon=v=>`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${NAV_META[v][2]}"/></svg>`;
function renderNav(){
 $("nav").innerHTML=MAIN_NAV.map(v=>`<button type="button" data-v="${v}" onclick="show('${v}')">${navIcon(v)}<span>${NAV_META[v][0]}</span></button>`).join("")+
 `<button type="button" class="nav-more" data-more-trigger="desktop" aria-haspopup="dialog" aria-controls="moreSheet" aria-expanded="false" onclick="toggleMore(undefined,'desktop',this)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10"/></svg><span>بیشتر</span><span class="chev" aria-hidden="true">⌄</span></button>`;
}
function renderMore(mode){
 const items=mode==="mobile"?MOBILE_MORE_NAV:SECONDARY_NAV;
 $("moreTitle").textContent=mode==="mobile"?"بخش‌های دیگر":"بخش‌های بیشتر";
 $("moreSub").textContent=mode==="mobile"?"گرامر، شنیداری، مکالمه و بقیه محله‌ها":"داستان، اشتباه‌ها و معرفی پروژه";
 $("moreGrid").innerHTML=items.map(v=>`<button type="button" data-v="${v}" onclick="show('${v}')"><span class="sheet-icon">${navIcon(v)}</span><span>${NAV_META[v][0]}</span><small>${NAV_META[v][1]}</small></button>`).join("");
 syncNav(currentView);
}
function syncNav(v){
 currentView=v;
 document.querySelectorAll("#nav button[data-v],#bottomNav button[data-v],#moreGrid button[data-v]").forEach(b=>{
  b.classList.toggle("on",b.dataset.v===v);
  b.removeAttribute("aria-current");
 });
 const primary=innerWidth<=900?`#bottomNav button[data-v="${v}"]`:`#nav button[data-v="${v}"]`;
 const primaryBtn=document.querySelector(primary);
 if(primaryBtn)primaryBtn.setAttribute("aria-current","page");
 const sh=$("moreSheet");
 if(sh&&!sh.hidden){
  const sheetBtn=sh.querySelector(`#moreGrid button[data-v="${v}"]`);
  if(sheetBtn)sheetBtn.setAttribute("aria-current","page");
 }
 const desktopMore=document.querySelector('[data-more-trigger="desktop"]');
 const mobileMore=document.querySelector('[data-more-trigger="mobile"]');
 if(desktopMore)desktopMore.classList.toggle("on",SECONDARY_NAV.includes(v));
 if(mobileMore)mobileMore.classList.toggle("on",MOBILE_MORE_NAV.includes(v));
}
function setMoreExpanded(open){
 document.querySelectorAll("[data-more-trigger]").forEach(b=>{
  b.setAttribute("aria-expanded",open&&b===lastMoreTrigger?"true":"false");
 });
}
function closeMore(returnFocus){
 const sh=$("moreSheet");
 if(!sh||sh.hidden)return;
 sh.hidden=true;setMoreExpanded(false);syncNav(currentView);
 if(returnFocus&&lastMoreTrigger)lastMoreTrigger.focus();
}
function toggleMore(force,mode,trigger){
 const sh=$("moreSheet");if(!sh)return;
 const open=force!==undefined?force:sh.hidden;
 if(!open){closeMore(false);return}
 moreMode=mode||(innerWidth<=900?"mobile":"desktop");
 lastMoreTrigger=trigger||document.querySelector(`[data-more-trigger="${moreMode}"]`);
 sh.dataset.mode=moreMode;
 sh.hidden=false;
 renderMore(moreMode);
 setMoreExpanded(true);
 const first=sh.querySelector("#moreGrid button");
 if(first)first.focus({preventScroll:true});
}
function show(v,fromHash){
 if(!VIEWS.includes(v))v="home";
 closeMore(false);
 document.querySelectorAll(".view").forEach(x=>x.classList.remove("on"));
 $("view-"+v).classList.add("on");
 syncNav(v);
 if(!fromHash&&location.hash!=="#"+v)history.pushState(null,"","#"+v);
 window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches||document.body.classList.contains("rm")?"auto":"smooth"});
 if(v!=="games"&&typeof gameTimer!=="undefined"&&gameTimer){clearInterval(gameTimer);gameTimer=null}
 document.dispatchEvent(new CustomEvent("ll:view",{detail:{view:v}}));
 if(v==="mistakes")renderMistakes();
 if(v==="speak")renderCapsule();
 if(v==="progress"){renderProgress();renderReport();renderCapsule()}
 if(v==="test")renderTestSummary();
 if(v==="home")renderDashboard();
 if(v==="vocab"&&!flashList.length)startFlash();
}
window.addEventListener("hashchange",()=>show(location.hash.replace("#","")||"home",true));
renderNav();
renderMore("desktop");
syncNav(VIEWS.includes(location.hash.replace("#",""))?location.hash.replace("#",""):"home");
const CARDS=[["vocab","واژگان","۷۲ لغت در ۶ موضوع با معنی، فونتیک، جمله مثال و تلفظ صوتی + فلش‌کارت و تست."],
["grammar","گرامر","۶ درس کلیدی پایه هشتم با قاعده، جدول، مثال صوتی و تست با توضیح."],
["listen","شنیداری","۱۲ تمرین شنیداری با پخش عادی و آهسته و سؤال درک مطلب."],
["speak","مکالمه و تلفظ","تمرین مکالمه با میکروفون و سنجش تطابق گفتار با متن + مکالمه‌های روزمره."],
["story","داستان تعاملی","تو شخصیت اصلی هستی؛ انتخاب‌هایت مسیر و پایان داستان را می‌سازد."],
["games","تمرین‌های تعاملی","تطبیق، حافظه، حدس لغت، جمله‌سازی و چالش زمان‌دار."],
["mistakes","باشگاه اشتباه‌ها","تمرین تطبیقی بر اساس مهارت، سختی و تعداد تلاش‌های خودت."],
["test","آزمون قبل و بعد","سنجش سطح شروع و نمایش پیشرفت واقعی تو."],
["progress","پیشرفت من","امتیاز، سطح، مأموریت‌ها و نشان‌ها."]];
const SEC_COLORS={vocab:"#14B8A6",grammar:"#F59E0B",listen:"#3B82F6",speak:"#EC4899",story:"#F97316",games:"#8B5CF6",mistakes:"#EF4444",test:"#22C55E",progress:"#6D28D9",about:"#6D28D9"};
$("homeCards").innerHTML=CARDS.map(c=>`<div class="card" style="border-top:6px solid ${SEC_COLORS[c[0]]}"><span class="tag" style="color:${SEC_COLORS[c[0]]};border-color:${SEC_COLORS[c[0]]}">بخش آموزشی</span><h3>${c[1]}</h3><p>${c[2]}</p><div class="row"><button class="btn small" onclick="show('${c[0]}')">ورود به بخش</button></div></div>`).join("");

document.addEventListener("keydown",e=>{
 if(e.key==="Escape"){closeMore(true);return}
 const group=e.target.closest?.("#nav,#bottomNav,#moreGrid");
 if(!group||!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;
 const buttons=[...group.querySelectorAll("button")].filter(b=>b.offsetParent!==null);
 const i=buttons.indexOf(e.target);if(i<0)return;
 e.preventDefault();
 const next=e.key==="Home"?0:e.key==="End"?buttons.length-1:
  e.key==="ArrowLeft"?(i+1)%buttons.length:(i-1+buttons.length)%buttons.length;
 buttons[next].focus();
});
document.addEventListener("click",e=>{
 const sh=$("moreSheet");
 if(sh&&!sh.hidden&&!e.target.closest("#moreSheet,[data-more-trigger]"))closeMore(false);
});
let navBreakpoint=innerWidth<=900;
addEventListener("resize",()=>{
 const mobile=innerWidth<=900;
 if(mobile!==navBreakpoint){navBreakpoint=mobile;closeMore(false);syncNav(currentView)}
});
