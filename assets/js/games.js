// LingoLand OS v7 · llV7Ecosystem · games: match, memory, scramble, sentence order, timed challenge
/* ---------- Games ---------- */
const GAMES=[["match","تطبیق لغت و معنی"],["memory","حافظه"],["scramble","حدس لغت"],["order","جمله‌سازی"],["timed","چالش زمان‌دار"]];
let curGame="match",gameTimer=null;
$("gameChips").innerHTML=GAMES.map(g=>`<button class="chip${g[0]==="match"?" on":""}" onclick="setGame('${g[0]}',this)">${g[1]}</button>`).join("");
function setGame(g,el){curGame=g;document.querySelectorAll("#gameChips .chip").forEach(x=>x.classList.remove("on"));el.classList.add("on");
clearInterval(gameTimer);({match:gameMatch,memory:gameMemory,scramble:gameScramble,order:gameOrder,timed:gameTimed})[g]()}
function gameWin(pts){S.gameWins++;addPoints(pts);save();toast("بردی! +"+pts+" امتیاز");
if(S.gameWins>=3)completeMission("game3")}
let matchSel=null,matchLeft=0;
function gameMatch(){const words=pick(WORDS,6);matchSel=null;matchLeft=6;
const left=shuffle(words),right=shuffle(words);
$("gameArea").innerHTML=`<div class="panel"><h3>هر لغت را به معنی‌اش وصل کن</h3>
<p class="mut">اول لغت انگلیسی، بعد معنی فارسی را انتخاب کن. باقی‌مانده: <b id="matchLeft">6</b></p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:14px">
<div class="opts" style="margin:0">${left.map(w=>`<button class="opt en" style="text-align:left" data-w="${w[0]}" onclick="matchPick(this,'${w[0]}','en')">${w[0]}</button>`).join("")}</div>
<div class="opts" style="margin:0">${right.map(w=>`<button class="opt" data-w="${w[0]}" onclick="matchPick(this,'${w[0]}','fa')">${w[1]}</button>`).join("")}</div>
</div><div class="feedback" id="matchFb"></div>
<div class="row"><button class="btn small ghost" onclick="gameMatch()">بازی جدید</button></div></div>`}
function matchPick(btn,w,side){if(btn.disabled)return;
if(!matchSel){matchSel={btn,w,side};btn.style.borderColor="var(--amber)";if(side==="en")speak(w);return}
if(matchSel.side===side){matchSel.btn.style.borderColor="";matchSel={btn,w,side};btn.style.borderColor="var(--amber)";return}
if(matchSel.w===w){matchSel.btn.classList.add("right");btn.classList.add("right");
matchSel.btn.disabled=btn.disabled=true;matchLeft--;$("matchLeft").textContent=matchLeft;
$("matchFb").textContent="درست!";$("matchFb").className="feedback ok";
if(matchLeft===0){$("matchFb").textContent="همه را درست وصل کردی!";gameWin(25)}}
else{btn.classList.add("wrong");$("matchFb").textContent="این دو به هم نمی‌خورند؛ دوباره تلاش کن.";
$("matchFb").className="feedback no";setTimeout(()=>btn.classList.remove("wrong"),700)}
matchSel.btn.style.borderColor="";matchSel=null}
let memOpen=[],memMatched=0,memLock=false;
function gameMemory(){const words=pick(WORDS,6);memOpen=[];memMatched=0;memLock=false;
const cards=shuffle(words.flatMap(w=>[{t:w[0],id:w[0],en:true},{t:w[1],id:w[0],en:false}]));
$("gameArea").innerHTML=`<div class="panel"><h3>بازی حافظه</h3>
<p class="mut">کارت‌ها را برگردان و هر لغت را با معنی‌اش پیدا کن. جفت‌های پیداشده: <b id="memCount">0</b> از ۶</p>
<div class="mem">${cards.map((c,i)=>`<button class="mcard" data-id="${c.id}" data-t="${esc(c.t)}" onclick="memFlip(this)">؟</button>`).join("")}</div>
<div class="feedback center" id="memFb"></div>
<div class="row" style="justify-content:center"><button class="btn small ghost" onclick="gameMemory()">بازی جدید</button></div></div>`}
function memFlip(btn){if(memLock||btn.classList.contains("open")||btn.classList.contains("matched"))return;
btn.textContent=btn.dataset.t;btn.classList.add("open");memOpen.push(btn);
if(memOpen.length<2)return;memLock=true;
const[a,b]=memOpen;
if(a.dataset.id===b.dataset.id){a.classList.add("matched");b.classList.add("matched");
memMatched++;$("memCount").textContent=memMatched;speak(a.dataset.id);
if(memMatched===6){$("memFb").textContent="همه جفت‌ها را پیدا کردی!";$("memFb").className="feedback ok center";gameWin(25)}
memOpen=[];memLock=false}
else setTimeout(()=>{a.textContent=b.textContent="؟";a.classList.remove("open");b.classList.remove("open");
memOpen=[];memLock=false},850)}
let scrWord=null,scrBuilt=[];
function gameScramble(){scrWord=pick(WORDS.filter(w=>/^[a-z]+$/.test(w[0])&&w[0].length>=4),1)[0];scrBuilt=[];
const letters=shuffle(scrWord[0].split(""));
$("gameArea").innerHTML=`<div class="panel"><h3>حدس لغت</h3>
<p class="mut">معنی لغت: <b style="color:var(--text)">${scrWord[1]}</b> — حروف را به ترتیب درست بچین.</p>
<div class="answerline" id="scrLine"></div>
<div class="tiles">${letters.map((l,i)=>`<button class="tile en" id="scrT${i}" onclick="scrPick('${l}',${i})">${l}</button>`).join("")}</div>
<div class="feedback" id="scrFb"></div>
<div class="row"><button class="iconbtn" onclick="speak(scrWord[0])">شنیدن تلفظ</button>
<button class="btn small ghost" onclick="scrBuilt=[];gameScrambleKeep()">از اول</button>
<button class="btn small ghost" onclick="gameScramble()">لغت جدید</button></div></div>`}
function gameScrambleKeep(){scrBuilt=[];document.querySelectorAll("#gameArea .tile").forEach(t=>{t.classList.remove("used");t.disabled=false});$("scrLine").innerHTML="";$("scrFb").textContent=""}
function scrPick(l,i){const tile=$("scrT"+i);if(!tile||tile.disabled)return;tile.disabled=true;scrBuilt.push(l);tile.classList.add("used");
$("scrLine").innerHTML=scrBuilt.map(x=>`<span class="tile en">${x}</span>`).join("");
if(scrBuilt.length<scrWord[0].length)return;
if(scrBuilt.join("")===scrWord[0]){$("scrFb").textContent="درست ساختی: "+scrWord[0];$("scrFb").className="feedback ok";speak(scrWord[0]);gameWin(15)}
else{$("scrFb").textContent="نه، لغت درست «"+scrWord[0]+"» بود.";$("scrFb").className="feedback no";
addMistake({q:"معنی «"+scrWord[0]+"» چیست؟",o:[scrWord[1],...pick(WORDS.filter(x=>x[1]!==scrWord[1]),3).map(x=>x[1])],a:0,src:"بازی حدس لغت"})}}
const SENTENCES=["I usually get up at six","She studies English every day","We visited a museum last Friday","You should practice every day","They are playing football now","I am going to travel next month","English is my favourite subject","The library is next to the lab"];
let ordBuilt=[],ordTarget="";
function gameOrder(){ordTarget=pick(SENTENCES,1)[0];ordBuilt=[];
const tiles=shuffle(ordTarget.split(" "));
$("gameArea").innerHTML=`<div class="panel"><h3>جمله‌سازی</h3>
<p class="mut">کلمه‌ها را به ترتیب درست بچین تا جمله ساخته شود.</p>
<div class="answerline" id="ordLine"></div>
<div class="tiles">${tiles.map((t,i)=>`<button class="tile en" id="ordT${i}" onclick="ordPick('${t}',${i})">${t}</button>`).join("")}</div>
<div class="feedback" id="ordFb"></div>
<div class="row"><button class="btn small ghost" onclick="gameOrder()">جمله جدید</button></div></div>`}
function ordPick(t,i){const tile=$("ordT"+i);if(!tile||tile.disabled)return;tile.disabled=true;ordBuilt.push(t);tile.classList.add("used");
$("ordLine").innerHTML=ordBuilt.map(x=>`<span class="tile en">${x}</span>`).join("");
if(ordBuilt.length<ordTarget.split(" ").length)return;
if(ordBuilt.join(" ")===ordTarget){$("ordFb").textContent="جمله درست ساخته شد!";$("ordFb").className="feedback ok";speak(ordTarget);gameWin(15)}
else{$("ordFb").textContent="ترتیب درست: "+ordTarget;$("ordFb").className="feedback no"}}
let timedScore=0,timedLeft=60,timedQ=null;
function gameTimed(){timedScore=0;timedLeft=60;clearInterval(gameTimer);
$("gameArea").innerHTML=`<div class="panel"><h3>چالش زمان‌دار</h3>
<p class="mut">در ۶۰ ثانیه چند لغت را درست معنی می‌کنی؟ زمان: <b id="timedClock">60</b> · امتیاز: <b id="timedScore">0</b></p>
<div id="timedQ"></div></div>`;
timedNext();
gameTimer=setInterval(()=>{timedLeft--;const c=$("timedClock");if(c)c.textContent=timedLeft;
if(timedLeft<=0){clearInterval(gameTimer);
$("timedQ").innerHTML=`<div class="center"><div class="scorebig grad">${timedScore}</div>
<p class="mut">پاسخ درست در چالش زمان‌دار</p>
<div class="row" style="justify-content:center"><button class="btn" onclick="gameTimed()">دوباره</button></div></div>`;
if(timedScore>=8)gameWin(25);else if(timedScore>0)addPoints(timedScore*2)}},1000)}
function timedNext(){timedQ=pick(WORDS,1)[0];
const opts=shuffle([timedQ,...pick(WORDS.filter(x=>x[0]!==timedQ[0]),3)]);
$("timedQ").innerHTML=`<h3 style="margin-top:14px">معنی «<span class="en">${timedQ[0]}</span>» چیست؟</h3>
<div class="opts">${opts.map(o=>`<button class="opt" onclick="timedAns('${o[0]}')">${o[1]}</button>`).join("")}</div>`}
function timedAns(w){if(timedLeft<=0)return;recordEvidence("واژگان",w===timedQ[0]);
if(w===timedQ[0]){timedScore++;$("timedScore").textContent=timedScore}
else addMistake({q:"معنی «"+timedQ[0]+"» چیست؟",o:[timedQ[1],...pick(WORDS.filter(x=>x[1]!==timedQ[1]),3).map(x=>x[1])],a:0,src:"چالش زمان‌دار"});
timedNext()}
