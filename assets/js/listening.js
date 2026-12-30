// LingoLand OS v7 · llV7Ecosystem · listening exercises
/* ---------- Listening ---------- */
let listenIdx=0;
function renderListen(){const it=LISTEN[listenIdx];
$("listenArea").innerHTML=`<div class="panel"><span class="tag">تمرین ${listenIdx+1} از ${LISTEN.length}</span>
<h3>به جمله گوش کن و پاسخ بده</h3>
<div class="row"><button class="btn" onclick="speak(LISTEN[${listenIdx}].t)">پخش جمله</button>
<button class="btn ghost" onclick="speak(LISTEN[${listenIdx}].t,0.62)">پخش آهسته</button></div>
<p style="margin-top:16px;font-weight:700">${it.q}</p>
<div class="opts">${it.o.map((o,j)=>`<button class="opt" onclick="answerListen(${j},this)">${o}</button>`).join("")}</div>
<div class="feedback" id="listenFb"></div>
<div class="row"><button class="btn small ghost" onclick="listenIdx=(listenIdx-1+LISTEN.length)%LISTEN.length;renderListen()">قبلی</button>
<button class="btn small" onclick="listenIdx=(listenIdx+1)%LISTEN.length;renderListen()">بعدی</button></div></div>`}
function answerListen(j,btn){const it=LISTEN[listenIdx];const ok=j===it.a;recordEvidence("شنیداری",ok);btn.classList.add(ok?"right":"wrong");
$("listenFb").innerHTML=(ok?"آفرین! درست شنیدی. +۱۰ امتیاز":"نه، پاسخ درست «"+it.o[it.a]+"» بود.")+`<br><span class="meta">متن شنیداری (Transcript):</span> <span class="en" style="color:var(--muted)">${it.t}</span>`;
$("listenFb").className="feedback "+(ok?"ok":"no");
if(ok&&!S.listenDone.includes(listenIdx)){S.listenDone.push(listenIdx);addPoints(10);save();
if(S.listenDone.length>=5)completeMission("listen5")}
if(!ok)addMistake({q:it.q+" ("+it.t+")",o:it.o,a:it.a,src:"شنیداری"})}
