/* motor.js — arma las diapositivas desde window.NOVENA y maneja la navegacion.
 * Teclas: flechas / espacio / RePag-AvPag = navegar · Inicio / Fin · F = pantalla completa · H = ocultar controles. */
(function () {
  const V = document.documentElement.dataset.version;            // A | B | C
  const N = window.NOVENA, CFG = window.NOVENA_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const escenario = $('#escenario'), fondos = $('#fondos'), capaSlides = $('#slides');
  const LOGO = '<img class="logo" src="assets/logo/vatia-blanco.svg" alt="Vatia">';
  const FILETE = '<div class="filete"><i></i><b>✦</b><i></i></div>';
  const EQ = '<i class="eq"><b></b><b></b><b></b><b></b><b></b></i>';
  const sec = (id) => N.secciones.find((x) => x.id === id);

  const ESCENA = { 'todos-los-dias': 'oracion', 'virgen-maria': 'maria', 'san-jose': 'jose', 'dia-quinto': 'dia5', 'dia-sexto': 'dia6', 'nino-jesus': 'nino' };
  const FRASE = { 'todos-los-dias': 'Oración para todos los días', 'virgen-maria': 'Oración a la Santísima Virgen María', 'san-jose': 'Oración a San José',
    'dia-quinto': 'Consideración del quinto día', 'dia-sexto': 'Consideración del sexto día', 'nino-jesus': 'Oración al Niño Jesús' };
  // como se reparte cada seccion en diapositivas (indices de parrafos)
  const DIVISION = { 'dia-quinto': 'parrafo', 'dia-sexto': 'parrafo', 'nino-jesus': [[0, 1], [2]] };

  /* ---------- 1. lista de diapositivas ---------- */
  const lista = [{ tipo: 'portada', escena: 'portada' }];
  ['todos-los-dias', 'virgen-maria', 'san-jose', 'dia-quinto', 'dia-sexto'].forEach(agregarLectura);
  const gz = sec('gozos'), respGozos = [].concat(CFG.respuestaGozos || gz.cierre[1]);   // una o varias frases que se alternan
  gz.estrofas.forEach((e, i) => lista.push({ tipo: 'gozos', escena: 'gozos', versos: e, respuesta: respGozos[i % respGozos.length], parte: i, partes: gz.estrofas.length + 1 }));
  lista.push({ tipo: 'gozos final', escena: 'gozos', cierre: gz.cierre, parte: gz.estrofas.length, partes: gz.estrofas.length + 1 });
  agregarLectura('nino-jesus');
  if (CFG.despedida) lista.push({ tipo: 'despedida', escena: { A: 'gozos', B: 'gozos', C: 'portada' }[V], ...CFG.despedida });

  function agregarLectura(id) {
    const s = sec(id), d = DIVISION[id];
    const grupos = d === 'parrafo' ? s.parrafos.map((_, i) => [i]) : d || [s.parrafos.map((_, i) => i)];
    grupos.forEach((g, i) => lista.push({
      tipo: 'lectura', escena: ESCENA[id], titulo: FRASE[id], lector: s.lector, parrafos: g.map((j) => s.parrafos[j]),
      respuesta: i === grupos.length - 1 ? s.respuesta : null, cierre: i === grupos.length - 1 ? s.cierre : null, parte: i, partes: grupos.length,
    }));
  }

  /* ---------- 2. HTML de cada diapositiva ---------- */
  const puntos = (d) => d.partes > 1 ? `<div class="puntos">${Array.from({ length: d.partes }, (_, i) => `<i class="${i === d.parte ? 'on' : ''}"></i>`).join('')}</div>` : '';
  function html(d) {
    if (d.tipo === 'portada') {
      const r = N.portada.responsables;
      return `${LOGO}<div class="bloque"><div class="kicker rv">Navidad 2026</div>
        <h1 class="titulo rv">Novena de <em>Aguinaldos</em></h1><div class="rv">${FILETE}</div>
        <p class="resp rv"><span>${r[0]}</span><i>✦</i><span>${r[1]}</span></p></div>`;
    }
    if (d.tipo === 'despedida') {
      const dig = [...d.anio, '!'].map((c, i) => `<span class="dig" style="--n:${i}">${c}</span>`).join('');
      return `<div class="bloque"><p class="gracias rv">${d.lineas.map((l) => `<span>${l}</span>`).join('')}</p>
        <p class="firma rv">${d.firma}</p><p class="deseo rv">${d.deseo}</p>
        <div class="anio">${dig}${'<i class="chispa">✦</i>'.repeat(7)}</div></div>${LOGO}`;
    }
    if (d.tipo === 'lectura') {
      return `<header class="cab rv"><div class="kicker">Novena de Aguinaldos</div><h1 class="titulo">${d.titulo}</h1>${FILETE}
          ${CFG.mostrarLectores && d.lector ? `<div class="lector">Lee: ${d.lector}</div>` : ''}</header>
        <div class="panel rv"><div class="texto">${d.parrafos.map((p) => `<p>${p}</p>`).join('')}</div>
          ${d.respuesta ? `<div class="todos"><small>RESPUESTA DE TODOS</small><span>${d.respuesta}</span></div>` : ''}
          ${d.cierre ? `<div class="cierre">${d.cierre}</div>` : ''}${puntos(d)}</div>${LOGO}`;
    }
    if (d.tipo === 'gozos') {
      return `<header class="cab rv"><h1 class="titulo">Gozos</h1></header>
        <div class="panel rv"><span class="solista">ESTROFA</span><p>${d.versos.map((v) => `<span class="verso">${v}</span>`).join('')}</p></div>
        <div class="todos rv">${EQ}<small>TODOS</small><span><span class="verso">${d.respuesta}</span></span></div>${puntos(d)}${LOGO}`;
    }
    return `<header class="cab rv"><h1 class="titulo">Gozos</h1></header>
      <div class="todos rv">${EQ}<small>TODOS</small><span>${d.cierre.map((v) => `<span class="verso">${v}</span>`).join('')}</span></div>${puntos(d)}${LOGO}`;
  }
  escenario.classList.add('v' + V);
  if (/[?&]captura/.test(location.search)) document.body.classList.add('captura');   // foto fija para revision: sin fundidos ni entradas
  capaSlides.innerHTML = lista.map((d, i) => `<section class="slide ${d.tipo}" data-i="${i}" data-escena="${d.escena}">${html(d)}</section>`).join('');
  const slides = [...capaSlides.children];
  slides.forEach((s) => s.querySelectorAll('.rv').forEach((el, i) => el.style.setProperty('--i', i)));

  /* ---------- 3. fondos: un SVG animado por seccion ---------- */
  const escenas = {};
  [...new Set(lista.map((d) => d.escena))].forEach((e) => {
    // los id de degradados y filtros se hacen unicos por escena: si se repiten, el navegador usa los de un SVG oculto y no pinta
    const dibujo = window.ESCENAS[V](e).replace(/ id="([^"]+)"/g, ` id="$1-${e}"`).replace(/url\(#([^)]+)\)/g, `url(#$1-${e})`);
    fondos.insertAdjacentHTML('beforeend', `<svg class="escena" data-escena="${e}" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${dibujo}</svg>`);
    escenas[e] = fondos.lastElementChild;
  });

  /* ---------- 4. ajuste de texto: nunca se corta, nunca se sale ---------- */
  function ajustar() {
    const rango = document.createRange();
    slides.forEach((s) => {
      s.querySelectorAll('.titulo').forEach((el) => { el.style.fontSize = ''; });        // se parte de cero: el ajuste se repite al girar el celular
      s.querySelectorAll('.panel,.todos').forEach((el) => { el.style.removeProperty('--fs-verso'); el.style.removeProperty('--fs'); });
      const t = $('.cab .titulo', s);
      if (t) { const cs = getComputedStyle(t), max = parseFloat(cs.getPropertyValue('--titulo-max')) || 1200; let fs = parseFloat(cs.fontSize);
        const ancho = () => { rango.selectNodeContents(t); return rango.getBoundingClientRect().width / (escenario.getBoundingClientRect().width / W); };   // ancho real del texto
        while (ancho() > max && fs > 30) { fs -= 2; t.style.fontSize = fs + 'px'; } }
      const p = $('.panel', s);
      if (s.classList.contains('lectura')) {
        const cs = getComputedStyle(p), maxH = parseFloat(cs.getPropertyValue('--max-h')), min = parseFloat(cs.getPropertyValue('--fs-min')) || 28;
        let fs = parseFloat(cs.getPropertyValue('--fs-max')) || 40;
        p.style.setProperty('--fs', fs + 'px');
        while (p.offsetHeight > maxH && fs > min) { fs -= 1; p.style.setProperty('--fs', fs + 'px'); }
        s.dataset.fs = fs; s.dataset.desborda = p.offsetHeight > maxH ? 1 : 0;
      }
      s.querySelectorAll('.verso').forEach((v) => {            // los versos no se parten en dos lineas
        const caja = v.closest('.panel, .todos'), cs = getComputedStyle(caja); let fs = parseFloat(getComputedStyle(v).fontSize);
        const cabe = () => {                                      // el texto del verso queda dentro del area util (sin invadir el margen interior)
          rango.selectNodeContents(v); const r = rango.getBoundingClientRect(), c = caja.getBoundingClientRect(), k = c.width / caja.offsetWidth;
          return r.right <= c.right - parseFloat(cs.paddingRight) * k + 1 && r.left >= c.left + parseFloat(cs.paddingLeft) * k - 1;
        };
        const partido = () => { rango.selectNodeContents(v); const rs = [...rango.getClientRects()]; return rs.some((r) => Math.abs(r.top - rs[0].top) > 5); };     // en vertical se achica hasta 36 px; si aun no cabe, el verso sigue en otra linea con sangria
        while ((vertical ? partido() && fs > 36 : !cabe() && fs > 26)) { fs -= 1; caja.style.setProperty('--fs-verso', fs + 'px'); }
      });
    });
  }

  /* ---------- 5. navegacion ---------- */
  let actual = -1, escenaActual = null, W = 1920, H = 1080, vertical = null, lista_ok = false;
  const cont = $('#contador'), barra = $('#progreso i');
  function ir(n) {
    n = Math.max(0, Math.min(lista.length - 1, n));
    if (n === actual) return;
    const d = lista[n];
    slides.forEach((s, i) => s.classList.toggle('activa', i === n));
    if (d.escena !== escenaActual) {
      Object.entries(escenas).forEach(([k, el]) => {
        if (k === d.escena) { el.classList.remove('saliendo'); el.classList.add('activa'); }
        else if (el.classList.contains('activa')) { el.classList.remove('activa'); el.classList.add('saliendo'); setTimeout(() => el.classList.remove('saliendo'), 1500); }
      });
      escenaActual = d.escena;
      escenario.dataset.escena = d.escena;
    }
    if (window.PARTICULAS) window.PARTICULAS.intensidad(d.tipo === 'despedida' ? 2.6 : d.escena === 'gozos' ? 2.2 : d.escena === 'portada' ? 1.4 : 1);
    fondos.style.setProperty('--paso', d.partes > 1 ? d.parte - (d.partes - 1) / 2 : 0);   // leve paneo entre partes de una misma seccion
    actual = n;
    cont.textContent = (n + 1) + ' / ' + lista.length;
    barra.style.width = ((n + 1) / lista.length) * 100 + '%';
    try { history.replaceState(null, '', '#' + (n + 1)); } catch (e) { /* visores que no dejan tocar la direccion */ }
  }
  const sig = () => ir(actual + 1), ant = () => ir(actual - 1);
  function pantallaCompleta() { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); }
  function alternarControles() { document.body.classList.toggle('sin-controles'); }

  document.addEventListener('keydown', (e) => {
    const k = e.key;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); sig(); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); ant(); }
    else if (k === 'Home') ir(0);
    else if (k === 'End') ir(lista.length - 1);
    else if (k === 'f' || k === 'F') pantallaCompleta();
    else if (k === 'h' || k === 'H') alternarControles();
  });
  $('#btn-ant').onclick = ant; $('#btn-sig').onclick = sig; $('#btn-pc').onclick = pantallaCompleta; $('#btn-ocultar').onclick = alternarControles;
  capaSlides.addEventListener('click', (e) => {               // tocar o hacer clic: a la derecha avanza, en el tercio izquierdo retrocede
    const r = escenario.getBoundingClientRect(); ((e.clientX - r.left) / r.width < 0.33 ? ant : sig)();
  });
  let x0 = null;
  document.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) (dx < 0 ? sig : ant)(); x0 = null; });

  // los controles se desvanecen solos cuando el raton esta quieto
  let reposo;
  function despertar() { document.body.classList.remove('reposo'); clearTimeout(reposo); reposo = setTimeout(() => document.body.classList.add('reposo'), 2600); }
  document.addEventListener('mousemove', despertar); document.addEventListener('touchstart', despertar, { passive: true }); despertar();

  /* ---------- 6. escala 16:9 a cualquier pantalla ---------- */
  // En pantallas verticales (celular de pie) el lienzo pasa a 1080x1920: el texto ocupa el ancho y la ilustracion queda abajo.
  // Cada fondo se encuadra sobre su figura principal (FOCO = centro horizontal del encuadre, en unidades del dibujo).
  const FOCO = { A: { portada: 960, gozos: 960, _: 1554 }, B: { portada: 1330, _: 1420 }, C: { portada: 960, _: 1400 } }[V];
  function escalar() {
    const v = innerHeight > innerWidth * 1.15;
    if (v !== vertical) {
      vertical = v; W = v ? 1080 : 1920; H = v ? 1920 : 1080;
      escenario.classList.toggle('vertical', v); document.body.classList.toggle('vertical', v);
      escenario.style.width = W + 'px'; escenario.style.height = H + 'px';
      Object.entries(escenas).forEach(([e, el]) => {
        const cx = FOCO[e] === undefined ? FOCO._ : FOCO[e];
        el.setAttribute('viewBox', v ? `${Math.max(0, Math.min(1312.5, cx - 303.75))} 0 607.5 1080` : '0 0 1920 1080');
      });
      if (lista_ok) ajustar();
    }
    const k = Math.min(innerWidth / W, innerHeight / H);
    escenario.style.transform = `translate(-50%,-50%) scale(${k})`;
  }
  addEventListener('resize', escalar); escalar();

  /* ---------- 7. arranque ---------- */
  function arrancar() {
    ajustar(); lista_ok = true;
    if (window.iniciarParticulas) window.iniciarParticulas($('#particulas'), V);
    ir((parseInt(location.hash.slice(1), 10) || 1) - 1);
    document.body.classList.add('lista');
    if (/[?&]prueba/.test(location.search)) reporte();
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(arrancar);

  // autoverificacion (abrir con ?prueba): textos dentro del lienzo y de su panel
  function reporte() {
    const k = escenario.getBoundingClientRect().width / W, E = escenario.getBoundingClientRect(), fallas = [];
    slides.forEach((s, i) => {
      if (s.dataset.desborda === '1') fallas.push(`slide ${i + 1}: el panel supera el alto maximo`);
      s.querySelectorAll('.titulo,.panel,.todos,.resp,.logo,.cierre,.verso,.gracias,.firma,.deseo,.anio').forEach((el) => {
        const r = el.getBoundingClientRect(); if (!r.width) return;
        const x = (r.left - E.left) / k, y = (r.top - E.top) / k, x2 = (r.right - E.left) / k, y2 = (r.bottom - E.top) / k;
        if (x < 0 || y < 0 || x2 > W + 0.5 || y2 > H + 0.5) fallas.push(`slide ${i + 1}: ${el.className} fuera del lienzo (${Math.round(x)},${Math.round(y)})-(${Math.round(x2)},${Math.round(y2)})`);
      });
      const rg = document.createRange();
      s.querySelectorAll('.verso').forEach((v) => { rg.selectNodeContents(v); const rs = [...rg.getClientRects()]; if (!vertical && rs.some((r) => Math.abs(r.top - rs[0].top) > 5)) fallas.push(`slide ${i + 1}: verso partido`); });
    });
    const tam = slides.filter((s) => s.dataset.fs).map((s) => +s.dataset.fs);
    document.body.insertAdjacentHTML('beforeend', `<pre id="reporte">REPORTE ${V}${vertical ? ' vertical' : ''}: ${lista.length} diapositivas; cuerpo de lectura entre ${Math.min(...tam)} y ${Math.max(...tam)} px; fallas: ${fallas.length}\n${fallas.join('\n')}</pre>`);
  }
})();
