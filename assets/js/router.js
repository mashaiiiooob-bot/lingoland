// LingoLand OS v7 · llV7Ecosystem · router/navigation, hash routing, home district cards
const NAV_GROUPS=[["",["home","خانه"]],["یادگیری",["vocab","واژگان"],["grammar","گرامر"],["listen","شنیداری"],["speak","مکالمه"]],["تمرین",["story","داستان تعاملی"],["games","تمرین تعاملی"],["mistakes","باشگاه اشتباه‌ها"]],["سنجش",["test","آزمون"],["progress","پیشرفت من"]],["پروژه",["about","درباره پروژه"]]];
function toggleMenu(btn){const h=$("siteHeader");const open=h.classList.toggle("open");btn.setAttribute("aria-expanded",open?"true":"false")}
const VIEWS=["home","vocab","grammar","listen","speak","story","games","mistakes","test","progress","about"];
function toggleMore(force){const sh=$("moreSheet"),b=$("moreBtn");const open=force!==undefined?force:sh.hidden;sh.hidden=!open;b.setAttribute("aria-expanded",open?"true":"false")}
function show(v,fromHash){if(!VIEWS.includes(v))v="home";const h=$("siteHeader");if(h)h.classList.remove("open");const mb=document.querySelector(".menuBtn");if(mb)mb.setAttribute("aria-expanded","false");toggleMore(false);
document.querySelectorAll(".view").forEach(x=>x.classList.remove("on"));$("view-"+v).classList.add("on");
document.querySelectorAll("#nav button,#bottomNav button[data-v]").forEach(b=>b.classList.toggle("on",b.dataset.v===v));
if(!fromHash&&location.hash!=="#"+v)history.pushState(null,"","#"+v);
window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches||document.body.classList.contains("rm")?"auto":"smooth"});
if(v!=="games"&&typeof gameTimer!=="undefined"&&gameTimer){clearInterval(gameTimer);gameTimer=null}
document.dispatchEvent(new CustomEvent("ll:view",{detail:{view:v}}));
if(v==="mistakes")renderMistakes();if(v==="speak")renderCapsule();if(v==="progress"){renderProgress();renderReport();renderCapsule()}if(v==="test")renderTestSummary();if(v==="home")renderDashboard();
if(v==="vocab"&&!flashList.length)startFlash()}
window.addEventListener("hashchange",()=>show(location.hash.replace("#","")||"home",true));
$("nav").innerHTML=NAV_GROUPS.map(g=>`<div class="navgroup">${g[0]?`<span>${g[0]}</span>`:""}${g.slice(1).map(v=>`<button data-v="${v[0]}" onclick="show('${v[0]}')">${v[1]}</button>`).join("")}</div>`).join("");
document.querySelector('#nav button[data-v="home"]').classList.add("on");
$("moreGrid").innerHTML=NAV_GROUPS.flatMap(g=>g.slice(1)).map(v=>`<button type="button" onclick="show('${v[0]}')">${v[1]}</button>`).join("");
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

document.addEventListener("keydown",e=>{if(e.key==="Escape")toggleMore(false)});
document.addEventListener("click",e=>{const sh=$("moreSheet");if(sh&&!sh.hidden&&!e.target.closest("#moreSheet,#moreBtn"))toggleMore(false)});
