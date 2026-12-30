// LingoLand OS v7 · llV7Ecosystem · grammar lessons + quizzes
/* ---------- Grammar ---------- */
function renderGrammar(){$("grammarList").innerHTML=GRAMMAR.map((g,gi)=>`<div class="panel" style="margin-bottom:16px">
<span class="tag">درس ${gi+1} از ۶</span><h3 style="font-size:20px">${g.title}</h3>
<p class="mut" style="margin-top:6px">${g.rule}</p>
<table>${g.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table>
${g.ex.map(e=>`<div class="row" style="margin-top:6px"><span class="en" dir="ltr" style="flex:1;text-align:left">${e}</span><button class="iconbtn" onclick="speak('${e.replace(/'/g,"\\'")}')">پخش</button></div>`).join("")}
<div id="gq${gi}"></div>
<div class="row"><button class="btn small" onclick="grammarQuiz(${gi})">تست این درس</button>
<span class="mut">${S.grammarDone.includes(gi)?"این درس کامل شده ✓":""}</span></div></div>`).join("")}
renderGrammar();
function grammarQuiz(gi){const g=GRAMMAR[gi];let idx=0,score=0;
function step(){if(idx>=g.quiz.length){$("gq"+gi).innerHTML=`<div class="feedback ${score===g.quiz.length?"ok":"no"}">نتیجه: ${score} از ${g.quiz.length}${score===g.quiz.length?" — درس کامل شد! +۱۵ امتیاز":" — اشتباه‌ها به باشگاه اشتباه‌ها رفت."}</div>`;
if(score===g.quiz.length&&!S.grammarDone.includes(gi)){S.grammarDone.push(gi);addPoints(15);save();
if(S.grammarDone.length>=3)completeMission("grammar3")}return}
const q=g.quiz[idx];
$("gq"+gi).innerHTML=`<div style="margin-top:14px"><b>سؤال ${idx+1} از ${g.quiz.length}:</b> <span class="en" dir="ltr">${q.q}</span>
<div class="opts">${q.o.map((o,j)=>`<button class="opt en" style="text-align:left" onclick="gAns${gi}(${j},this)">${o}</button>`).join("")}</div>
<div class="feedback" id="gfb${gi}"></div></div>`;
window["gAns"+gi]=(j,btn)=>{if(btn.disabled)return;document.querySelectorAll("#gq"+gi+" .opt").forEach(b=>b.disabled=true);const ok=j===q.a;recordEvidence("گرامر",ok);if(ok)score++;else addMistake({q:q.q,o:q.o,a:q.a,src:"گرامر: "+g.title});
$("gfb"+gi).textContent=(ok?"درست! ":"نه. ")+q.why;$("gfb"+gi).className="feedback "+(ok?"ok":"no");
idx++;setTimeout(step,1600)}}
step()}
