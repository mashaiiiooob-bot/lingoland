// LingoLand OS v7 · llV7Ecosystem · vocabulary, flashcards, vocab quiz, spaced-review scheduling hooks
/* ---------- Vocabulary ---------- */
let curCat="مدرسه";
$("vocabChips").innerHTML=CATS.map(c=>`<button class="chip${c===curCat?" on":""}" onclick="setCat('${c}',this)">${c}</button>`).join("");
function setCat(c,el){curCat=c;document.querySelectorAll("#vocabChips .chip").forEach(x=>x.classList.remove("on"));el.classList.add("on");renderWords()}
function renderWords(){const list=WORDS.filter(w=>curCat==="همه"||w[4]===curCat);
$("wordGrid").innerHTML=list.map(w=>{const known=S.known.includes(w[0]);
return `<div class="card wordcard"><div class="word en" dir="ltr">${w[0]}</div><div class="phon" dir="ltr">${w[2]}</div><div class="mean">${w[1]}</div>
<details class="exwrap"><summary>جمله مثال</summary><div class="ex" dir="ltr">${w[3]}</div></details>
<div class="row"><button class="iconbtn" onclick="speak('${w[0]}')">تلفظ</button><button class="iconbtn" onclick="speak('${w[3].replace(/'/g,"\\'")}')">جمله</button>
<button class="iconbtn${known?" done":""}" onclick="toggleKnown('${w[0]}')">${known?"یاد گرفتم ✓":"یاد گرفتم"}</button></div></div>`}).join("");
$("knownCount").textContent=faNum(S.known.length)+" از ۷۲ لغت یاد گرفته شده · موضوع «"+curCat+"»"}
function toggleKnown(w){if(S.known.includes(w))S.known=S.known.filter(x=>x!==w);else{S.known.push(w);scheduleReview(w);addPoints(2)}
save();renderWords();if(S.known.length>=10)completeMission("words10")}
let flashList=[],flashIdx=0;
function startFlash(){flashList=shuffle(WORDS.filter(w=>curCat==="همه"||w[4]===curCat));flashIdx=0;renderFlash()}
function renderFlash(){const w=flashList[flashIdx];if(!w){$("flashArea").innerHTML="";return}
$("flashArea").innerHTML=`<div class="flash" id="flashCard" role="button" tabindex="0" aria-label="برگرداندن فلش‌کارت" onclick="this.classList.toggle('flip')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.classList.toggle('flip')}">
<div class="flashin"><div class="face"><div class="big en">${w[0]}</div><div class="phon">${w[2]}</div><div class="mut">برای دیدن معنی کلیک کن</div></div>
<div class="face back"><div class="big">${w[1]}</div><div class="ex" style="text-align:center">${w[3]}</div></div></div></div>
<div class="row" style="justify-content:center"><button class="iconbtn" onclick="speak('${w[0]}')">پخش تلفظ</button>
<button class="btn small ghost" onclick="flashIdx=(flashIdx-1+flashList.length)%flashList.length;renderFlash()">قبلی</button>
<span class="mut">${flashIdx+1} / ${flashList.length}</span>
<button class="btn small" onclick="flashIdx=(flashIdx+1)%flashList.length;renderFlash()">بعدی</button></div>`}
function vocabQuiz(){const w=pick(WORDS,1)[0];const opts=shuffle([w,...pick(WORDS.filter(x=>x[0]!==w[0]),3)]);
$("vocabQuizArea").innerHTML=`<div class="panel" style="margin-top:16px"><h3>معنی «<span class="en">${w[0]}</span>» چیست؟</h3>
<div class="opts">${opts.map(o=>`<button class="opt" onclick="answerVocab(this,'${o[0]}','${w[0]}','${w[1]}')">${o[1]}</button>`).join("")}</div>
<div class="feedback" id="vqFb"></div></div>`;speak(w[0])}
function answerVocab(btn,chosen,correct,mean){if(btn.disabled)return;document.querySelectorAll("#vocabQuizArea .opt").forEach(b=>b.disabled=true);const ok=chosen===correct;
btn.classList.add(ok?"right":"wrong");
recordEvidence("واژگان",ok);
if(ok){$("vqFb").textContent="آفرین! درست بود. +۵ امتیاز";$("vqFb").className="feedback ok";addPoints(5)}
else{$("vqFb").textContent="نه، معنی درست «"+mean+"» است. این لغت به باشگاه اشتباه‌ها رفت.";$("vqFb").className="feedback no";
addMistake({q:"معنی «"+correct+"» چیست؟",o:[mean,...pick(WORDS.filter(x=>x[1]!==mean),3).map(x=>x[1])],a:0,src:"واژگان"})}
setTimeout(()=>{if(document.getElementById("view-vocab").classList.contains("on"))vocabQuiz()},1800)}
