// LingoLand OS v7 · llV7Ecosystem · pre/post tests + comparison
/* ---------- Tests ---------- */
let testKind=null,testQs=[],testIdx=0,testScore=0,testSkills={},testLocked=false;
function testSkillOf(q){return q.q.startsWith("معنی")?"واژگان":"گرامر"}
function startTest(kind){
if(kind==="post"&&S.pre===null){toast("آزمون پایانی قفل است؛ اول آزمون ورودی را بده تا پیشرفت قابل سنجش باشد.");renderTestSummary();return}
testKind=kind;testIdx=0;testScore=0;testSkills={};testLocked=false;
testQs=(kind==="pre"?TESTBANK.slice(0,15):TESTBANK.slice(15,30)).map(q=>{
const opts=shuffle(q.o.map((t,i)=>({t,ok:i===q.a})));
return{q:q.q,o:opts.map(x=>x.t),a:opts.findIndex(x=>x.ok),skill:testSkillOf(q)}});
testStep()}
function testStep(){const a=$("testArea");
if(testIdx>=testQs.length){const pct=Math.round(testScore/testQs.length*100);
S[testKind]=testScore;S.testResults[testKind]={score:testScore,total:testQs.length,date:Date.now(),skills:testSkills};save();
a.innerHTML=`<div class="panel center"><h3>${testKind==="pre"?"نتیجه آزمون ورودی":"نتیجه آزمون پایانی"}</h3>
<div class="scorebig grad">${testScore} / ${testQs.length}</div>
<p class="mut">${pct}٪ پاسخ درست${testKind==="pre"?" — حالا در بخش‌های آموزشی تمرین کن و بعد آزمون پایانی را بده.":""}</p>
<p class="mut">${fmtSkills(testSkills)}</p></div>`;announce("نتیجه آزمون: "+testScore+" از "+testQs.length);
completeMission(testKind==="pre"?"pre":"post");renderTestSummary();return}
const q=testQs[testIdx];testLocked=false;
a.innerHTML=`<div class="panel"><span class="tag">${testKind==="pre"?"آزمون ورودی":"آزمون پایانی"} · سؤال ${testIdx+1} از ${testQs.length}</span>
<div class="bar" style="margin-bottom:14px"><i style="width:${testIdx/testQs.length*100}%"></i></div>
<h3>${esc(q.q)}</h3>
<div class="opts">${q.o.map((o,j)=>`<button class="opt" onclick="testAns(${j},this)">${esc(o)}</button>`).join("")}</div>
<div class="feedback" id="testFb"></div></div>`}
function testAns(j,btn){if(testLocked)return;testLocked=true;const q=testQs[testIdx];if(!q)return;const ok=j===q.a;btn.classList.add(ok?"right":"wrong");
document.querySelectorAll("#testArea .opt").forEach(b=>b.disabled=true);
const sk=testSkills[q.skill]=testSkills[q.skill]||{correct:0,total:0};sk.total++;if(ok){testScore++;sk.correct++}recordEvidence(q.skill,ok);
if(!ok)addMistake({q:q.q,o:q.o,a:q.a,src:testKind==="pre"?"آزمون ورودی":"آزمون پایانی"});
$("testFb").textContent=ok?"درست!":"پاسخ درست: "+q.o[q.a];
$("testFb").className="feedback "+(ok?"ok":"no");
testIdx++;setTimeout(testStep,1100)}
function fmtSkills(skills){const e=Object.entries(skills||{});
if(!e.length)return"زیرنمره مهارتی ثبت نشده است.";
return e.map(([k,v])=>{const n=v.total||0;
return esc(k)+": "+v.correct+"/"+n+" (n="+n+")"+(n<8?" <span class='warn'>n کوچک است؛ این زیرنمره برای نتیجه‌گیری قطعی کافی نیست</span>":"")}).join("<br>")}
function fmtTest(r){if(!r)return"هنوز داده نشده";const d=r.date?new Date(r.date).toLocaleDateString("fa-IR"):"تاریخ ثبت نشده";
return r.score+" از "+r.total+" ("+Math.round(r.score/r.total*100)+"٪) · "+d+"<br><span class='meta'>"+fmtSkills(r.skills)+"</span>"}
function renderTestSummary(){const el=$("testSummary");if(!el)return;
const btn=$("postTestBtn");if(btn){btn.disabled=S.pre===null;btn.textContent=S.pre===null?"آزمون پایانی (قفل — اول آزمون ورودی)":"آزمون پایانی (۱۵ سؤال)"}
let h="<h3 style='margin-bottom:10px'>مقایسه قبل و بعد</h3>";
h+=`<p class="mut">آزمون ورودی: <b style="color:var(--text)">${fmtTest(S.testResults.pre)}</b></p>`;
h+=`<p class="mut">آزمون پایانی: <b style="color:var(--text)">${S.pre===null?"قفل است تا آزمون ورودی داده شود":fmtTest(S.testResults.post)}</b></p>`;
const pre=S.testResults.pre,post=S.testResults.post;
if(pre&&post){const d=post.score-pre.score;const pp=Math.round(post.score/post.total*100)-Math.round(pre.score/pre.total*100);
h+=`<div class="bar"><i style="width:${Math.max(0,Math.min(100,post.score/post.total*100))}%"></i></div>
<p class="mut" style="margin-top:10px">تغییر نمره: <b style="color:var(--text)">${d>0?"+":""}${d} نمره (${pp>0?"+":""}${pp} واحد درصد)</b>${d>0?" — پیشرفت نسبت به شروع.":d===0?" — نمره ثابت مانده؛ در باشگاه اشتباه‌ها بیشتر تمرین کن.":" — این بار کمتر شد؛ اشتباه‌ها را تمرین کن و دوباره آزمون بده."}</p>`;
const skills=new Set([...Object.keys(pre.skills||{}),...Object.keys(post.skills||{})]);
if(skills.size)h+=`<p class="mut">تغییر هر مهارت: ${[...skills].map(k=>{const a=(pre.skills||{})[k],b=(post.skills||{})[k];
if(!a||!b)return k+": داده ناقص";const dd=Math.round(b.correct/b.total*100)-Math.round(a.correct/a.total*100);
const warn=(a.total<8||b.total<8)?" <span class='warn'>n کوچک (ورودی n="+a.total+"، پایانی n="+b.total+")؛ تغییر زیرنمره قطعی نیست</span>":" (n="+a.total+"→"+b.total+")";
return k+" "+(dd>0?"+":"")+dd+" واحد درصد"+warn}).join(" · ")}</p>`}
el.innerHTML=h}
