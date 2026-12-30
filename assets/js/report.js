// LingoLand OS v7 · llV7Ecosystem · dashboard, spaced repetition, learning report
/* ---------- Dashboard, spaced repetition, report ---------- */
const SRS_DAYS=[1,3,7,14,30];
function scheduleReview(word){const ex=S.review.find(r=>r.word===word);
if(ex){ex.stage=Math.min(SRS_DAYS.length-1,(ex.stage||0)+1);ex.due=Date.now()+SRS_DAYS[ex.stage]*864e5}
else S.review.push({word,stage:0,due:Date.now()+864e5});save()}
function dueReviews(){return S.review.filter(r=>r.due<=Date.now())}
function skillRows(){const comp=[
["واژگان",S.known.length,72,"vocab"],["گرامر",S.grammarDone.length,6,"grammar"],
["شنیداری",S.listenDone.length,12,"listen"],["مکالمه",S.speakDone.length,12,"speak"],
["داستان و تمرین",(S.storyDone?1:0)+Math.min(4,S.gameWins),5,"story"]];
return comp.map(([name,done,total,view])=>{const e=S.evidence[name]||{correct:0,total:0};
const mastery=e.total>=3?Math.round(e.correct/e.total*100):null;
const confidence=e.total<3?"ناکافی":e.total<10?"کم":e.total<20?"متوسط":"زیاد";
return{name,completion:Math.round(done/total*100),done,total,mastery,evidence:e.total,correct:e.correct,confidence,view}})}
function renderDashboard(){const sb=$("skillBars");if(!sb)return;
const skills=skillRows();
sb.innerHTML=skills.map(s=>`<div class="skillrow"><div class="lab"><b>${s.name}</b><span>تکمیل ${faNum(s.completion)}٪ (${faNum(s.done)}/${faNum(s.total)})</span></div>
<div class="bar"><i data-w="${s.completion}" style="width:0"></i></div>
<div class="lab"><span>تسلط</span><span>${s.mastery===null?"داده کافی نیست":faNum(s.mastery)+"٪"} · اطمینان: ${s.confidence} (${faNum(s.evidence)} پاسخ، ${faNum(s.correct)} درست)</span></div>
<div class="bar mastery"><i data-w="${s.mastery||0}" style="width:0"></i></div></div>`).join("");
requestAnimationFrame(()=>requestAnimationFrame(()=>sb.querySelectorAll(".bar i[data-w]").forEach(i=>i.style.width=i.dataset.w+"%")));
const withData=skills.filter(x=>x.mastery!==null);
const weak=withData.length?[...withData].sort((a,b)=>a.mastery-b.mastery)[0]:[...skills].sort((a,b)=>a.completion-b.completion)[0];
const due=dueReviews();let title,desc,view;
if(S.pre===null){title="آزمون ورودی";desc="اول سطح شروع را مشخص کن تا پیشرفتت قابل سنجش شود؛ آزمون پایانی تا آن زمان قفل است.";view="test"}
else if(due.length){title="مرور فاصله‌دار";desc=faNum(due.length)+" لغت سررسید مرور دارد؛ با پاسخ صادقانه (فراموش کردم / با تلاش / آسان بود) زمان مرور بعدی تنظیم می‌شود.";view="home"}
else if(S.mistakes.length>=3){title="باشگاه اشتباه‌ها";desc=faNum(S.mistakes.length)+" سؤال اشتباه منتظر تمرین تطبیقی است.";view="mistakes"}
else{title="تقویت "+weak.name;desc=weak.mastery!==null?"ضعیف‌ترین تسلط فعلی تو "+weak.name+" با "+faNum(weak.mastery)+"٪ است؛ تمرین بعدی از همین بخش باشد.":"برای "+weak.name+" هنوز داده تسلط کافی نیست؛ چند سؤال از این بخش جواب بده تا سطح واقعی‌ات سنجیده شود.";view=weak.view}
$("nextTitle").textContent=title;$("nextDesc").textContent=desc;
$("nextBtn").onclick=()=>{show(view);if(view==="home")setTimeout(()=>$("reviewArea")?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"}),80)};
const ra=$("reviewArea");if(!ra)return;
if(!S.review.length){ra.innerHTML='<p class="meta">هنوز لغتی در صف مرور نیست؛ در بخش واژگان چند لغت را «یاد گرفتم» علامت بزن.</p>';return}
const items=[...S.review].sort((a,b)=>a.due-b.due).slice(0,5);
ra.innerHTML=items.map(r=>{const w=WORDS.find(x=>x[0]===r.word);const isDue=r.due<=Date.now();
return `<div class="reviewitem"><div><b class="en">${esc(r.word)}</b> ${isDue&&w?`<button class="iconbtn" onclick="this.nextElementSibling.style.display='inline';this.style.display='none'">نمایش معنی</button><span class="meta" style="display:none">${esc(w[1])}</span>`:`<span class="meta">${w?esc(w[1]):""}</span>`}
<div class="${isDue?"due":"meta"}">${isDue?"سررسید مرور رسیده":"مرور بعدی: "+new Date(r.due).toLocaleDateString("fa-IR")} · مرحله ${(r.stage||0)+1}</div></div>
${isDue?`<div class="reviewbtns"><button class="iconbtn" onclick="reviewGrade('${esc(r.word)}','forgot',this)">فراموش کردم</button><button class="iconbtn" onclick="reviewGrade('${esc(r.word)}','effort',this)">با تلاش یادم آمد</button><button class="iconbtn" onclick="reviewGrade('${esc(r.word)}','easy',this)">آسان بود</button></div>`:""}</div>`}).join("")}
const reviewLocks=new Set();
function reviewGrade(word,grade,btn){if(reviewLocks.has(word))return;
const r=S.review.find(x=>x.word===word);if(!r||r.due>Date.now())return;
reviewLocks.add(word);setTimeout(()=>reviewLocks.delete(word),1500);
if(btn){const box=btn.closest(".reviewitem");if(box)box.querySelectorAll("button").forEach(b=>b.disabled=true)}
recordEvidence("واژگان",grade!=="forgot");
if(grade==="forgot"){r.stage=0;r.due=Date.now()+864e5;addPoints(1);toast("اشکالی ندارد؛ فردا دوباره مرور می‌شود تا تثبیت شود.")}
else if(grade==="effort"){r.due=Date.now()+SRS_DAYS[Math.min(SRS_DAYS.length-1,r.stage||0)]*864e5;addPoints(3);toast("خوب بود؛ مرور بعدی در همان فاصله تکرار می‌شود. +۳ امتیاز")}
else{r.stage=Math.min(SRS_DAYS.length-1,(r.stage||0)+1);r.due=Date.now()+SRS_DAYS[r.stage]*864e5;addPoints(5);toast("عالی؛ فاصله مرور بیشتر شد. +۵ امتیاز")}
save();renderDashboard()}
function renderReport(){const el=$("learningReport");if(!el)return;
const skills=skillRows();const withData=skills.filter(x=>x.mastery!==null);
const best=withData.length?[...withData].sort((a,b)=>b.mastery-a.mastery)[0]:null;
const weak=withData.length?[...withData].sort((a,b)=>a.mastery-b.mastery)[0]:null;
const pre=S.testResults.pre,post=S.testResults.post;
const change=(pre&&post)?((post.score-pre.score>0?"+":"")+(post.score-pre.score)+" نمره"):"هنوز قابل محاسبه نیست";
el.innerHTML=`<div class="reportgrid">
<div class="stat"><b>${S.points}</b><span>امتیاز کل · سطح ${level()}</span></div>
<div class="stat"><b>${pre?pre.score+"/"+pre.total:"—"}</b><span>آزمون ورودی${pre&&pre.date?" · "+new Date(pre.date).toLocaleDateString("fa-IR"):""}</span></div>
<div class="stat"><b>${post?post.score+"/"+post.total:"—"}</b><span>آزمون پایانی${post&&post.date?" · "+new Date(post.date).toLocaleDateString("fa-IR"):""}</span></div>
<div class="stat"><b>${change}</b><span>تغییر نمره قبل و بعد</span></div>
<div class="stat"><b>${dueReviews().length}</b><span>مرور سررسیدشده</span></div></div>
<p class="mut">${best?"قوی‌ترین تسلط: <b style='color:var(--ink)'>"+best.name+" ("+best.mastery+"٪)</b> · نیازمند تمرین: <b style='color:var(--ink)'>"+weak.name+" ("+weak.mastery+"٪)</b>":"تسلط مهارت‌ها هنوز داده کافی ندارد؛ چند سؤال از هر بخش پاسخ بده."}<br>
${skills.map(x=>x.name+": تکمیل "+x.completion+"٪ · تسلط "+(x.mastery===null?"داده کافی نیست":x.mastery+"٪")+" (اطمینان "+x.confidence+"، n="+x.evidence+")").join(" · ")}<br>
${pre?"ورودی مهارتی:<br>"+fmtSkills(pre.skills):""}${post?"<br>پایانی مهارتی:<br>"+fmtSkills(post.skills):""}<br>
اشتباه اصلاح‌شده: ${S.fixed} · در انتظار بازآزمایی: ${S.correctedMistakes.length} · اشتباه فعال: ${S.mistakes.length} · نشان: ${S.badges.length} از ${BADGES.length}</p>`}

