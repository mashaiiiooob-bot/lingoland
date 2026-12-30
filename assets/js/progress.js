// LingoLand OS v7 · llV7Ecosystem · progress: missions, badges, reset
/* ---------- Progress ---------- */
function renderProgress(){const ml=$("missionList");if(!ml)return;
ml.innerHTML=MISSIONS.map(m=>`<div class="mission${S.missions[m.id]?" done":""}">
<div class="check">${S.missions[m.id]?"✓":""}</div>
<div><b>${m.t}</b><small>${m.d}</small></div><span class="pts">+${faNum(m.pts)}</span></div>`).join("");
$("badgeGrid").innerHTML=BADGES.map(b=>`<div class="badge${S.badges.includes(b.id)?" got":""}">
<div class="ic">${b.ic}</div><b>${b.t}</b><span>${b.d}</span></div>`).join("");
$("perfSummary").innerHTML=`
<p class="mut">امتیاز کل: <b style="color:var(--amber)">${faNum(S.points)}</b> · سطح: <b style="color:var(--ink)">${faNum(level())}</b></p>
<div class="bar"><i style="width:${S.points%100}%"></i></div>
<p class="mut" style="margin-top:12px">لغت‌های یادگرفته: ${faNum(S.known.length)} از ۷۲<br>
درس‌های گرامر کامل: ${faNum(S.grammarDone.length)} از ۶<br>
تمرین شنیداری: ${faNum(S.listenDone.length)} از ۱۲ · مکالمه: ${faNum(S.speakDone.length)} از ۱۲<br>
برد در بازی‌ها: ${faNum(S.gameWins)} · اشتباه‌های اصلاح‌شده: ${faNum(S.fixed)}<br>
اشتباه‌های باقی‌مانده: ${faNum(S.mistakes.length)}<br>
آزمون ورودی: ${S.pre===null?"—":S.pre+"/۱۵"} · آزمون پایانی: ${S.post===null?"—":S.post+"/۱۵"}</p>`}
function resetAll(){if(!confirm("همه پیشرفت پاک شود؟"))return;
try{localStorage.removeItem(STORE_KEY)}catch(e){}
S=freshState();
save();renderWords();if(window.renderGrammar)renderGrammar();renderListen();renderSpeak();renderStoryStart();renderTestSummary();renderMistakes();hud();if(window.draw)draw();toast("پیشرفت پاک شد؛ از اول شروع کن")}

