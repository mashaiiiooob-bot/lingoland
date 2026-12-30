// LingoLand OS v7 · llV7Ecosystem · Mistake Club (adaptive, corrected retained for retest)
/* ---------- Mistakes ---------- */
function skillOf(src){src=src||"";if(src.includes("واژگان")||src.includes("لغت")||src.includes("چالش"))return"واژگان";if(src.includes("گرامر"))return"گرامر";if(src.includes("شنیداری"))return"شنیداری";if(src.includes("داستان"))return"داستان و درک مطلب";if(src.includes("آزمون"))return"آزمون";return"عمومی"}
function addMistake(m){const key=m.q;const ex=S.mistakes.find(x=>x.q===key);
if(ex){ex.attempts=(ex.attempts||1)+1;ex.difficulty=Math.min(5,(ex.difficulty||2)+1);ex.lastSeen=Date.now();ex.nextReview=Date.now();save();return}
const opts=shuffle(m.o.map((t,i)=>({t,ok:i===m.a})));
S.mistakes.push({q:m.q,o:opts.map(x=>x.t),a:opts.findIndex(x=>x.ok),src:m.src||"تمرین",skill:skillOf(m.src),difficulty:2,attempts:1,lastSeen:Date.now(),nextReview:Date.now()});save()}
function renderMistakes(){const a=$("mistakeArea");
let h="";
if(!S.mistakes.length)h+=`<div class="panel center empty-state"><h3>شهر فعلاً بدون مه است</h3><p class="mut">اشتباه فعالی نداری. در تمرین‌ها شرکت کن؛ هر اشتباه اینجا می‌آید تا آرام و هدفمند دوباره تمرینش کنی.</p></div>`;
else h+=`<p class="sub">${S.mistakes.length} سؤال فعال برای تمرین مجدد داری؛ اول سؤال‌های سررسیدشده و سخت‌تر می‌آیند.</p>`+S.mistakes.map((m,i)=>({m,i})).sort((x,y)=>((x.m.nextReview||0)-(y.m.nextReview||0))||((y.m.difficulty||2)-(x.m.difficulty||2))).map(({m,i})=>
`<div class="panel" style="margin-bottom:14px"><span class="tag">${esc(m.src)}</span> <span class="tag">مهارت: ${esc(m.skill||"عمومی")}</span> <span class="tag">سختی: ${"●".repeat(m.difficulty||2)}${"○".repeat(5-(m.difficulty||2))}</span><h3>${esc(m.q)}</h3><p class="meta">تلاش‌ها: ${m.attempts||1} · ${(m.nextReview||0)<=Date.now()?"سررسید مرور رسیده":"مرور بعدی: "+new Date(m.nextReview).toLocaleDateString("fa-IR")}</p>
<div class="opts">${m.o.map((o,j)=>`<button class="opt" onclick="answerMistake(${i},${j},this)">${esc(o)}</button>`).join("")}</div>
<div class="feedback" id="mf${i}"></div></div>`).join("");
if(S.correctedMistakes.length){h+=`<h3 style="margin:24px 0 6px">اصلاح‌شده‌ها — در انتظار بازآزمایی (${S.correctedMistakes.length})</h3><p class="sub">این‌ها یک بار درست شده‌اند اما حذف نشده‌اند؛ در بازآزمایی دوباره سنجیده می‌شوند تا ماندگاری یادگیری ثابت شود.</p>`+
S.correctedMistakes.map((m,i)=>`<div class="panel" style="margin-bottom:14px"><span class="tag">اصلاح‌شده · در انتظار بازآزمایی</span> <span class="tag">مهارت: ${esc(m.skill||"عمومی")}</span><h3>${esc(m.q)}</h3><p class="meta">اصلاح در ${m.correctedAt?new Date(m.correctedAt).toLocaleDateString("fa-IR"):"—"} · بازآزمایی: ${(m.nextReview||0)<=Date.now()?"همین حالا":"از "+new Date(m.nextReview).toLocaleDateString("fa-IR")}</p>
<div class="opts">${m.o.map((o,j)=>`<button class="opt" onclick="retestMistake(${i},${j},this)">${esc(o)}</button>`).join("")}</div>
<div class="feedback" id="rf${i}"></div></div>`).join("")}
a.innerHTML=h}
function answerMistake(i,j,btn){if(btn.disabled)return;btn.closest(".panel").querySelectorAll(".opt").forEach(b=>b.disabled=true);const m=S.mistakes[i];if(!m)return;const ok=j===m.a;recordEvidence(m.skill||"عمومی",ok);
btn.classList.add(ok?"right":"wrong");
if(ok){$("mf"+i).textContent="درست شد! حذف نمی‌شود؛ به «اصلاح‌شده، در انتظار بازآزمایی» می‌رود. +۵ امتیاز";$("mf"+i).className="feedback ok";
S.mistakes.splice(i,1);m.status="corrected";m.correctedAt=Date.now();m.nextReview=Date.now()+864e5;S.correctedMistakes.push(m);S.fixed++;addPoints(5);save();if(S.fixed>=5)completeMission("mistake");setTimeout(renderMistakes,1000)}
else{m.attempts=(m.attempts||1)+1;m.difficulty=Math.min(5,(m.difficulty||2)+1);m.lastSeen=Date.now();m.nextReview=Date.now();save();$("mf"+i).textContent="هنوز نه؛ این سؤال سخت‌تر علامت خورد و زودتر دوباره می‌آید.";$("mf"+i).className="feedback no"}}
function retestMistake(i,j,btn){if(btn.disabled)return;btn.closest(".panel").querySelectorAll(".opt").forEach(b=>b.disabled=true);const m=S.correctedMistakes[i];if(!m)return;const ok=j===m.a;recordEvidence(m.skill||"عمومی",ok);
btn.classList.add(ok?"right":"wrong");
if(ok){$("rf"+i).textContent="بازآزمایی هم درست بود؛ یادگیری ماندگار شد و از فهرست خارج می‌شود. +۵ امتیاز";$("rf"+i).className="feedback ok";
S.correctedMistakes.splice(i,1);addPoints(5);save();setTimeout(renderMistakes,1000)}
else{$("rf"+i).textContent="در بازآزمایی اشتباه شد؛ به فهرست اشتباه‌های فعال برمی‌گردد.";$("rf"+i).className="feedback no";
S.correctedMistakes.splice(i,1);m.status="active";m.attempts=(m.attempts||1)+1;m.difficulty=Math.min(5,(m.difficulty||2)+1);m.nextReview=Date.now();S.mistakes.push(m);save();setTimeout(renderMistakes,1200)}}
