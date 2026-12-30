// LingoLand OS v7 · llV7Ecosystem · judge demo (isolated lingoland-judge-demo-v1) + city init/interval
const JUDGE_QS=[
{skill:"واژگان",q:"معنی «library» چیست؟",o:["کتابخانه","بیمارستان","ایستگاه"],a:0,why:"library یعنی کتابخانه؛ همان ساختمانی که در شهر روشن می‌شود."},
{skill:"گرامر",q:"کدام جمله درست است؟",o:["She go to school every day.","She goes to school every day.","She going to school every day."],a:1,why:"برای سوم‌شخص مفرد در حال ساده، فعل s می‌گیرد: goes.",ltr:true},
{skill:"شنیداری و درک مطلب",q:"به جمله گوش کن؛ برج کجاست؟",audio:"The tower is next to the library.",o:["دور از کتابخانه","کنار کتابخانه","داخل کتابخانه"],a:1,why:"next to یعنی کنارِ؛ برج کنار کتابخانه است."}];
let judgeIdx=0,judgeScore=0,judgeAnswers=[],judgeRun=[],judgePlayed=false;
function startJudge(){judgeIdx=0;judgeScore=0;judgeAnswers=[];judgeLit=0;
judgeRun=JUDGE_QS.map(x=>{const opts=shuffle(x.o.map((t,i)=>({t,ok:i===x.a})));return{...x,o:opts.map(o=>o.t),a:opts.findIndex(o=>o.ok)}});
renderJudge()}
function renderJudge(){const el=box.querySelector("#llJudge");if(!el)return;el.hidden=false;
if(judgeIdx>=JUDGE_QS.length){judgeLit=Math.max(.35,judgeScore/JUDGE_QS.length);try{localStorage.setItem("lingoland-judge-demo-v1",JSON.stringify({score:judgeScore,total:JUDGE_QS.length,answers:judgeAnswers,date:Date.now()}))}catch(e){}
el.innerHTML=`<h3>کارنامه لحظه داور</h3><p>برج با پاسخ‌های تو روشن شد؛ امتیاز دمو: <b>${faNum(judgeScore)} از ${faNum(JUDGE_QS.length)}</b>. این همان چرخه پروژه است: پاسخ، بازخورد، ثبت اشتباه، مرور و گزارش.</p><div class="judgegrid">${JUDGE_QS.map((x,i)=>`<div class="judgestat"><b>${x.skill}</b><br>${judgeAnswers[i]?"پاسخ درست":"نیازمند مرور"}<br><span>نتیجه دمو: ${judgeAnswers[i]?"۱۰۰٪":"۰٪"}</span></div>`).join("")}</div><p style="margin-top:12px">این دمو کاملاً جداست: پاسخ‌هایش وارد کارنامه، تسلط مهارت‌ها یا باشگاه اشتباه‌های دانش‌آموز نمی‌شود و فقط در حافظه جدا‌ی «دموی داور» ذخیره می‌شود.</p><div class="cityactions"><button class="btn" type="button" onclick="show('progress')">دیدن کارنامه کامل</button><button class="btn ghost" type="button" id="llJudgeAgain">اجرای دوباره دمو</button></div>`;
const again=el.querySelector("#llJudgeAgain");if(again)again.onclick=startJudge;draw();const el2=box.querySelector("#llJudge");if(el2){el2.hidden=false;el2.innerHTML=el.innerHTML;const a2=el2.querySelector("#llJudgeAgain");if(a2)a2.onclick=startJudge}return}
const x=judgeRun[judgeIdx];judgePlayed=!x.audio;
el.innerHTML=`<h3>لحظه داور · سؤال ${faNum(judgeIdx+1)} از ${faNum(JUDGE_QS.length)} · ${x.skill}</h3><p class="meta">دموی جداگانه است و روی کارنامه واقعی اثر ندارد. ترتیب گزینه‌ها هر بار تصادفی است.</p><p>${x.q}</p>${x.audio?`<div class="row"><button class="btn small" type="button" id="llJudgePlay">▶ پخش جمله شنیداری</button><button class="btn small ghost" type="button" id="llJudgePlaySlow">پخش آهسته</button></div><p class="meta" id="llJudgeAudioNote">اول جمله را گوش کن؛ گزینه‌ها بعد از پخش فعال می‌شوند.</p>`:""}<div class="opts">${x.o.map((o,i)=>`<button class="opt" type="button" data-j="${i}" ${x.audio?"disabled":""} ${x.ltr?'dir="ltr" style="text-align:left"':""}>${o}</button>`).join("")}</div><div class="feedback" aria-live="polite"></div>`;
if(x.audio){const enable=()=>{judgePlayed=true;el.querySelectorAll("[data-j]").forEach(z=>z.disabled=false);const n=el.querySelector("#llJudgeAudioNote");if(n)n.textContent="حالا پاسخ بده؛ می‌توانی دوباره هم گوش کنی."};
el.querySelector("#llJudgePlay").onclick=()=>{speak(x.audio);enable()};
el.querySelector("#llJudgePlaySlow").onclick=()=>{speak(x.audio,.62);enable()}}
el.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{if(!judgePlayed)return;const ok=+b.dataset.j===x.a;judgeAnswers[judgeIdx]=ok;if(ok)judgeScore++;el.querySelectorAll("[data-j]").forEach((z,i)=>{z.disabled=true;z.classList.add(i===x.a?"right":z===b?"wrong":"")});const f=el.querySelector(".feedback");f.className="feedback "+(ok?"ok":"no");f.textContent=(ok?"درست بود. ":"پاسخ درست مشخص شد. ")+x.why;judgeIdx++;setTimeout(renderJudge,1400)})}
const go=e=>{const g=e.target.closest("[data-v]");if(g)show(g.dataset.v)};
box.addEventListener("click",go);
box.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go(e)}});
const oldShow=show;show=v=>{oldShow(v);if(v==="home")draw()};
draw();lastMistakes=S.mistakes.length;let lastStory=S.storyDone;lastKnownSig=(S.known||[]).join(",");setInterval(()=>{const ks=(S.known||[]).join(",");if(S.mistakes.length!==lastMistakes||ks!==lastKnownSig||S.storyDone!==lastStory){lastMistakes=S.mistakes.length;lastKnownSig=ks;lastStory=S.storyDone;if(document.querySelector("#view-home").classList.contains("on")&&!box.querySelector("#llJudge:not([hidden])")&&document.activeElement!==box.querySelector("#llWorldInput"))draw()}},1000);
