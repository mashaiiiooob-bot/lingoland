// LingoLand OS v7 · llV7Ecosystem · Three.js 3D city (actual three package, local) + 2D fallback
/* Claude LingoLand 3D v2: international bilingual city, signal beams,
   progress windows, mistake mist, judge tour, pause/language/sound controls.
   Adapted to existing view ids (listen/speak) and real app state S.
   Three.js is loaded on demand; failure leaves the 2D SVG city untouched. */
(() => {
  const B = [
    ['vocab','کتابخانه','واژگان','Words',0x2DD4BF,2.6],
    ['grammar','مدرسه','گرامر','Grammar',0xF5B942,3.0],
    ['listen','ایستگاه شنیدن','شنیداری','Listening',0x60A5FA,2.2],
    ['speak','میدان گفتگو','مکالمه','Speaking',0xF472B6,2.4],
    ['story','خانه داستان','داستان','Story',0xFB923C,2.0],
    ['games','سالن بازی','تمرین','Practice',0xA78BFA,1.7],
    ['mistakes','باشگاه اشتباه','اشتباه‌ها','Mistakes',0xF87171,1.5],
    ['test','سالن آزمون','آزمون','Test',0x4ADE80,2.1]
  ];
  const state = { progress:{}, mistakes:[], next:null, story:false, pulse:{},
                  lang:'fa', sound:false, paused:false, focus:null };
  let refresh = () => {}, audio = null, dead = false, syncLock = false;

  function feedback(ok){
    if (!state.sound) return;
    try {
      audio ||= new (window.AudioContext || window.webkitAudioContext)();
      audio.resume();
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
      o.frequency.setValueAtTime(ok ? 660 : 220, t);
      if (ok) o.frequency.setValueAtTime(880, t + .07);
      g.gain.setValueAtTime(.06, t);
      g.gain.exponentialRampToValueAtTime(.001, t + .18);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .2);
      navigator.vibrate?.(ok ? 15 : [20,40,20]);
    } catch (e) {}
  }

  window.Lingo3D = {
    setProgress(p){ Object.assign(state.progress, p || {}); refresh(); },
    setMistakes(a){ state.mistakes = Array.isArray(a) ? [...a] : []; refresh(); },
    setNext(k){ state.next = k; refresh(); },
    setStory(v){ state.story = !!v; refresh(); },
    setPaused(v){ state.paused = !!v; refresh(); },
    focus(k){ state.focus = k; refresh(); },
    snapshot(){ return { progress:{...state.progress}, mistakes:[...state.mistakes],
                         next:state.next, story:state.story }; },
    restore(o){ if (!o) return;
      Object.assign(state, o, { focus:null, pulse:{} }); refresh(); },
    setLang(l){ state.lang = l === 'en' ? 'en' : 'fa'; refresh(); },
    answer(k, ok){ state.pulse[k] = { ok:!!ok, t:performance.now() };
                   feedback(!!ok); refresh(); }
  };

  const host = document.createElement('div');
  host.id = 'll3dCity';
  host.setAttribute('role','group');
  host.setAttribute('aria-label','شهر سه‌بعدی LingoLand؛ روی برچسب یک ساختمان بزن تا وارد آن بخش شوی. نقشه دوبعدی و دکمه‌های بخش‌ها پایین شهر هم هستند.');
  const ui = document.createElement('div'); ui.className = 'll3d-ui';
  const status = document.createElement('p'); status.className = 'll3d-status';
  status.setAttribute('role','status'); status.textContent = 'در حال ساخت شهر سه‌بعدی…';
  ui.append(status);
  const controls = document.createElement('div'); controls.className = 'll3d-controls';
  controls.innerHTML =
    '<button type="button" data-ll-tour aria-pressed="false">تور ۶۰ ثانیه‌ای · 60s tour</button>' +
    '<button type="button" data-ll-pause aria-pressed="false">توقف حرکت · Pause</button>' +
    '<button type="button" data-ll-lang="fa" aria-pressed="true">فارسی</button>' +
    '<button type="button" data-ll-lang="en" lang="en" aria-pressed="false">English</button>' +
    '<button type="button" data-ll-sound aria-pressed="false">صدا و لرزش · Sound</button>';
  host.append(ui, controls);

  const caption = document.createElement('div');
  caption.id = 'll-caption'; caption.hidden = true;
  caption.setAttribute('aria-live','polite');
  document.body.append(caption);

  function attach(){
    if (dead) return;
    const box = document.getElementById('llCity');
    if (!box) return;
    const svg = box.querySelector('svg');
    if (host.parentNode !== box || (svg && host.nextSibling !== svg))
      box.insertBefore(host, svg || null);
  }

  const skillKey = t => {
    t = String(t || '');
    if (/واژگان|لغت/.test(t)) return 'vocab';
    if (/گرامر/.test(t)) return 'grammar';
    if (/شنیداری/.test(t)) return 'listen';
    if (/مکالمه|تلفظ/.test(t)) return 'speak';
    if (/داستان/.test(t)) return 'story';
    if (/بازی|تمرین/.test(t)) return 'games';
    if (/آزمون/.test(t)) return 'test';
    return 'mistakes';
  };

  let lastSig = '';
  function sync(){
    attach();
    if (syncLock) return;
    try {
      if (typeof S === 'undefined' || !S) return;
      const progress = {
        vocab: S.known.length/72, grammar: S.grammarDone.length/6,
        listen: S.listenDone.length/12, speak: S.speakDone.length/12,
        story: S.storyDone ? 1 : 0, games: Math.min(1, S.gameWins/3),
        mistakes: Math.min(1, S.fixed/5),
        test: ((S.pre !== null) + (S.post !== null))/2
      };
      const fog = [...new Set((S.mistakes || []).map(m =>
        skillKey((m.skill || '') + ' ' + (m.src || ''))))];
      const dueN = (S.review || []).filter(r => r.due <= Date.now()).length;
      let next = 'vocab';
      if (S.pre === null) next = 'test';
      else if (dueN) next = 'vocab';
      else if ((S.mistakes || []).length >= 3) next = 'mistakes';
      else next = B.map(b => b[0]).sort((a,b) => progress[a] - progress[b])[0];
      const sig = JSON.stringify([progress, fog, next, !!S.storyDone]);
      if (sig === lastSig) return;
      lastSig = sig;
      Lingo3D.setProgress(progress);
      Lingo3D.setMistakes(fog);
      Lingo3D.setNext(next);
      Lingo3D.setStory(!!S.storyDone);
    } catch (e) { /* app state not ready yet; interval retries */ }
  }

  attach(); sync();
  setInterval(sync, 900);
  const cityBox = document.getElementById('llCity');
  if (cityBox && window.MutationObserver)
    new MutationObserver(sync).observe(cityBox, { childList:true });

  /* Real answers pulse the matching building. The separate judge demo
     never calls recordEvidence, so it cannot affect real data. */
  try {
    if (typeof recordEvidence === 'function' && !recordEvidence.__ll3d) {
      const orig = recordEvidence;
      const wrapped = function(skill, ok){
        const r = orig.apply(this, arguments);
        Lingo3D.answer(skillKey(skill), !!ok);
        setTimeout(sync, 60);
        return r;
      };
      wrapped.__ll3d = true;
      window.recordEvidence = wrapped;
    }
  } catch (e) {}

  /* ---- Claude v2 bilingual 60-second judge tour (demo data only) ---- */
  const TOUR = [
    [0, L => { L.setProgress({vocab:.25,grammar:.1,listen:0,speak:0,story:0,games:0,mistakes:0,test:0});
               L.setMistakes([]); L.setStory(false); L.setNext(null); L.focus(null); },
     'A city has lost its signal. Learning English restores it.',
     'شهری سیگنالش را گم کرده است. یادگیری انگلیسی آن را برمی‌گرداند.'],
    [10, L => { L.focus('vocab'); L.setProgress({vocab:.75}); L.answer('vocab', true); },
     'Each skill is a building. Correct answers strengthen its signal.',
     'هر مهارت یک ساختمان است. پاسخ درست سیگنالش را قوی‌تر می‌کند.'],
    [22, L => { L.focus('grammar'); L.setMistakes(['grammar']); L.answer('grammar', false); },
     'A mistake brings mist, and returns later for review.',
     'اشتباه مه می‌آورد و بعداً برای مرور برمی‌گردد.'],
    [34, L => { L.setMistakes([]); L.setProgress({grammar:.7});
                L.answer('grammar', true); L.setNext('listen'); },
     'Passing the retest clears the mist. The ring shows what to do next.',
     'موفقیت در بازآزمایی مه را پاک می‌کند. حلقه، تمرین بعدی را نشان می‌دهد.'],
    [45, L => { L.focus(null);
                L.setProgress({listen:.8,speak:.7,story:1,games:.6,test:.8});
                L.setStory(true); },
     'Grade 8 content, on an ordinary phone, in the browser.',
     'محتوای پایه هشتم، روی یک گوشی معمولی، در مرورگر.']
  ];
  let tourTimers = [], tourSaved = null;
  const tourBtn = controls.querySelector('[data-ll-tour]');
  function stopTour(){
    if (!tourSaved) return;
    tourTimers.forEach(clearTimeout); tourTimers = [];
    caption.hidden = true;
    tourBtn.setAttribute('aria-pressed','false');
    const saved = tourSaved; tourSaved = null;
    syncLock = false; lastSig = '';
    Lingo3D.restore(saved);
    sync();
  }
  function startTour(){
    if (dead) return;
    if (tourSaved) return stopTour();
    tourSaved = Lingo3D.snapshot();
    syncLock = true;
    tourBtn.setAttribute('aria-pressed','true');
    host.scrollIntoView({ block:'start', behavior:
      matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    TOUR.forEach(([sec, act, en, fa]) => tourTimers.push(setTimeout(() => {
      act(Lingo3D);
      caption.hidden = false;
      caption.innerHTML = '<small>Demo data | داده نمایشی</small>' +
        '<div lang="en" dir="ltr">' + en + '</div>' +
        '<div lang="fa" dir="rtl">' + fa + '</div>';
    }, sec * 1000)));
    tourTimers.push(setTimeout(stopTour, 60000));
  }
  tourBtn.addEventListener('click', startTour);
  addEventListener('keydown', e => { if (e.key === 'Escape') stopTour(); });

  controls.querySelector('[data-ll-pause]').addEventListener('click', e => {
    const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
    e.currentTarget.setAttribute('aria-pressed', on);
    Lingo3D.setPaused(on);
  });
  controls.querySelectorAll('[data-ll-lang]').forEach(btn =>
    btn.addEventListener('click', () => {
      controls.querySelectorAll('[data-ll-lang]').forEach(b =>
        b.setAttribute('aria-pressed', b === btn));
      Lingo3D.setLang(btn.dataset.llLang);
    }));
  controls.querySelector('[data-ll-sound]').addEventListener('click', e => {
    state.sound = e.currentTarget.getAttribute('aria-pressed') !== 'true';
    e.currentTarget.setAttribute('aria-pressed', state.sound);
    if (state.sound) feedback(true);
  });

  async function init(){
    if (!host.isConnected) attach();
    const mem = navigator.deviceMemory || 4, cpu = navigator.hardwareConcurrency || 4;
    if (mem <= 2 || cpu <= 2 || navigator.connection?.saveData) {
      dead = true; host.remove(); caption.remove(); return; // 2D city stays
    }
    let tier = mem >= 8 && cpu >= 8 && matchMedia('(pointer:fine)').matches ? 2 : 1;
    let T, renderer;
    try {
      T = await import('three');
      renderer = new T.WebGLRenderer({ antialias:true, powerPreference:'low-power' });
    } catch (e) { dead = true; host.remove(); caption.remove(); return; }
    if (dead) return;

    /* Optional Claude v2 enhancements; core city still works if an addon fails. */
    const addon = async url => { try { return await import(url); } catch (e) { return null; } };
    const [roundedMod, envMod, composerMod, renderMod, bloomMod, outputMod] =
      await Promise.all([
        addon('three/addons/geometries/RoundedBoxGeometry.js'),
        addon('three/addons/environments/RoomEnvironment.js'),
        addon('three/addons/postprocessing/EffectComposer.js'),
        addon('three/addons/postprocessing/RenderPass.js'),
        addon('three/addons/postprocessing/UnrealBloomPass.js'),
        addon('three/addons/postprocessing/OutputPass.js')
      ]);
    const RoundedBox = roundedMod?.RoundedBoxGeometry;
    attach();

    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const still = { get matches(){ return reduce.matches || document.body.classList.contains('rm') || state.paused; } };
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.domElement.setAttribute('aria-hidden','true');
    ui.prepend(renderer.domElement);

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(32, 1, .1, 100);
    scene.background = new T.Color(0x0B1220);
    scene.fog = new T.Fog(0x0B1220, 26, 54);
    if (envMod?.RoomEnvironment) {
      const pmrem = new T.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new envMod.RoomEnvironment(), .04).texture;
      pmrem.dispose();
    }
    const hemi = new T.HemisphereLight(0xDBEAFE, 0x1E293B, .75);
    const sun = new T.DirectionalLight(0xFFF4E5, 2);
    sun.position.set(6, 11, 7); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.bias = -.0005; sun.shadow.normalBias = .02;
    Object.assign(sun.shadow.camera,
      { left:-9, right:9, top:9, bottom:-9, near:1, far:30 });
    scene.add(hemi, sun);

    const pbr = (color, roughness, metalness, extra) =>
      new T.MeshStandardMaterial({ color, roughness, metalness,
                                   envMapIntensity:.6, ...extra });
    const rounded = (w,h,d,r) => RoundedBox
      ? new RoundedBox(w,h,d,3,r) : new T.BoxGeometry(w,h,d);
    const add = (geo, mat, x, y, z, parent = scene) => {
      const m = new T.Mesh(geo, mat);
      m.position.set(x,y,z); m.castShadow = m.receiveShadow = true;
      parent.add(m); return m;
    };

    add(rounded(13,.4,10,.18), pbr(0x172033,.9,0), 0,-.2,-1);
    const dummy = new T.Object3D(), C = new T.Color(), picks = [];
    const city = B.map(([key,name,fa,en,color,h], i) => {
      const g = new T.Group();
      g.position.set(4.2 - (i % 4) * 2.8, 0, i < 4 ? -1.9 : 1.7);
      scene.add(g);
      const body = add(rounded(1.6,h,1.6,.1), pbr(0x3B4761,.55,.1), 0,h/2,0,g);
      const roof = add(rounded(1.74,.16,1.74,.06), pbr(color,.35,.35), 0,h+.08,0,g);
      const win = new T.InstancedMesh(
        new T.PlaneGeometry(.25,.2), new T.MeshBasicMaterial(), 12);
      for (let n = 0; n < 12; n++) {
        dummy.position.set(.45 - (n % 3) * .45,
                           (Math.floor(n/3) + .7) * h/4.4, .806);
        dummy.updateMatrix(); win.setMatrixAt(n, dummy.matrix);
      }
      g.add(win);
      const mist = new T.Mesh(new T.SphereGeometry(1.35,24,16),
        new T.MeshBasicMaterial({ color:0x94A3B8, transparent:true,
                                  opacity:.2, depthWrite:false }));
      mist.position.y = h/2; mist.scale.y = Math.max(1, h/2); g.add(mist);
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'll3d-label';
      btn.style.setProperty('--c', '#' + color.toString(16).padStart(6,'0'));
      ui.append(btn);
      body.userData = roof.userData = { key };
      picks.push(body, roof);
      return { key, name, fa, en, color, h, g, body, win, mist, btn,
               front:i >= 4, labelText:'' };
    });

    const tower = add(new T.CylinderGeometry(.1,.42,4.8,24),
                      pbr(0x94A3B8,.3,.8), 0,2.4,-4.6);
    const lamp = add(new T.SphereGeometry(.28,32,16),
                     new T.MeshBasicMaterial(), 0,5,-4.6);
    tower.userData = lamp.userData = { key:'story' };
    picks.push(tower, lamp);
    const halo = add(new T.TorusGeometry(1.35,.045,12,80),
                     new T.MeshBasicMaterial({ color:0xFFD84D }), 0,.04,0);
    halo.rotation.x = Math.PI/2;

    const dustN = tier === 2 ? 120 : 60;
    const dustPos = new Float32Array(dustN * 3);
    for (let i = 0; i < dustN; i++)
      dustPos.set([(Math.random()-.5)*12, Math.random()*6,
                   -1 + (Math.random()-.5)*9], i * 3);
    const dustGeo = new T.BufferGeometry();
    dustGeo.setAttribute('position', new T.BufferAttribute(dustPos,3));
    const dust = new T.Points(dustGeo, new T.PointsMaterial({
      color:0x93C5FD, size:.04, transparent:true, opacity:.6 }));
    scene.add(dust);

    /* Signature: every skill sends a signal beam to the lost tower;
       beam brightness and spark speed follow real progress. */
    const top = new T.Vector3(0,5,-4.6);
    const crowns = [
      rounded(.8,.35,.8,.05), new T.ConeGeometry(.55,.7,4),
      new T.SphereGeometry(.5,32,12,0,Math.PI*2,0,Math.PI/2),
      new T.CylinderGeometry(.04,.04,.9,8), new T.OctahedronGeometry(.4),
      new T.TorusGeometry(.38,.09,12,40),
      new T.CylinderGeometry(.45,.45,.3,6),
      new T.CylinderGeometry(.2,.55,.5,32)
    ];
    city.forEach((b,i) => {
      const crown = add(crowns[i], pbr(b.color,.3,.5),
                        0, b.h + (i === 3 ? .6 : i === 2 ? .16 : .55), 0, b.g);
      crown.userData = { key:b.key }; picks.push(crown);
      const from = new T.Vector3(b.g.position.x, b.h + .3, b.g.position.z);
      b.curve = new T.QuadraticBezierCurve3(from,
        new T.Vector3(from.x * .55, 6.4, (from.z + top.z)/2), top);
      b.beam = new T.Mesh(new T.TubeGeometry(b.curve,48,.022,6),
        new T.MeshBasicMaterial({ color:b.color, transparent:true,
                                  depthWrite:false }));
      b.spark = new T.Mesh(new T.SphereGeometry(.075,12,8),
        new T.MeshBasicMaterial({
          color:new T.Color(b.color).multiplyScalar(2) }));
      scene.add(b.beam, b.spark);
    });

    let composer = null, bloom = null;
    if (composerMod?.EffectComposer && renderMod?.RenderPass &&
        bloomMod?.UnrealBloomPass && outputMod?.OutputPass) {
      const rt = new T.WebGLRenderTarget(1,1,{ type:T.HalfFloatType, samples:4 });
      composer = new composerMod.EffectComposer(renderer, rt);
      composer.addPass(new renderMod.RenderPass(scene,camera));
      bloom = new bloomMod.UnrealBloomPass(new T.Vector2(1,1), .45, .4, 1);
      composer.addPass(bloom);
      composer.addPass(new outputMod.OutputPass());
    }

    /* Camera framing: HOME + aspect factor keeps the whole 13-wide city,
       tower and edge labels inside the frame on desktop and phones. */
    const HOME = new T.Vector3(0,9.5,15.5), LOOK = new T.Vector3(0,1,-1);
    const cam = HOME.clone(), look = LOOK.clone(), v = new T.Vector3();
    let k = 1.1, W = 0, H = 0, px = 0, py = 0, seen = true;
    let last = 0, sum = 0, count = 0, tween = null, dirty = true;
    const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2,3)/2;
    function fly(to, at, ms, done){
      if (still.matches) { cam.copy(to); look.copy(at); dirty = true; done?.(); return; }
      tween = { a:cam.clone(), b:look.clone(), to, at, ms, done, t:performance.now() };
      dirty = true;
    }
    function navigate(key){
      if (tourSaved) stopTour();
      const b = city.find(x => x.key === key);
      const go = () => {
        if (typeof show === 'function') show(key);
        cam.copy(HOME); look.copy(LOOK); dirty = true;
      };
      if (!b) return go();
      fly(new T.Vector3(b.g.position.x * .8, 5, b.g.position.z + 8),
          new T.Vector3(b.g.position.x, 1.2, b.g.position.z), 650, go);
    }
    city.forEach(b => b.btn.addEventListener('click', () => navigate(b.key)));

    function paintStatic(){
      const fa = state.lang === 'fa';
      const pct = new Intl.NumberFormat(fa ? 'fa-IR' : 'en-US',
                                        { style:'percent' });
      city.forEach(b => {
        const value = Math.max(0, Math.min(1, state.progress[b.key] || 0));
        const lit = Math.round(value * 12);
        for (let n = 0; n < 12; n++)
          b.win.setColorAt(n, n < lit
            ? C.set(b.color).multiplyScalar(1.6) : C.set(0x1B2438));
        if (b.win.instanceColor) b.win.instanceColor.needsUpdate = true;
        b.beam.visible = value > 0;
        b.beam.material.opacity = .15 + .65 * value;
        b.spark.visible = value > 0;
        b.spark.position.copy(b.curve.getPoint(.5));
        b.mist.visible = state.mistakes.includes(b.key);
        const text = (fa ? b.fa : b.en) + (W && W < 600 ? '\n' : ' ') +
                     pct.format(value);
        if (text !== b.labelText) {
          b.labelText = text; b.btn.textContent = text;
          b.btn.lang = state.lang; b.btn.dir = fa ? 'rtl' : 'ltr';
          b.btn.setAttribute('aria-label',
            (fa ? b.name : b.en) + ' ' + pct.format(value) +
            (b.mist.visible ? (fa ? '، نیاز به مرور' : ', needs review') : '') +
            (state.next === b.key
              ? (fa ? '، تمرین پیشنهادی' : ', suggested next') : ''));
        }
        b.btn.classList.toggle('is-next', state.next === b.key);
      });
      const n = city.find(b => b.key === state.next);
      halo.visible = !!n;
      if (n) halo.position.set(n.g.position.x, .04, n.g.position.z);
      lamp.material.color.set(state.story ? 0xFFD84D : 0x475569)
        .multiplyScalar(state.story ? 2 : 1);
      if (bloom) bloom.enabled = tier === 2;
    }

    let focused;
    refresh = () => {
      paintStatic(); dirty = true;
      if (focused !== state.focus) {
        focused = state.focus;
        const b = city.find(x => x.key === focused);
        if (b) fly(new T.Vector3(b.g.position.x * .8, 5.5, b.g.position.z + 9),
                   new T.Vector3(b.g.position.x, 1.4, b.g.position.z), 900);
        else fly(HOME.clone(), LOOK.clone(), 900);
      }
    };

    function resize(){
      W = host.clientWidth; H = host.clientHeight;
      if (!W || !H) return;
      const dpr = Math.min(devicePixelRatio || 1, tier === 2 ? 1.5 : 1.25);
      renderer.setPixelRatio(dpr); renderer.setSize(W,H,true);
      if (composer) { composer.setPixelRatio(dpr); composer.setSize(W,H); }
      camera.aspect = W/H; camera.updateProjectionMatrix();
      k = Math.max(1.08, 1.55 / camera.aspect);
      scene.fog.near = 26 * k; scene.fog.far = 54 * k;
      city.forEach(b => b.labelText = '');
      paintStatic(); dirty = true;
    }
    function fail(){
      dead = true; stopTour();
      try { renderer.dispose(); } catch (e) {}
      host.remove(); caption.remove();
    }
    function drop(){ // runtime downgrade: bloom/DPR, then shadows/dust, then 2D
      if (tier === 2) { tier = 1; paintStatic(); resize(); }
      else if (tier === 1) { tier = 0; sun.castShadow = false; dust.visible = false; }
      else fail();
    }
    renderer.domElement.addEventListener('webglcontextlost', fail);
    ui.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || e.target.closest?.('.ll3d-label')) return;
      const r = ui.getBoundingClientRect();
      px = (e.clientX - r.left)/r.width - .5;
      py = (e.clientY - r.top)/r.height - .5;
      dirty = true;
    });
    const ray = new T.Raycaster(), pointer = new T.Vector2();
    renderer.domElement.addEventListener('click', e => {
      const r = renderer.domElement.getBoundingClientRect();
      pointer.set((e.clientX - r.left)/r.width * 2 - 1,
                  -((e.clientY - r.top)/r.height) * 2 + 1);
      ray.setFromCamera(pointer, camera);
      const hit = ray.intersectObjects(picks)[0]?.object.userData;
      if (hit?.key) navigate(hit.key);
    });

    function frame(now){
      if (dead) return;
      requestAnimationFrame(frame);
      if (!seen || document.hidden) { last = 0; return; }
      if (last && now - last < 32) return; // cap near 30 FPS
      const pulsing = Object.values(state.pulse).some(p => now - p.t < 1000);
      if (still.matches && !dirty && !pulsing && !tween) { last = 0; return; }
      if (last && !still.matches) {
        sum += now - last;
        if (++count === 60) { if (sum/60 > 45) drop(); sum = count = 0; }
      }
      last = now;
      if (dead) return;
      if (tween) {
        const t = Math.min(1, (now - tween.t)/tween.ms), e = ease(t);
        cam.lerpVectors(tween.a, tween.to, e);
        look.lerpVectors(tween.b, tween.at, e);
        if (t === 1) { const done = tween.done; tween = null; done?.(); }
      }
      city.forEach(b => {
        const p = state.pulse[b.key];
        const q = p ? Math.max(0, 1 - (now - p.t)/900) : 0;
        b.body.material.emissive.set(p?.ok ? 0x22C55E : 0xEF4444);
        b.body.material.emissiveIntensity = q * .5;
        b.g.scale.y = p?.ok && !still.matches
          ? 1 + Math.sin(q * Math.PI) * .06 : 1;
        if (b.spark.visible && !still.matches)
          b.spark.position.copy(
            b.curve.getPoint((now/2600 + city.indexOf(b)/8) % 1));
      });
      if (!still.matches) {
        dust.rotation.y = Math.sin(now/9000) * .08;
        halo.scale.setScalar(1 + Math.sin(now/600) * .03);
      }
      const m = still.matches || tween ? 0 : 1;
      camera.position.set((cam.x + px * 1.2 * m) * k,
                          (cam.y - py * .6 * m) * k, cam.z * k);
      camera.lookAt(look); camera.updateMatrixWorld();
      city.forEach(b => {
        v.set(b.g.position.x, b.front ? 0 : b.h + .7,
              b.g.position.z + (b.front ? 1.3 : 0)).project(camera);
        b.btn.style.transform =
          'translate(-50%,-50%) translate(' + ((v.x + 1) * W/2) + 'px,' +
          ((1 - v.y) * H/2) + 'px)';
      });
      if (composer && bloom?.enabled) composer.render();
      else renderer.render(scene,camera);
      dirty = false;
    }

    host.classList.add('is-3d');
    status.remove();
    new ResizeObserver(resize).observe(host);
    new IntersectionObserver(e => {
      seen = e[0].isIntersecting; dirty = true;
    }).observe(host);
    reduce.addEventListener?.('change', refresh);
    resize(); refresh();
    if (!still.matches) { cam.set(0,15,23); fly(HOME.clone(), LOOK.clone(), 1600); }
    requestAnimationFrame(frame);
  }

  /* Claude tilt for home cards (mouse only) + flip cards */
  document.querySelectorAll('#view-home .card')
    .forEach(c => c.setAttribute('data-tilt',''));
  document.addEventListener('pointermove', e => {
    const c = e.target.closest?.('[data-tilt]');
    if (!c ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--ry', ((e.clientX - r.left)/r.width - .5) * 10 + 'deg');
    c.style.setProperty('--rx', (.5 - (e.clientY - r.top)/r.height) * 10 + 'deg');
  });
  document.addEventListener('pointerout', e => {
    const c = e.target.closest?.('[data-tilt]');
    if (c && !c.contains(e.relatedTarget)) {
      c.style.removeProperty('--rx'); c.style.removeProperty('--ry');
    }
  });
  document.addEventListener('pointerup', e => {
    const c = e.target.closest?.('[data-tilt]');
    if (c) { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); }
  });
  document.addEventListener('click', e => {
    const f = e.target.closest?.('.ll-flip');
    if (!f) return;
    const on = f.getAttribute('aria-pressed') !== 'true';
    f.setAttribute('aria-pressed', on);
    f.children[0].children[0].setAttribute('aria-hidden', on);
    f.children[0].children[1].setAttribute('aria-hidden', !on);
  });

  window.__llClaude3D = { host, isDead:() => dead, sync, version:'claude-v2' };
  attach();
  let initStarted = false;
  const startInit = () => { if (!initStarted) { initStarted = true; init(); } };
  if (window.IntersectionObserver) {
    const io = new IntersectionObserver(e => {
      if (e[0].isIntersecting) { io.disconnect(); startInit(); }
    }, { rootMargin: '200px 0px' });
    io.observe(host);
  } else startInit();
  controls.addEventListener('click', startInit, { once:true });
})();
