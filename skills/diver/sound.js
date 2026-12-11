/* Звуки океана для Diver — генерирует браузер (Web Audio), без файлов.
   Звучит только во время погружения: тихо на карте, в магазине, на экранах итогов,
   на поверхности и когда игра свёрнута. Кнопка 🔊/🔇 — в верхней панели. */
(function () {
  var KEY = 'diver_sound', on = true;
  try { on = localStorage.getItem(KEY) !== '0'; } catch (e) {}
  var dng, dngG, ctx = null, master, bed, bedF, bedG, rum, rumG, rumL, nb = null;
  var nextBreath = 0, nextCreak = 0, nextWhale = 0, nextBub = 0, wasUnder = false, wasLive = false;

  function st() { try { return window.DF_DIVER ? window.DF_DIVER() : null; } catch (e) { return null; } }

  function noiseBuf(brown) {
    var n = ctx.sampleRate * 4, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0), last = 0;
    for (var i = 0; i < n; i++) {
      var w = Math.random() * 2 - 1;
      if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w;
    }
    return b;
  }

  function init() {
    if (ctx) return;
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    nb = noiseBuf(false);
    // гул воды: коричневый шум через низкочастотный фильтр
    bed = ctx.createBufferSource(); bed.buffer = noiseBuf(true); bed.loop = true;
    bedF = ctx.createBiquadFilter(); bedF.type = 'lowpass'; bedF.frequency.value = 400; bedF.Q.value = 0.4;
    bedG = ctx.createGain(); bedG.gain.value = 0.55;
    bed.connect(bedF); bedF.connect(bedG); bedG.connect(master); bed.start();
    // подземный рокот (вулкан, впадина)
    rum = ctx.createOscillator(); rum.type = 'sine'; rum.frequency.value = 42;
    rumL = ctx.createOscillator(); rumL.frequency.value = 0.13;
    var lg = ctx.createGain(); lg.gain.value = 6; rumL.connect(lg); lg.connect(rum.frequency);
    rumG = ctx.createGain(); rumG.gain.value = 0;
    rum.connect(rumG); rumG.connect(master); rum.start(); rumL.start();
    // тревожный гул, когда хищник гонится
    dng = ctx.createOscillator(); dng.type = 'triangle'; dng.frequency.value = 55;
    var dl = ctx.createOscillator(); dl.frequency.value = 2.2; var dlg = ctx.createGain(); dlg.gain.value = 0.5;
    dngG = ctx.createGain(); dngG.gain.value = 0; var dngA = ctx.createGain(); dngA.gain.value = 0.5;
    dl.connect(dlg); dlg.connect(dngA.gain); dng.connect(dngA); dngA.connect(dngG); dngG.connect(master); dng.start(); dl.start();
    window.__dfSnd = { ctx: ctx, master: master };
  }

  function env(node, t, a, peak, d) {
    var gg = ctx.createGain(); gg.gain.setValueAtTime(0.0001, t);
    gg.gain.exponentialRampToValueAtTime(peak, t + a);
    gg.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
    node.connect(gg); gg.connect(master); return gg;
  }
  function bubble(t, low) {
    var o = ctx.createOscillator(), f0 = low ? 140 + Math.random() * 160 : 380 + Math.random() * 520;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * 2.3, t + 0.07);
    env(o, t, 0.006, low ? 0.07 : 0.045, 0.08); o.start(t); o.stop(t + 0.12);
  }
  function noiseHit(t, type, f, q, a, peak, d) {
    var s = ctx.createBufferSource(); s.buffer = nb;
    var fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    s.connect(fl); env(fl, t, a, peak, d); s.start(t, Math.random() * 3); s.stop(t + a + d + 0.05);
    return fl;
  }
  function splash(t) { noiseHit(t, 'highpass', 900, 0.5, 0.01, 0.35, 0.45); noiseHit(t + 0.05, 'bandpass', 400, 1, 0.02, 0.2, 0.3); }
  function breath(t) { var f = noiseHit(t + 0.25, 'bandpass', 1100, 0.8, 0.12, 0.18, 0.5); f.frequency.setValueAtTime(1300, t + 0.25); f.frequency.linearRampToValueAtTime(700, t + 0.85); }
  function creak(t) {
    var f = noiseHit(t, 'bandpass', 700 + Math.random() * 600, 18, 0.15, 0.22, 0.9);
    f.frequency.linearRampToValueAtTime(400 + Math.random() * 500, t + 1.0);
  }
  function whale(t) {
    var o = ctx.createOscillator(); o.type = 'sine';
    var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600;
    var v = ctx.createOscillator(), vg = ctx.createGain(); v.frequency.value = 5; vg.gain.value = 6; v.connect(vg); vg.connect(o.frequency);
    var b = 180 + Math.random() * 60;
    o.frequency.setValueAtTime(b, t); o.frequency.linearRampToValueAtTime(b * 1.7, t + 1.1); o.frequency.linearRampToValueAtTime(b * 1.25, t + 2.6);
    o.connect(f); env(f, t, 0.6, 0.09, 2.2); o.start(t); v.start(t); o.stop(t + 3); v.stop(t + 3);
  }

  function tick() {
    requestAnimationFrame(tick);
    if (!ctx) return;
    var S = st() || {}, M = S.M, d = S.diver, PX = S.PX || 40;
    var paused = S.paused, over = S.over, boss = S.boss;
    var anyModal = !!document.querySelector('.modal.on');
    var live = on && !document.hidden && M && d && !paused && !over && !anyModal;
    var under = live && (boss || d.y > 14);
    var t = ctx.currentTime;
    if (wasUnder && !under && live) { splash(t); breath(t); }          // вынырнул
    if (!wasUnder && under && wasLive && !boss) splash(t);            // нырнул
    wasUnder = under; wasLive = live;
    master.gain.setTargetAtTime(under ? 0.5 : 0, t, 0.25);
    if (!under) { rumG.gain.setTargetAtTime(0, t, 0.3); dngG.gain.setTargetAtTime(0, t, 0.2); return; }
    dngG.gain.setTargetAtTime(S.danger ? 0.22 : 0, t, S.danger ? 0.3 : 0.8);

    var depthM = boss ? 60 : d.y / PX, k = Math.min(1, depthM / 200);
    bedF.frequency.setTargetAtTime(420 - 300 * k, t, 0.5);           // глубже — глуше
    bedG.gain.setTargetAtTime(0.5 + 0.25 * k, t, 0.5);
    var id = M.id;
    rumG.gain.setTargetAtTime(id === 'm3' ? 0.12 : id === 'm4' ? 0.06 * k : 0, t, 0.6);

    var moving = Math.hypot(d.vx || 0, d.vy || 0) > 0.6;
    if (t > nextBreath) {                                              // выдох — пузыри
      for (var i = 0; i < 6; i++) bubble(t + i * 0.05 + Math.random() * 0.04, false);
      nextBreath = t + 3.2 + Math.random() * 1.2;
    }
    if (t > nextBub) { if (moving || id === 'm3') bubble(t, id === 'm3'); nextBub = t + (id === 'm3' ? 0.25 : 0.45) + Math.random() * 0.6; }
    if (id === 'm2' && t > nextCreak) { creak(t); nextCreak = t + 5 + Math.random() * 7; }   // лёд
    if ((id === 'm4' || (id === 'm1' && k > 0.5)) && t > nextWhale) { whale(t); nextWhale = t + 18 + Math.random() * 15; } // кит
  }

  function kick() {
    init(); if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
  }
  ['pointerdown', 'touchstart', 'keydown'].forEach(function (e) { document.addEventListener(e, kick, { capture: true, passive: true }); });
  document.addEventListener('visibilitychange', function () { if (!ctx) return; if (document.hidden) ctx.suspend(); else if (on) ctx.resume(); });

  // кнопка 🔊/🔇 в верхней панели
  function addBtn() {
    var h = document.querySelector('.hud2'); if (!h || document.getElementById('sndBtn')) return;
    var b = document.createElement('button'); b.id = 'sndBtn'; b.className = 'pill';
    b.style.cssText = 'pointer-events:auto;border:0;cursor:pointer;padding:0;width:34px;height:34px;font-size:16px;line-height:34px;text-align:center;flex:none';
    var st0 = document.createElement('style'); st0.textContent = '@media (max-width:420px){.hud2 .air{min-width:84px}.hud2 .pill{padding:6px 10px}}'; document.head.appendChild(st0);
    var kk = (function () { try { return localStorage.getItem('skills-lang') === 'kk'; } catch (e) { return false; } })();
    function draw() { b.textContent = on ? '🔊' : '🔇'; b.setAttribute('aria-label', on ? (kk ? 'Дыбысты өшіру' : 'Выключить звук') : (kk ? 'Дыбысты қосу' : 'Включить звук')); }
    b.onclick = function (e) { e.stopPropagation(); on = !on; try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (_) {} draw(); kick(); };
    draw(); h.appendChild(b);
  }
  addBtn(); requestAnimationFrame(tick);
})();
