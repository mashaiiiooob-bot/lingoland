// LingoLand OS v7 · llV7Ecosystem · speaking practice + dialogs
/* ---------- Speaking ---------- */
let speakIdx=0;
function renderSpeak(){const p=SPEAK[speakIdx];
$("speakArea").innerHTML=`<div class="panel"><span class="tag">جمله ${speakIdx+1} از ${SPEAK.length}</span>
<div class="en" dir="ltr" style="font-size:24px;font-weight:800;margin:8px 0;text-align:left">${p[0]}</div>
<p class="mut">${p[1]}</p>
<div class="row"><button class="btn" onclick="speak(SPEAK[${speakIdx}][0])">گوش کن</button>
<button class="btn ghost" onclick="speak(SPEAK[${speakIdx}][0],0.62)">آهسته</button>
<button class="btn ghost" onclick="recognize()">با میکروفون بگو</button></div>
<div class="feedback" id="speakFb"></div>
<div class="row"><span class="mut">میکروفون نداری؟ خودت ارزیابی کن:</span>
<button class="iconbtn" onclick="speakDone(true)">خوب گفتم</button>
<button class="iconbtn" onclick="speakDone(false)">باید بیشتر تمرین کنم</button></div>
<div class="row"><button class="btn small ghost" onclick="speakIdx=(speakIdx-1+SPEAK.length)%SPEAK.length;renderSpeak()">قبلی</button>
<button class="btn small" onclick="speakIdx=(speakIdx+1)%SPEAK.length;renderSpeak()">بعدی</button></div></div>`}
function speakDone(good){if(good){$("speakFb").textContent="آفرین! +۱۰ امتیاز";$("speakFb").className="feedback ok";
if(!S.speakDone.includes(speakIdx)){S.speakDone.push(speakIdx);addPoints(10);save();
if(S.speakDone.length>=5)completeMission("speak5")}}
else{$("speakFb").textContent="اشکالی ندارد؛ اول آهسته گوش کن، بعد بلند تکرار کن.";$("speakFb").className="feedback no"}}
function recognize(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SR){$("speakFb").textContent="مرورگر تو تشخیص صدا ندارد؛ از خودارزیابی استفاده کن.";$("speakFb").className="feedback no";return}
const r=new SR();r.lang="en-US";r.interimResults=false;
$("speakFb").textContent="در حال گوش‌دادن... جمله را بگو.";$("speakFb").className="feedback";
r.onresult=e=>{const said=e.results[0][0].transcript.toLowerCase().replace(/[^a-z ]/g,"").trim();
const target=SPEAK[speakIdx][0].toLowerCase().replace(/[^a-z ]/g,"").trim();
const tw=target.split(" "),sw=new Set(said.split(" "));
const hit=tw.filter(w=>sw.has(w)).length,pct=Math.round(hit/tw.length*100);
$("speakFb").innerHTML=`شنیدم: <span class="en">“${esc(said)}”</span> — تطابق گفتار با متن: ${pct}٪ (نمره تشخیص گفتار مرورگر، نه ارزیابی دقیق تلفظ)`;
$("speakFb").className="feedback "+(pct>=70?"ok":"no");recordEvidence("مکالمه",pct>=70);if(pct>=70)speakDone(true)};
r.onerror=()=>{$("speakFb").textContent="صدا دریافت نشد؛ اجازه میکروفون را بررسی کن یا خودارزیابی کن.";$("speakFb").className="feedback no"};
try{r.start()}catch(e){$("speakFb").textContent="میکروفون شروع نشد؛ اجازه میکروفون را بررسی کن یا خودارزیابی کن.";$("speakFb").className="feedback no"}}
$("dialogGrid").innerHTML=DIALOGS.map((d,i)=>`<div class="card"><h3>${d.title}</h3>
${d.lines.map(l=>`<p class="en" dir="ltr" style="text-align:left"><b style="color:var(--teal)">${l[0]}:</b> ${l[1]}</p>`).join("")}
<div class="row"><button class="iconbtn" onclick="playDialog(${i})">پخش مکالمه</button></div></div>`).join("");
function playDialog(i){const lines=DIALOGS[i].lines;let k=0;
function next(){if(k>=lines.length)return;const u=new SpeechSynthesisUtterance(lines[k][1]);
u.lang="en-US";u.rate=0.92;u.pitch=lines[k][0]==="A"?1.05:0.9;u.onend=u.onerror=()=>{k++;setTimeout(next,250)};
speechSynthesis.speak(u)}speechSynthesis.cancel();next()}
