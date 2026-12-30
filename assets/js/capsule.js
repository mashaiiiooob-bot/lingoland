// LingoLand OS v7 · llV7Ecosystem · voice time capsule (IndexedDB, consent-first, on-device only)
/* ---------- Voice time capsule (IndexedDB, consent-first) ---------- */
const CAPSULE_SENTENCE="Hello, I am learning English and I can speak with confidence.";
let capsuleRecorder=null,capsuleChunks=[],capsuleSlot=null,capsuleUrls={};
function capsuleDB(){return new Promise((res,rej)=>{if(!window.indexedDB)return rej(new Error("IndexedDB unsupported"));const r=indexedDB.open("lingoland-capsule",1);r.onupgradeneeded=()=>r.result.createObjectStore("recordings",{keyPath:"slot"});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function capsulePut(slot,blob,source){const db=await capsuleDB();return new Promise((res,rej)=>{const tx=db.transaction("recordings","readwrite");tx.objectStore("recordings").put({slot,blob,source:source||"microphone",sentence:CAPSULE_SENTENCE,date:Date.now()});tx.oncomplete=res;tx.onerror=()=>rej(tx.error)})}
async function capsuleGet(slot){try{const db=await capsuleDB();return await new Promise((res,rej)=>{const q=db.transaction("recordings").objectStore("recordings").get(slot);q.onsuccess=()=>res(q.result||null);q.onerror=()=>rej(q.error)})}catch(e){return null}}
async function capsuleDelete(slot){const db=await capsuleDB();return new Promise((res,rej)=>{const tx=db.transaction("recordings","readwrite");tx.objectStore("recordings").delete(slot);tx.oncomplete=res;tx.onerror=()=>rej(tx.error)})}
function capsuleConsent(){const c=$("capsuleConsent");return c&&c.checked}
async function capsuleRecord(slot){const msg=$("capsuleMsg");
if(!capsuleConsent()){msg.textContent="اول رضایت ضبط و ذخیره محلی را تیک بزن؛ بدون رضایت میکروفون روشن نمی‌شود.";return}
if(!navigator.mediaDevices||!window.MediaRecorder){msg.innerHTML="مرورگر ضبط مستقیم را پشتیبانی نمی‌کند؛ از گزینه جایگزین پایین، فایل صوتی انتخاب کن یا بازتاب متنی بنویس.";return}
try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});capsuleChunks=[];capsuleSlot=slot;capsuleRecorder=new MediaRecorder(stream);
capsuleRecorder.ondataavailable=e=>{if(e.data.size)capsuleChunks.push(e.data)};
capsuleRecorder.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());try{await capsulePut(slot,new Blob(capsuleChunks,{type:capsuleRecorder.mimeType||"audio/webm"}),"microphone");toast("کپسول صوتی ذخیره شد")}catch(e){msg.textContent="ذخیره در IndexedDB ممکن نشد؛ فایل صوتی را به‌عنوان جایگزین انتخاب کن."}renderCapsule()};
capsuleRecorder.start();msg.textContent="در حال ضبط… جمله را بخوان و بعد «پایان ضبط» را بزن.";$("capsuleStop").disabled=false}
catch(e){msg.innerHTML="دسترسی میکروفون داده نشد. اشکالی ندارد: فایل صوتی انتخاب کن یا بازتاب متنی بنویس؛ هیچ صدایی ضبط نشد."}}
function capsuleStop(){if(capsuleRecorder&&capsuleRecorder.state!=="inactive")capsuleRecorder.stop()}
async function capsuleUpload(slot,input){const f=input.files&&input.files[0];if(!f)return;if(!capsuleConsent()){$("capsuleMsg").textContent="اول رضایت ذخیره محلی را تیک بزن.";input.value="";return}
try{await capsulePut(slot,f,"file");toast("فایل صوتی در کپسول ذخیره شد")}catch(e){$("capsuleMsg").textContent="ذخیره فایل ممکن نشد."}renderCapsule()}
async function capsuleText(slot){if(!capsuleConsent()){$("capsuleMsg").textContent="اول رضایت ذخیره محلی را تیک بزن.";return}const t=$("capsuleText").value.trim();if(!t){$("capsuleMsg").textContent="اول بازتاب متنی را بنویس.";return}
try{await capsulePut(slot,new Blob([t],{type:"text/plain"}),"text");toast("بازتاب متنی ذخیره شد")}catch(e){}renderCapsule()}
async function capsuleRemove(slot){try{await capsuleDelete(slot);toast("ضبط حذف شد")}catch(e){toast("حذف ضبط انجام نشد")}renderCapsule()}
async function renderCapsule(){const el=$("capsuleArea"),cmp=$("capsuleCompare");
const base=await capsuleGet("baseline"),fin=await capsuleGet("final");
for(const r of [base,fin])if(r&&r.source==="text"&&!r.text){try{r.text=await r.blob.text()}catch(e){r.text=""}}
const player=(r,label)=>{if(!r)return `<div class="judgestat" style="background:var(--surface2);border-radius:12px;padding:12px"><b>${label}</b><p class="mut">هنوز ضبط نشده</p></div>`;
if(capsuleUrls[r.slot])URL.revokeObjectURL(capsuleUrls[r.slot]);capsuleUrls[r.slot]=URL.createObjectURL(r.blob);
const body=r.source==="text"?`<p class="mut">${esc(r.text||"بازتاب متنی ذخیره شده است.")}</p>`:`<audio controls preload="metadata" style="width:100%" src="${capsuleUrls[r.slot]}"></audio>`;
return `<div style="background:var(--surface2);border-radius:12px;padding:12px"><b>${label}</b><p class="meta">${new Date(r.date).toLocaleString("fa-IR")} · ${r.source==="text"?"متن":r.source==="file"?"فایل صوتی":"میکروفون"}</p>${body}<div class="row"><button class="iconbtn" onclick="capsuleRemove('${r.slot}')">حذف این ضبط</button></div></div>`};
const keepConsent=!!($("capsuleConsent")&&$("capsuleConsent").checked);
const keepDetails=!!(el&&el.querySelector("details")&&el.querySelector("details").open);
const keepText=$("capsuleText")?$("capsuleText").value:"";
if(el)el.innerHTML=`<span class="tag">کپسول زمان صوتی</span><h3 style="font-size:20px;margin:8px 0">صدای امروزت را برای آینده نگه دار</h3>
<p class="sub">جمله ثابت را اول مسیر و بعد از آزمون پایانی ضبط کن تا پیشرفت گفتارت را با گوش خودت مقایسه کنی:</p><p class="en" dir="ltr" style="font-size:18px;font-weight:700">${CAPSULE_SENTENCE}</p>
<label style="display:flex;gap:10px;align-items:flex-start;margin:14px 0"><input type="checkbox" id="capsuleConsent" style="width:22px;height:22px;flex:0 0 auto"><span>رضایت می‌دهم صدایم فقط روی همین دستگاه و مرورگر در IndexedDB ذخیره شود؛ به سرور ارسال نمی‌شود و هر وقت بخواهم حذفش می‌کنم.</span></label>
<div class="row"><button class="btn small" onclick="capsuleRecord('baseline')">ضبط صدای شروع</button><button class="btn small ghost" onclick="capsuleRecord('final')">ضبط صدای پایانی</button><button class="btn small ghost" id="capsuleStop" disabled onclick="capsuleStop()">پایان ضبط</button><button class="iconbtn" onclick="speak('${CAPSULE_SENTENCE}')">شنیدن جمله نمونه</button></div>
<p class="feedback" id="capsuleMsg" aria-live="polite"></p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:12px">${player(base,"صدای شروع")}${player(fin,"صدای پایانی")}</div>
<details style="margin-top:16px"><summary style="cursor:pointer;font-weight:700">اگر میکروفون اجازه نداد: راه جایگزین</summary>
<p class="mut">فایل صوتی از گوشی انتخاب کن یا بازتاب متنی بنویس؛ هر دو با همان رضایت و فقط محلی ذخیره می‌شوند.</p>
<div class="row"><label class="iconbtn" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.querySelector('input').click()}">فایل صدای شروع<input type="file" accept="audio/*" hidden onchange="capsuleUpload('baseline',this)"></label><label class="iconbtn" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.querySelector('input').click()}">فایل صدای پایانی<input type="file" accept="audio/*" hidden onchange="capsuleUpload('final',this)"></label></div>
<textarea id="capsuleText" rows="3" style="width:100%;margin-top:10px" placeholder="امروز چطور این جمله را می‌خوانم؟ کجاها سخت است؟"></textarea>
<div class="row"><button class="iconbtn" onclick="capsuleText('baseline')">ذخیره متن شروع</button><button class="iconbtn" onclick="capsuleText('final')">ذخیره متن پایانی</button></div></details>`;
if(el){const c=$("capsuleConsent");if(c)c.checked=keepConsent;const d=el.querySelector("details");if(d)d.open=keepDetails;const tx=$("capsuleText");if(tx)tx.value=keepText}
if(cmp){const unlocked=!!(S.testResults&&S.testResults.post);cmp.innerHTML=`<h3 style="font-size:18px">مقایسه کپسول زمان صوتی</h3>`+(unlocked?
`<p class="mut">آزمون پایانی انجام شده؛ صدای شروع و پایانی را کنار هم گوش کن و تفاوت روانی و اعتمادبه‌نفس را بسنج.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px">${player(base,"قبل")}${player(fin,"بعد")}</div>`:
`<p class="mut">مقایسه قبل و بعد بعد از انجام آزمون پایانی باز می‌شود. تا آن زمان صدای شروع را در بخش مکالمه ضبط کن.</p>`)}}
