/* Página de Rowan 2.0: temas, cara, videos y demostraciones. Los datos están en datos.js y terminal.js. */
(() => {
  const {emociones: E, mundos: M} = window.ROWAN_WEB;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const angosto = matchMedia('(max-width: 820px)'), vertical = matchMedia('(max-width: 560px)');
  const raiz = document.documentElement;
  const alVer = (el, fn, o = {}) => new IntersectionObserver((es) => es.forEach((e) => fn(e.isIntersecting, e.target)), {threshold: .15, ...o}).observe(el);

  /* ---------- la cara: dos ojos que miran, parpadean y cambian de gesto */
  const NS = 'http://www.w3.org/2000/svg', caras = [];
  let mira = [0, 0], toque = -9e9;
  addEventListener('pointermove', (e) => { mira = [e.clientX, e.clientY]; toque = performance.now(); }, {passive: true});
  const s = Math.sin, GESTOS = {
    bounce: (t, a) => ({y: -8 * a * Math.abs(s(t * 4))}), hop: (t, a) => ({y: -7 * a * Math.abs(s(t * 5))}), laugh: (t, a) => ({y: 3 * a * s(t * 21), r: 2.5 * a * s(t * 5)}),
    shake: (t, a) => ({x: t % 2 < 1 ? 5 * a * s(t * 15) : 0}), tremble: (t, a) => ({x: 1.6 * a * s(t * 44), y: a * s(t * 37)}), nod: (t, a) => ({y: 5 * a * Math.max(0, s(t * 3.6))}),
    sway: (t, a) => ({x: 6 * a * s(t * 2), r: 5 * a * s(t * 2)}), groove: (t, a) => ({y: 5 * a * Math.abs(s(t * 5.8)), r: 6 * a * s(t * 2.9)}),
    pulse: (t, a) => ({k: 1 + .12 * a * Math.max(0, s(t * 5)) ** 3}), heartbeat: (t, a) => ({k: 1 + .14 * a * Math.max(0, s(t * 5.6)) ** 4}), swell: (t, a) => ({k: 1 + .1 * a * s(t * 2.2)}),
    float: (t, a) => ({y: -4 * a * s(t * 1.3)}), dart: (t, a) => ({x: 7 * a * [1, -1, .6, -1, 1, 0][Math.floor(t * 2.4) % 6]}), scan: (t, a) => ({x: 7 * a * s(t * 1.8)}), swirl: (t, a) => ({x: 4 * a * Math.cos(t * 5), y: 4 * a * s(t * 5)}),
    blinkslow: (t) => ({c: Math.max(0, s(t * 2.4)) ** 6}), doze: (t) => ({c: .5 + .4 * s(t * 1.2), y: 3 * s(t * 1.2)}), flutter: (t) => ({c: t % 2.4 < .7 ? Math.abs(s(t * 13)) : 0})
  };
  const nodo = (n, a, p) => { const x = document.createElementNS(NS, n); for (const k in a) x.setAttribute(k, a[k]); return p.appendChild(x); };
  class Cara {
    constructor(svg) {
      svg.setAttribute('viewBox', '-120 -60 240 120');
      this.svg = svg; this.g = nodo('g', {class: 'ojos', fill: 'currentColor'}, svg); this.ojos = [0, 1].map(() => nodo('path', {}, this.g)); this.fx = nodo('g', {}, this.g);
      this.p = E.reposo.p.map((o) => [...o]); this.x = this.y = 0; this.pest = 1.5 + Math.random() * 2; this.viva = true;
      this.pon('reposo'); caras.push(this); alVer(svg, (v) => { this.viva = v; });
      this.pinta(performance.now(), .016);
    }
    pon(id) {
      this.e = E[id] || E.reposo; this.desde = performance.now(); this.g.style.color = this.e.c || ''; this.fx.replaceChildren();
      this.drops = this.e.g.map((k) => { const n = k === 'gota' ? nodo('path', {d: 'M0-7C3-2 5 1 5 4A5 5 0 0 1-5 4C-5 1-3-2 0-7Z', fill: '#8fd3ff'}, this.fx) : nodo('text', {'text-anchor': 'middle', 'font-size': 24}, this.fx); if (k !== 'gota') n.textContent = k; return n; });
    }
    pinta(ahora, dt) {
      const t = (ahora - this.desde) / 1000, q = quieto ? 1 : 1 - Math.exp(-13 * dt), m = {x: 0, y: 0, r: 0, k: 1, c: 0};
      if (!quieto) for (const [n, a] of this.e.m) { const d = GESTOS[n]?.(t, a) || {}; for (const k in d) if (k === 'k') m.k *= d.k; else m[k] += d[k]; }
      let gx = 0, gy = 0;
      if (!quieto) {
        if (ahora - toque < 4000) { const b = this.svg.getBoundingClientRect(), dx = mira[0] - b.x - b.width / 2, dy = mira[1] - b.y - b.height / 2, l = Math.hypot(dx, dy) || 1, f = Math.min(1, l / 420); gx = 13 * f * dx / l; gy = 9 * f * dy / l; }
        else { gx = 9 * s(ahora / 1900) * (s(ahora / 5300) > 0 ? 1 : .2); gy = 3 * s(ahora / 2700); }
      }
      this.x += (gx - this.x) * q * .6; this.y += (gy - this.y) * q * .6;
      this.pest -= dt; if (this.pest < -.16) this.pest = 2 + Math.random() * 3.5;
      const cierra = quieto ? 0 : Math.max(m.c, this.pest < 0 ? s(-this.pest / .16 * Math.PI) : 0, t < .14 ? 1 - Math.abs(t - .07) / .07 : 0);
      let caja = [0, 0, 0];
      this.p.forEach((o, i) => {
        const fin = this.e.p[i]; let y0 = 1e9, y1 = -1e9, x1 = -1e9;
        for (let j = 0; j < o.length; j++) { o[j] += (fin[j] - o[j]) * q; if (j % 2) { if (o[j] < y0) y0 = o[j]; if (o[j] > y1) y1 = o[j]; } else if (o[j] > x1) x1 = o[j]; }
        const cy = (y0 + y1) / 2, sy = 1 - .92 * cierra; let d = '';
        for (let j = 0; j < o.length; j += 2) d += (j ? 'L' : 'M') + (o[j] + this.x).toFixed(1) + ' ' + (cy + (o[j + 1] - cy) * sy + this.y).toFixed(1);
        this.ojos[i].setAttribute('d', d + 'Z'); if (i) caja = [x1, y0, y1];
      });
      const u = 1 + (quieto ? 0 : .012 * s(ahora / 620));
      this.g.setAttribute('transform', `translate(${(this.e.x + m.x).toFixed(2)} ${(this.e.y + m.y).toFixed(2)}) rotate(${(this.e.r + m.r).toFixed(2)}) scale(${(m.k * u).toFixed(3)})`);
      this.drops.forEach((n, i) => {
        const gota = n.tagName === 'path', p = quieto ? .3 : (t / 1.9 + i * .43) % 1, lado = i % 2 ? -1 : 1;
        n.setAttribute('transform', gota ? `translate(${lado * (caja[0] - 8)} ${caja[2] - 4 + p * 26})` : `translate(${lado * (caja[0] + 15)} ${caja[1] + 4 - (quieto ? 0 : 3 * s(t * 3 + i))}) scale(${quieto ? 1 : 1 + .1 * s(t * 5 + i * 2)})`);
        n.setAttribute('opacity', gota ? 1 - p * p : 1);
      });
    }
  }
  $$('svg.cara').forEach((x) => { x.rostro = new Cara(x); });
  if (!quieto) { let antes = performance.now(); const ciclo = (n) => { const dt = Math.min(.06, (n - antes) / 1000); antes = n; for (const c of caras) if (c.viva) c.pinta(n, dt); requestAnimationFrame(ciclo); }; requestAnimationFrame(ciclo); }
  const portada = $('.saludo .cara').rostro;

  /* ---------- temas: cambian toda la página */
  const fondo = $('#fondo'), papel = $('#papel');
  const viste = (m) => {
    const v = {bg: m.bg, panel: m.panel, texto: m.texto, suave: m.suave, gris: m.gris, acento: m.acento, tinta: m.tinta};
    for (const k in v) raiz.style.setProperty('--' + k, v[k]);
    raiz.style.colorScheme = m.dia ? 'light' : 'dark'; $('meta[name="theme-color"]').content = m.bg;
    const f = `v2/mundos/${m.id}${angosto.matches ? '-v' : ''}`;
    fondo.poster = f + '.webp'; if (quieto) fondo.removeAttribute('src'); else { fondo.src = f + '.mp4'; fondo.play().catch(() => {}); }
    papel.src = `v2/mundos/${m.id}.webp`;
    $$('.mundo').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === m.id));
  };
  let actual = M[0];
  const elige = (m, e) => {
    if (m === actual) return; actual = m; try { localStorage.setItem('rowan-mundo', m.id); } catch {}
    portada.pon(m.dia ? 'loving' : 'excited'); clearTimeout(portada.t); portada.t = setTimeout(() => portada.pon('reposo'), 1900);
    if (quieto || !document.startViewTransition || document.hidden) return viste(m);
    const x = e?.clientX || innerWidth / 2, y = e?.clientY || innerHeight / 2, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    // si el navegador no arranca la animación enseguida, el tema cambia igual
    let puesto = false; const pon = () => { if (!puesto) { puesto = true; viste(m); } };
    const paso = document.startViewTransition(pon); setTimeout(() => { if (!puesto) { paso.skipTransition(); pon(); } }, 400);
    paso.ready.then(() => raiz.animate({clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`]}, {duration: 750, easing: 'cubic-bezier(.6,0,.15,1)', pseudoElement: '::view-transition-new(root)'})).catch(() => {});
  };
  $$('.mundos').forEach((caja) => M.forEach((m) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'mundo'; b.dataset.id = m.id;
    const i = new Image(480, 270); i.src = `v2/mundos/${m.id}-mini.webp`; i.alt = ''; if (!caja.closest('.portada')) i.loading = 'lazy'; const n = document.createElement('span'); n.textContent = m.n;
    b.append(i, n); b.addEventListener('click', (e) => elige(m, e)); caja.append(b);
  }));
  let guardado; try { guardado = localStorage.getItem('rowan-mundo'); } catch {}
  actual = M.find((m) => m.id === guardado) || M[0]; viste(actual);
  angosto.addEventListener('change', () => viste(actual));
  alVer($('.portada'), (v) => { if (quieto) return; if (v) fondo.play().catch(() => {}); else fondo.pause(); }, {threshold: 0});

  /* ---------- barra y muro */
  const barra = $('.barra'), muro = $('.muro'), muroImg = $('.muro img');
  const rueda = () => {
    barra.classList.toggle('baja', scrollY > 40);
    if (!quieto) { const b = muro.getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight) muroImg.style.transform = `translateY(${(-15 * Math.max(0, Math.min(1, 1 - b.bottom / (innerHeight + b.height)))).toFixed(2)}%)`; }
  };
  addEventListener('scroll', rueda, {passive: true}); rueda();

  /* ---------- videos: en el celular, la versión vertical */
  const cine = $('.cine'), video = $('.cine video'), darle = $('.darle'), cartelera = $$('.cartelera button');
  let cual = 'rowan-2';
  const carga = (id, ya) => {
    cual = id; const v = vertical.matches; cine.classList.toggle('vertical', v);
    video.poster = `v2/video/${id}${v ? '-v' : ''}.webp`; video.src = `v2/video/${id}${v ? '-v' : ''}.mp4`;
    cartelera.forEach((b) => b.setAttribute('aria-pressed', b.dataset.video === id));
    video.controls = Boolean(ya); darle.hidden = Boolean(ya); if (ya) video.play().catch(() => { video.controls = true; });
  };
  darle.addEventListener('click', () => carga(cual, true));
  cartelera.forEach((b) => b.addEventListener('click', () => { carga(b.dataset.video, true); cine.scrollIntoView({block: 'center', behavior: quieto ? 'auto' : 'smooth'}); }));
  $('#ver-video').addEventListener('click', (e) => { e.preventDefault(); $('#video').scrollIntoView({behavior: quieto ? 'auto' : 'smooth'}); carga('rowan-2', true); });
  vertical.addEventListener('change', () => { if (video.paused) carga(cual); });
  carga(cual);

  /* ---------- modos */
  const modos = $$('.modo'), menu = $$('.modos .capa img');
  const ponModo = (i) => { modos.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; }); menu.forEach((x, k) => x.classList.toggle('ya', k === i)); };
  modos.forEach((b, i) => {
    b.addEventListener('click', () => ponModo(i));
    b.addEventListener('keydown', (e) => { const d = {ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1}[e.key]; if (!d) return; e.preventDefault(); const n = (i + d + 3) % 3; ponModo(n); modos[n].focus(); });
  });

  /* ---------- el encargo avanza al bajar */
  const pasos = $$('.pasos li'), hojas = $$('.fijo img');
  pasos.forEach((p, i) => alVer(p, (v) => { if (!v) return; pasos.forEach((x, k) => x.classList.toggle('ya', k === i)); hojas.forEach((x, k) => x.classList.toggle('ya', k === i)); }, {threshold: 0, rootMargin: '-49% 0px -49% 0px'}));

  /* ---------- isla */
  const notch = $('.notch'), abre = (v) => notch.setAttribute('aria-expanded', v);
  notch.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') abre(true); });
  notch.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') abre(false); });
  let conDedo = false; notch.addEventListener('pointerdown', (e) => { conDedo = e.pointerType !== 'mouse'; });
  notch.addEventListener('click', (e) => { if (conDedo || e.detail === 0) abre(notch.getAttribute('aria-expanded') !== 'true'); });

  /* ---------- emociones */
  const actor = $('.escena .cara').rostro, lista = $('.nombres'), escena = $('.escena');
  let solo = true, turno = 0; const ids = Object.keys(E).filter((k) => k !== 'reposo');
  const siente = (id) => { actor.pon(id); escena.style.setProperty('--tono', E[id].c || 'var(--acento)'); $$('button', lista).forEach((b) => b.setAttribute('aria-pressed', b.dataset.e === id)); };
  ids.forEach((id) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.e = id; b.textContent = E[id].n; b.addEventListener('click', () => { solo = false; siente(id); }); lista.append(b); });
  siente(ids[0]);
  let sevenGestos = false; alVer(escena, (v) => { sevenGestos = v; });
  if (!quieto) setInterval(() => { if (solo && sevenGestos) siente(ids[turno = (turno + 1) % ids.length]); }, 2300);

  /* ---------- terminal */
  const pre = $('.consola pre'), T = window.ROWAN_TERMINAL, filas = Array.from({length: 27}, () => []);
  const lineas = filas.map(() => { const d = document.createElement('span'); pre.append(d, '\n'); return d; });
  let logo = 0; const inicio = T.map((c) => { c.forEach(([k, r]) => { filas[k] = r; }); return filas.some((r) => r.some((x) => x[0].includes('█▀▀'))); });
  const cuadro = (n) => {
    if (n === 0) lineas.forEach((l) => l.replaceChildren());
    T[n].forEach(([k, r]) => lineas[k].replaceChildren(...r.map(([t, c, b, neg]) => { const x = document.createElement('span'); x.textContent = t; x.style.color = '#' + c; if (b) x.style.background = '#' + b; if (neg) x.style.fontWeight = 600; return x; })));
    pre.classList.toggle('centrado', inicio[n]);
  };
  let paso = 0, reloj = 0;
  const anda = () => { cuadro(paso); const fin = paso === T.length - 1, espera = fin ? 5200 : paso === 0 ? 900 : inicio[paso] ? 90 : 430; paso = fin ? 0 : paso + 1; reloj = setTimeout(anda, espera); };
  if (quieto) T.forEach((_, n) => cuadro(n)); else { cuadro(0); alVer($('.consola'), (v) => { clearTimeout(reloj); if (v) anda(); }, {threshold: .3}); }

  /* ---------- celular */
  const fotos = $$('.telefono .capa img'); let foto = 0, veMovil = false; alVer($('.telefono'), (v) => { veMovil = v; });
  const revela = (n) => fotos.forEach((x, k) => x.classList.toggle('ya', k === n));
  revela(quieto ? 3 : 0); if (!quieto) setInterval(() => { if (veMovil) { foto = (foto + 1) % 4; revela(foto); $('.telefono .cara').rostro.pon(['reposo', 'happy', 'curious', 'winking'][foto]); } }, 2400);

  /* ---------- estadísticas de la página (las mismas de antes) */
  document.addEventListener('click', (e) => {
    if (typeof window.gtag !== 'function') return;
    const baja = e.target.closest('a[download]'), pub = e.target.closest('a[href*="/rowan-island-releases/releases"]');
    if (baja) window.gtag('event', 'download_installer', {file_name: baja.href.split('/').pop(), link_url: baja.href});
    else if (pub) window.gtag('event', 'click_github_releases', {link_url: pub.href});
    else if (e.target.closest('#ver-video, .darle')) window.gtag('event', 'view_presentation');
  });
})();
