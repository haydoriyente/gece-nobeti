// Özgün müzik ve efektler, tamamı tarayıcıda üretilir. Kaos arttıkça tempo ve katman artar.
const Ses = (() => {
  let ac, master, mus, noise, next = 0, step = 0, on = true, playing = false, chaos = 0;
  const f = n => 440 * 2 ** ((n - 69) / 12);
  function init() {
    if (ac) { if (ac.state !== 'running') ac.resume().catch(() => {}); return; }
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
    master = ac.createGain(); master.gain.value = on ? .7 : 0; const c = ac.createDynamicsCompressor(); master.connect(c); c.connect(ac.destination);
    mus = ac.createGain(); mus.gain.value = .42; mus.connect(master);
    noise = ac.createBuffer(1, ac.sampleRate * .5, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    next = ac.currentTime + .05; setInterval(tick, 40);
  }
  function tone(fr, t, len, type, vol, out, to) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(fr, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g); g.connect(out || master); o.start(t); o.stop(t + len + .02);
  }
  function hiss(t, len, vol, fr, out) { const s = ac.createBufferSource(), g = ac.createGain(), b = ac.createBiquadFilter(); s.buffer = noise; b.type = 'bandpass'; b.frequency.value = fr; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(b); b.connect(g); g.connect(out || master); s.start(t, Math.random() * .2, len + .02); }
  // 4 ölçü: parmak ucunda yürüyen bas + müzik kutusu ezgisi
  const bass = [45, 0, 52, 0, 48, 0, 52, 0, 41, 0, 48, 0, 45, 0, 48, 0, 38, 0, 45, 0, 41, 0, 45, 0, 40, 0, 47, 0, 44, 0, 40, 43];
  const mel = [76, 0, 0, 72, 0, 74, 76, 0, 0, 69, 0, 0, 72, 0, 71, 0, 74, 0, 0, 77, 0, 76, 74, 0, 71, 0, 68, 0, 71, 0, 0, 0, 81, 0, 0, 76, 0, 77, 76, 0, 0, 72, 0, 74, 72, 0, 69, 0, 74, 72, 74, 0, 77, 0, 74, 0, 76, 0, 75, 0, 76, 0, 0, 0];
  function tick() {
    if (!playing || ac.state !== 'running') { if (ac) next = ac.currentTime + .05; return; }
    if (next < ac.currentTime) next = ac.currentTime + .02;
    while (next < ac.currentTime + .15) {
      const s = step % 64, b = bass[s % 32], m = mel[s], hot = chaos > 55;
      if (b) { tone(f(b), next, .26, 'triangle', .5, mus); tone(f(b + 12), next, .09, 'square', .05, mus); }
      if (m) { tone(f(m), next, .5, 'sine', .26, mus); tone(f(m + 12), next, .22, 'sine', .09, mus); if (hot) tone(f(m - 12), next, .14, 'sawtooth', .06, mus); }
      if (s % 2 === 1) hiss(next, .05, .10, 7000, mus);
      if (s % 8 === 4) hiss(next, .11, hot ? .3 : .15, 1900, mus);
      if (hot && s % 4 === 0) tone(120, next, .13, 'sine', .5, mus, 45);
      next += 60 / (104 + chaos * .55) / 2; step++;
    }
  }
  const fx = {
    rage: t => { tone(90, t, .7, 'sawtooth', .22, null, 420); hiss(t, .7, .4, 1200); [0, .12, .24].forEach(d => tone(330, t + .5 + d, .1, 'square', .14)); }, shame: t => { tone(400, t, .5, 'sine', .25, null, 150); }, lunge: t => tone(260, t, .22, 'triangle', .3, null, 720), miss: t => { hiss(t, .18, .5, 500); tone(150, t, .22, 'sine', .4, null, 60); },
    thunder: t => { hiss(t, .5, .9, 160); hiss(t + .15, .48, .7, 300); tone(70, t, .8, 'sine', .4, null, 35); }, decoy: t => [0, .1, .2, .3].forEach((d, i) => tone([700, 880, 700, 1050][i], t + d, .09, 'triangle', .2)), dodge: t => tone(500, t, .14, 'sine', .22, null, 1000), giggle: t => [0, .09, .18, .27].forEach((d, i) => tone(1000 + (i % 2) * 180, t + d, .07, 'sine', .16)),
    calm: t => [72, 76, 79, 84].forEach((n, i) => tone(f(n), t + i * .07, .3, 'sine', .25)), wrong: t => { tone(220, t, .16, 'square', .1); tone(165, t + .14, .26, 'square', .1); },
    talk: t => [0, .09, .18].forEach((d, i) => tone(300 + i * 40, t + d, .08, 'triangle', .22)), throw: t => tone(300, t, .16, 'sine', .16, null, 800), hit: t => { hiss(t, .14, .5, 900); tone(190, t, .2, 'sine', .4, null, 70); },
    prank: t => { tone(520, t, .1, 'square', .1); tone(390, t + .1, .1, 'square', .1); tone(620, t + .2, .16, 'square', .1); }, fix: t => { tone(520, t, .1, 'triangle', .25); tone(780, t + .08, .16, 'triangle', .25); },
    med: t => [0, .2, .4].forEach(d => tone(988, t + d, .3, 'sine', .3)), swallow: t => tone(500, t, .16, 'sine', .3, null, 210), spit: t => { hiss(t, .1, .4, 2600); tone(700, t + .04, .12, 'sine', .2, null, 1100); },
    cry: t => [0, .3, .6].forEach((d, i) => { tone(640 - i * 40, t + d, .26, 'sawtooth', .07, null, 430); tone(660 - i * 40, t + d, .26, 'sine', .16, null, 440); }), ring: t => { for (let i = 0; i < 8; i++) tone(i % 2 ? 1180 : 940, t + i * .05, .06, 'square', .07); },
    sip: t => { hiss(t, .3, .25, 3500); tone(660, t + .3, .2, 'sine', .2); }, dash: t => hiss(t, .18, .2, 1500), tap: t => tone(700, t, .06, 'triangle', .2),
    win: t => [60, 64, 67, 72, 76, 79].forEach((n, i) => tone(f(n), t + i * .11, .5, 'triangle', .28)), lose: t => [67, 66, 65, 60].forEach((n, i) => tone(f(n), t + i * .22, .4, 'sawtooth', .1)),
  };
  document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume().catch(() => {}); });
  return { init, play(n) { if (ac && on && ac.state === 'running' && fx[n]) fx[n](ac.currentTime); }, music(v) { playing = v; }, set chaos(v) { chaos = v; }, toggle() { on = !on; if (ac) master.gain.value = on ? .7 : 0; return on; }, get on() { return on; } };
})();
