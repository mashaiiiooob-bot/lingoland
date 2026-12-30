// LingoLand OS v7 · llV7Ecosystem · interactive story: Lost Signal
/* ---------- Story ---------- */
let storyName="",storyNode="start",storyScore=0;
function renderStoryStart(){$("storyArea").innerHTML=`<h3 style="margin-bottom:10px">شروع ماجراجویی</h3>
<p class="mut" style="margin-bottom:14px">اسمت را وارد کن تا شخصیت اصلی داستان شوی. انتخاب‌هایت مسیر داستان را تغییر می‌دهد و در پایان، بر اساس پاسخ‌هایت امتیاز می‌گیری.</p>
<input type="text" id="storyNameInput" placeholder="اسمت را بنویس... مثلاً Kasra" maxlength="30">
<div class="row"><button class="btn" onclick="beginStory()">شروع داستان</button></div>`}
function beginStory(){storyName=($("storyNameInput").value||"").trim()||"قهرمان";
storyNode="start";storyScore=0;renderStoryNode()}
function fillName(t){return t.split("{name}").join(storyName)}
function renderStoryNode(){const n=STORY[storyNode];if(!n){renderStoryStart();return}
let h=`<div class="scene">${esc(fillName(n.fa))}<span class="en">${esc(fillName(n.en))}</span></div>
<div class="row"><button class="iconbtn" onclick="speakStory()">پخش جمله انگلیسی</button>
<span class="mut">امتیاز داستان: ${storyScore}</span></div>`;
if(n.end){h+=`<div class="center" style="margin-top:18px"><div class="scorebig grad">${storyScore}</div>
<p class="mut">امتیاز تو در داستان «سیگنال گمشده»</p>
<div class="row" style="justify-content:center"><button class="btn" onclick="renderStoryStart()">دوباره بازی کن</button>
<button class="btn ghost" onclick="show('games')">رفتن به بازی‌ها</button></div></div>`;
$("storyArea").innerHTML=h;
if(!S.storyDone){S.storyDone=true;addPoints(20+storyScore);save();completeMission("story")}return}
if(n.quiz){h+=`<p style="margin-top:16px;font-weight:800">${esc(n.quiz.q)}</p>
<div class="opts">${n.quiz.o.map((o,j)=>`<button class="opt" onclick="storyQuiz(${j},this)">${esc(o)}</button>`).join("")}</div>
<div class="feedback" id="storyFb"></div>`}
if(n.choices)h+=n.choices.map(c=>`<button class="choice" onclick="storyGo('${c[1]}')">${esc(c[0])}</button>`).join("");
$("storyArea").innerHTML=h}
function speakStory(){speak(fillName(STORY[storyNode].en))}
function storyGo(next){storyNode=next;renderStoryNode()}
function storyQuiz(j,btn){const n=STORY[storyNode];const ok=j===n.quiz.a;recordEvidence("داستان و تمرین",ok);btn.classList.add(ok?"right":"wrong");
if(ok){storyScore+=10;$("storyFb").textContent="درست! +۱۰ امتیاز داستان";$("storyFb").className="feedback ok"}
else{$("storyFb").textContent="نه، پاسخ درست «"+n.quiz.o[n.quiz.a]+"» بود. سؤال به باشگاه اشتباه‌ها رفت.";
$("storyFb").className="feedback no";addMistake({q:n.quiz.q,o:n.quiz.o,a:n.quiz.a,src:"داستان تعاملی"})}
document.querySelectorAll("#storyArea .opt").forEach(b=>b.disabled=true);
setTimeout(()=>storyGo(n.next),1700)}
