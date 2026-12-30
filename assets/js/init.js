// LingoLand OS v7 · llV7Ecosystem · init renders
/* ---------- Init ---------- */
renderWords();renderListen();renderSpeak();renderStoryStart();gameMatch();renderTestSummary();renderDashboard();renderReport();renderCapsule();hud();

if(location.hash)show(location.hash.replace("#","")||"home",true);
