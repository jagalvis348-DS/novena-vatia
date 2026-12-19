/* escenas.js — ilustraciones SVG animables de la Novena (componentes reutilizables).
 * Cada funcion devuelve una cadena SVG. Lienzo base: 1920 x 1080.
 * Todo es vectorial y local: no depende de Internet. */
(function () {
  const W = 1920, H = 1080;

  function rng(seed) {
    let s = seed % 2147483647; if (s <= 0) s += 2147483646;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  }
  const f = (n) => Math.round(n * 10) / 10;

  /* ---------- piezas basicas ---------- */
  function estrellas(n, seed, o = {}) {
    const r = rng(seed), { w = W, h = 720, color = '#fff', rmax = 2.2, cls = 'titila' } = o;
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = r() * w, y = Math.pow(r(), 1.4) * h, rad = 0.5 + Math.pow(r(), 3) * rmax, op = 0.35 + r() * 0.65;
      s += `<circle class="${cls}" style="animation-delay:${f(r() * 6)}s" cx="${f(x)}" cy="${f(y)}" r="${f(rad)}" fill="${color}" opacity="${f(op)}"/>`;
    }
    return s;
  }
  function puntas(cx, cy, R, r, n) {
    let d = '';
    for (let i = 0; i < n * 2; i++) {
      const a = (Math.PI * i) / n - Math.PI / 2, q = i % 2 ? r : R;
      d += (i ? 'L' : 'M') + f(cx + Math.cos(a) * q) + ',' + f(cy + Math.sin(a) * q);
    }
    return d + 'Z';
  }
  function colina(yBase, amp, seed, o = {}) {
    const r = rng(seed), a = 260 + r() * 260, b = 90 + r() * 120, p = r() * 9, q = r() * 9;
    const y = (x) => yBase + amp * (Math.sin(x / a + p) + 0.45 * Math.sin(x / b + q));
    let d = `M-20,${H + 20}L-20,${f(y(-20))}`;
    for (let x = 0; x <= W + 40; x += 40) d += `L${x},${f(y(x))}`;
    d += `L${W + 20},${H + 20}Z`;
    return { d, y, svg: `<path d="${d}" fill="${o.fill || '#000'}" ${o.attr || ''}/>` };
  }

  /* ---------- pesebre en silueta ---------- */
  function pesebre(x, y, k, fill, o = {}) {
    const luz = o.luz === false ? '' :
      `<circle cx="0" cy="-70" r="${o.rluz || 330}" fill="url(#${o.gradLuz || 'gLuzCalida'})"/>`;
    const establo = o.establo === false ? '' : `
      <path d="M-250,-196 L0,-318 L250,-196 L236,-178 L0,-292 L-236,-178Z"/>
      <rect x="-204" y="-190" width="13" height="190"/><rect x="191" y="-190" width="13" height="190"/>
      <rect x="-214" y="-196" width="428" height="10"/>
      <path d="M-198,-150 L-150,-190 L-140,-190 L-198,-136Z"/><path d="M198,-150 L150,-190 L140,-190 L198,-136Z"/>
      <rect x="-5" y="-296" width="10" height="106"/>`;
    return `<g transform="translate(${x},${y}) scale(${k})">${luz}<g fill="${fill}">${establo}
      <circle cx="-76" cy="-122" r="19"/>
      <path d="M-76,-146 C-112,-136 -122,-44 -130,0 L-28,0 C-28,-34 -34,-70 -48,-92 C-52,-122 -60,-142 -76,-146Z"/>
      <path d="M-52,-88 C-40,-84 -30,-76 -24,-66 L-30,-60 C-38,-68 -46,-74 -56,-76Z"/>
      <circle cx="92" cy="-170" r="19"/>
      <path d="M92,-193 C60,-178 56,-60 48,0 L132,0 C130,-60 124,-178 92,-193Z"/>
      <path d="M146,-232 q14,-16 24,0 q4,10 -6,16 l-4,-5 q5,-4 3,-9 q-6,-8 -12,2 L151,0 L144,0Z"/>
      <path d="M-36,0 L26,-44 L32,-38 L-28,0Z"/><path d="M36,0 L-26,-44 L-32,-38 L28,0Z"/>
      <path d="M-46,-46 Q0,-18 46,-46 L40,-58 Q0,-40 -40,-58Z"/>
    </g>
    <ellipse cx="2" cy="-62" rx="24" ry="9" fill="${o.nino || '#fff7df'}"/>
    <circle cx="-17" cy="-67" r="8.5" fill="${o.nino || '#fff7df'}"/>
    <circle class="pulso" cx="-6" cy="-64" r="70" fill="url(#gLuzCalida)" opacity=".7"/>
    </g>`;
  }

  /* ---------- reyes magos en silueta ---------- */
  function camello(x, y, k, fill, corona = true) {
    return `<g transform="translate(${x},${y}) scale(${k})" fill="${fill}">
      <ellipse cx="0" cy="-74" rx="50" ry="23"/>
      <path d="M-26,-90 Q-6,-128 18,-90Z"/>
      <path d="M36,-82 C54,-92 56,-126 66,-146 L80,-142 C72,-120 70,-84 46,-64Z"/>
      <path d="M62,-150 q18,-10 32,2 q4,8 -8,10 l-22,2Z"/>
      <path d="M-40,-62 l8,0 l-2,62 l-7,0Z M-22,-58 l8,0 l4,58 l-7,0Z M24,-58 l8,0 l-4,58 l-7,0Z M38,-62 l8,0 l2,62 l-7,0Z"/>
      <path d="M-48,-80 q-12,10 -8,34 l4,0 q-2,-20 8,-28Z"/>
      <path d="M-4,-108 C-22,-112 -20,-150 -4,-158 C12,-150 14,-112 -4,-108Z"/>
      <circle cx="-4" cy="-166" r="9"/>
      ${corona ? '<path d="M-13,-172 l3,-12 l6,7 l6,-7 l3,12Z"/>' : ''}
    </g>`;
  }
  function reyes(x, y, k, fill) {
    return camello(x, y, k, fill) + camello(x + 150 * k, y + 6 * k, k * 0.96, fill) + camello(x + 296 * k, y + 2 * k, k, fill);
  }

  /* ---------- Belen a lo lejos ---------- */
  function belen(x, y, k, fill, luz) {
    const r = rng(77); let s = '', cx = 0, vent = '';
    for (let i = 0; i < 13; i++) {
      const w = 26 + r() * 34, h = 26 + r() * 62;
      s += `<rect x="${f(cx)}" y="${f(-h)}" width="${f(w)}" height="${f(h + 30)}"/>`;
      if (r() > 0.55) s += `<path d="M${f(cx + 2)},${f(-h)} a${f(w / 2 - 2)},${f(w / 2.4)} 0 0 1 ${f(w - 4)},0Z"/>`;
      for (let j = 0; j < 2; j++) if (r() > 0.35)
        vent += `<rect class="titila" style="animation-delay:${f(r() * 5)}s" x="${f(cx + 6 + r() * (w - 14))}" y="${f(-h + 8 + r() * (h - 16))}" width="4" height="6" fill="${luz}"/>`;
      cx += w - 4;
    }
    return `<g transform="translate(${x},${y}) scale(${k})"><g fill="${fill}">${s}</g>${vent}</g>`;
  }

  /* ---------- palma de cera (guiño colombiano) ---------- */
  function palma(x, y, alto, fill, seed = 3) {
    const r = rng(seed), inc = (r() - 0.5) * 60, tx = x + inc, ty = y - alto;
    let s = `<path d="M${x},${y} Q${f(x + inc * 0.2)},${f(y - alto * 0.5)} ${f(tx)},${f(ty)}" stroke="${fill}" stroke-width="${f(alto / 34)}" fill="none"/>`;
    for (let i = 0; i < 11; i++) {
      const a = -Math.PI + (Math.PI * i) / 10 + (r() - 0.5) * 0.25, L = alto * (0.16 + r() * 0.07);
      const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.42;
      const mx = tx + Math.cos(a) * L * 0.6, my = ty + Math.sin(a) * L * 0.9 - L * 0.1;
      s += `<path d="M${f(tx)},${f(ty)} Q${f(mx)},${f(my)} ${f(ex)},${f(ey)}" stroke="${fill}" stroke-width="${f(alto / 55)}" fill="none" stroke-linecap="round"/>`;
    }
    return `<g class="mece" style="transform-origin:${x}px ${y}px">${s}</g>`;
  }

  /* ---------- musica ---------- */
  function pentagrama(y, amp, color, op = 0.5, notas = true) {
    let s = '';
    for (let i = 0; i < 5; i++) {
      let d = '';
      for (let x = -20; x <= W + 20; x += 30) d += (x < 0 ? 'M' : 'L') + x + ',' + f(y + i * 16 + Math.sin(x / 210 + 0.6) * amp + Math.sin(x / 90) * amp * 0.25);
      s += `<path d="${d}" fill="none" stroke="${color}" stroke-width="1.6" opacity="${op}"/>`;
    }
    if (notas) {
      const r = rng(41), g = ['♪', '♫', '♪', '♬', '♩'];
      for (let i = 0; i < 15; i++) {
        const x = 60 + i * 128 + r() * 40, yy = y + 32 + Math.sin(x / 210 + 0.6) * amp + r() * 34;
        s += `<text class="nota" style="animation-delay:${f(r() * 5)}s" x="${f(x)}" y="${f(yy)}" font-family="Segoe UI Symbol" font-size="${f(40 + r() * 34)}" fill="${color}" opacity="${f(0.55 + r() * 0.45)}">${g[i % 5]}</text>`;
      }
    }
    return s;
  }
  function campana(x, y, k, c1, c2, rot = 0) {
    return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${k})"><g class="campanea">
      <path d="M-34,0 C-34,-46 -24,-70 0,-76 C24,-70 34,-46 34,0 L44,12 L-44,12Z" fill="${c1}"/>
      <path d="M-34,0 C-34,-46 -24,-70 0,-76 C-12,-60 -18,-30 -18,12 L-44,12Z" fill="${c2}" opacity=".55"/>
      <circle cx="0" cy="20" r="9" fill="${c1}"/><circle cx="0" cy="-80" r="7" fill="none" stroke="${c1}" stroke-width="4"/>
    </g></g>`;
  }
  function chispas(n, seed, color, o = {}) {
    const r = rng(seed), { y0 = 0, h = H, rmax = 5 } = o; let s = '';
    for (let i = 0; i < n; i++)
      s += `<circle class="flota" style="animation-delay:${f(r() * 6)}s" cx="${f(r() * W)}" cy="${f(y0 + r() * h)}" r="${f(1 + r() * rmax)}" fill="${color}" opacity="${f(0.15 + r() * 0.55)}"/>`;
    return s;
  }


  /* ---------- Sagrada Familia en silueta, por partes ---------- */
  function sagrada(x, y, k, fill, o = {}) {
    const on = (n) => o[n] !== false;
    let s = `<g transform="translate(${x},${y}) scale(${k})">`;
    if (on('luz')) s += `<circle class="pulso" cx="0" cy="-70" r="${o.rluz || 330}" fill="url(#gLuzCalida)"/>`;
    s += `<g fill="${fill}">`;
    if (o.establo) s += `<path d="M-250,-196 L0,-318 L250,-196 L236,-178 L0,-292 L-236,-178Z"/>
      <rect x="-204" y="-190" width="13" height="190"/><rect x="191" y="-190" width="13" height="190"/>
      <rect x="-214" y="-196" width="428" height="10"/>
      <path d="M-198,-150 L-150,-190 L-140,-190 L-198,-136Z"/><path d="M198,-150 L150,-190 L140,-190 L198,-136Z"/>
      <rect x="-5" y="-296" width="10" height="106"/>`;
    if (on('maria')) s += `<circle cx="-76" cy="-122" r="19"/>
      <path d="M-76,-146 C-112,-136 -122,-44 -130,0 L-28,0 C-28,-34 -34,-70 -48,-92 C-52,-122 -60,-142 -76,-146Z"/>
      <path d="M-52,-88 C-40,-84 -30,-76 -24,-66 L-30,-60 C-38,-68 -46,-74 -56,-76Z"/>`;
    if (on('jose')) s += `<circle cx="92" cy="-170" r="19"/>
      <path d="M92,-193 C60,-178 56,-60 48,0 L132,0 C130,-60 124,-178 92,-193Z"/>
      <path d="M146,-232 q14,-16 24,0 q4,10 -6,16 l-4,-5 q5,-4 3,-9 q-6,-8 -12,2 L151,0 L144,0Z"/>`;
    if (on('cuna')) s += `<path d="M-36,0 L26,-44 L32,-38 L-28,0Z"/><path d="M36,0 L-26,-44 L-32,-38 L28,0Z"/>
      <path d="M-46,-46 Q0,-18 46,-46 L40,-58 Q0,-40 -40,-58Z"/>`;
    s += '</g>';
    if (on('cuna')) s += `<circle class="pulso" cx="-6" cy="-64" r="70" fill="url(#gLuzCalida)" opacity=".7"/>
      <ellipse cx="2" cy="-62" rx="24" ry="9" fill="${o.nino || '#fff7df'}"/><circle cx="-17" cy="-67" r="8.5" fill="${o.nino || '#fff7df'}"/>`;
    return s + '</g>';
  }
  function orante(x, y, k, mira = 1) {
    return `<g transform="translate(${x},${y}) scale(${k * mira},${k})">
      <circle cx="6" cy="-128" r="18"/>
      <path d="M6,-150 C-30,-138 -44,-50 -56,0 L52,0 C50,-30 44,-64 34,-84 C30,-120 22,-144 6,-150Z"/>
      <path d="M30,-92 C44,-90 56,-84 64,-76 L58,-68 C50,-74 40,-78 28,-78Z"/>
    </g>`;
  }
  /* camino a Belen: Maria sobre el burro y Jose adelante. c = colores {b, m, j, h} */
  function viaje(x, y, k, c) {
    return `<g transform="translate(${x},${y}) scale(${k})"><g class="camina">
      <g fill="${c.b}">
        <ellipse cx="0" cy="-62" rx="46" ry="22"/>
        <path d="M30,-70 C44,-84 50,-100 56,-112 L74,-104 C66,-90 60,-70 44,-50Z"/>
        <path d="M52,-118 q22,-8 38,10 q2,9 -9,10 l-25,-4Z"/>
        <path d="M58,-116 l-5,-28 l11,21Z M67,-114 l5,-28 l6,25Z"/>
        <path d="M-38,-50 l8,0 l-3,50 l-7,0Z M-22,-46 l8,0 l3,46 l-7,0Z M22,-46 l8,0 l-3,46 l-7,0Z M36,-50 l8,0 l3,50 l-7,0Z"/>
        <path d="M-44,-68 q-12,10 -9,32 l4,0 q-1,-18 8,-26Z"/>
      </g>
      <path d="M-4,-150 C-26,-142 -30,-100 -32,-76 L26,-76 C24,-100 20,-142 -4,-150Z" fill="${c.m}"/><circle cx="-4" cy="-158" r="11" fill="${c.h || c.m}"/>
      <path d="M118,-134 C98,-126 96,-40 90,0 L146,0 C144,-40 140,-126 118,-134Z" fill="${c.j}"/><circle cx="118" cy="-144" r="11" fill="${c.h || c.j}"/>
      <path d="M156,-176 L160,0 L154,0 L150,-176Z" fill="${c.j}"/>
    </g></g>`;
  }

  /* =====================================================================
   * VERSION A — Navidad elegante: interior del pesebre a la luz de las velas
   * ===================================================================== */
  function ramaPino(x, y, ang, L, o = {}) {
    const r = rng(o.seed || 5); let s = `<path d="M0,0 Q${L * 0.5},${-L * 0.12} ${L},0" stroke="#2f5d3f" stroke-width="5" fill="none"/>`;
    for (let i = 0; i < 46; i++) {
      const t = i / 45, px = L * t, py = -L * 0.24 * t * (1 - t), lado = i % 2 ? 1 : -1, n = 34 + r() * 26;
      s += `<path d="M${f(px)},${f(py)} l${f(n * 0.75)},${f(lado * n)}" stroke="${i % 3 ? '#2f6f4a' : '#3f8a5c'}" stroke-width="3" stroke-linecap="round"/>`;
    }
    for (let i = 0; i < 5; i++) {
      const t = 0.12 + i * 0.19, px = L * t, py = -L * 0.24 * t * (1 - t) + (i % 2 ? 30 : -26);
      s += `<circle class="${i % 2 ? '' : 'titila'}" style="animation-delay:${i * 0.7}s" cx="${f(px)}" cy="${f(py)}" r="${i % 2 ? 11 : 8}" fill="${i % 2 ? '#8c1f2e' : 'url(#gOro)'}"/><circle cx="${f(px - 3)}" cy="${f(py - 3)}" r="2.6" fill="#fff" opacity=".6"/>`;
    }
    return `<g transform="translate(${x},${y}) rotate(${ang})"><g class="brisa">${s}</g></g>`;
  }
  function vela(x, y, alto) {
    return `<g transform="translate(${x},${y})">
      <circle class="parpadea" style="animation-delay:${(x % 9) / 7}s" cx="0" cy="${-alto - 30}" r="120" fill="url(#gLuzCalida)"/>
      <rect x="-16" y="${-alto}" width="32" height="${alto}" rx="5" fill="#efe2c2"/><rect x="-16" y="${-alto}" width="12" height="${alto}" rx="5" fill="#fff" opacity=".35"/>
      <rect x="-26" y="-6" width="52" height="10" rx="4" fill="url(#gOro)"/>
      <g class="llama" style="animation-delay:${(x % 7) / 5}s">
        <path d="M0,${-alto - 4} C-12,${-alto - 22} -4,${-alto - 40} 0,${-alto - 56} C4,${-alto - 40} 12,${-alto - 22} 0,${-alto - 4}Z" fill="#ffd77a"/>
        <path d="M0,${-alto - 6} C-5,${-alto - 16} -2,${-alto - 26} 0,${-alto - 34} C2,${-alto - 26} 5,${-alto - 16} 0,${-alto - 6}Z" fill="#fff6d8"/>
      </g>
    </g>`;
  }
  function nicho(x, y, k, escena) {
    const oro = 'url(#gOro)', st = `<path class="pulso" d="${puntas(0, -486, 40, 7, 4)}" fill="#fff3c4"/>`;
    const haz = `<path class="hazluz" d="M-90,-30 L0,-486 L90,-30Z" fill="#f6e3a6" opacity=".14"/>`;
    const suelo = `<path d="M-260,0 V-58 Q-120,-92 0,-68 Q150,-40 260,-78 V0Z" fill="#190906"/>`;
    const solo = { establo: false, luz: false };
    let c = haz + st + suelo;
    if (escena === 'maria') c += `<circle class="pulso" cx="2" cy="-252" r="64" fill="none" stroke="${oro}" stroke-width="4"/>` + sagrada(150, -14, 1.95, oro, { ...solo, jose: false, cuna: false });
    else if (escena === 'jose') c += `<circle class="pulso" cx="6" cy="-303" r="58" fill="none" stroke="${oro}" stroke-width="4"/>` + sagrada(-150, -14, 1.7, oro, { ...solo, maria: false, cuna: false });
    else if (escena === 'dia5') c += sagrada(-6, -14, 1.3, oro, { ...solo, cuna: false });
    else if (escena === 'dia6') c += belen(40, -84, 0.46, '#2a120c', '#ffd58a') + viaje(-70, -50, 1.5, { b: oro, m: oro, j: oro });
    else if (escena === 'nino') c += sagrada(0, -22, 2.7, oro, { establo: false, maria: false, jose: false, rluz: 110, nino: '#fffbea' });
    else c += sagrada(0, -14, 1.08, oro, { establo: false, rluz: 240, nino: '#fffbea' });
    return `<g class="nicho" transform="translate(${x},${y}) scale(${k})">
      <path d="M-250,0 V-330 A250,250 0 0 1 250,-330 V0Z" fill="url(#gNichoA)"/>
      <g clip-path="url(#arcoA)"><g transform="translate(-250,-580)">${estrellas(46, 9, { w: 500, h: 320, color: '#f6e3a6', rmax: 1.8 })}</g>${c}</g>
      <path d="M-250,0 V-330 A250,250 0 0 1 250,-330 V0Z" fill="none" stroke="${oro}" stroke-width="5"/>
      <path d="M-268,10 V-330 A268,268 0 0 1 268,-330 V10Z" fill="none" stroke="${oro}" stroke-width="1.6" opacity=".6"/>
      <rect x="-290" y="0" width="580" height="14" fill="${oro}"/>
    </g>`;
  }
  function fondoA(escena) {
    const portada = escena === 'portada', gozos = escena === 'gozos', lectura = !portada && !gozos;
    const suelo = portada ? 668 : 930, borde = 'stroke="#c9974a" stroke-width="1.6" stroke-opacity=".75"';
    const sil = '#150705" ' + borde + ' data-x="';
    let s = `<defs>
      <radialGradient id="gFondoA2" cx="50%" cy="${portada ? 46 : 38}%" r="80%"><stop offset="0" stop-color="#8a3a1c"/><stop offset=".3" stop-color="#5a1c16"/><stop offset=".65" stop-color="#2a0b0f"/><stop offset="1" stop-color="#0c0304"/></radialGradient>
      <linearGradient id="gOro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e3a6"/><stop offset=".5" stop-color="#d4a94f"/><stop offset="1" stop-color="#f0d488"/></linearGradient>
      <radialGradient id="gLuzCalida"><stop offset="0" stop-color="#ffd98a" stop-opacity=".8"/><stop offset=".4" stop-color="#ffb347" stop-opacity=".26"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
      <linearGradient id="gHazA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3cf" stop-opacity=".85"/><stop offset=".55" stop-color="#ffd58a" stop-opacity=".28"/><stop offset="1" stop-color="#ffd58a" stop-opacity="0"/></linearGradient>
      <linearGradient id="gMadera" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1b0b07"/><stop offset=".5" stop-color="#3a1c10"/><stop offset="1" stop-color="#170906"/></linearGradient>
      <linearGradient id="gMaderaH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f2012"/><stop offset="1" stop-color="#170906"/></linearGradient>
      <linearGradient id="gSuelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1710"/><stop offset="1" stop-color="#0a0303"/></linearGradient>
      <linearGradient id="gNichoA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d0a10"/><stop offset="1" stop-color="#6a2a18"/></linearGradient>
      <clipPath id="arcoA"><path d="M-250,0 V-330 A250,250 0 0 1 250,-330 V0Z"/></clipPath>
      <filter id="fBlurA" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#gFondoA2)"/>
    <path class="hazluz" d="M905,0 L1015,0 L${portada ? 1330 : 1500},${suelo + 40} L${portada ? 590 : 420},${suelo + 40}Z" fill="url(#gHazA)" filter="url(#fBlurA)" opacity="${portada ? 1 : 0.5}"/>
    <path class="hazluz" style="animation-delay:-3s" d="M948,0 L972,0 L1040,${suelo - 200} L880,${suelo - 200}Z" fill="url(#gHazA)" filter="url(#fBlurA)" opacity=".8"/>
    <path d="M-20,${suelo + 30} Q960,${suelo - 40} ${W + 20},${suelo + 30} V${H + 20} H-20Z" fill="url(#gSuelo)"/>`;
    if (portada) {
      s += `<g fill="#150705" ${borde}>${orante(545, 690, 1.35)}${orante(400, 706, 1.2)}${orante(1375, 690, 1.35, -1)}${orante(1520, 706, 1.2, -1)}</g>`
        + sagrada(960, 684, 1.62, sil, { rluz: 300, nino: '#fffbea' });
    }
    s += `<g stroke="#6b4024" stroke-width="2">
      ${portada ? '<path d="M960,-70 L70,250 L70,330 L960,20 L1850,330 L1850,250Z" fill="url(#gMaderaH)"/>' : ''}
      <rect x="60" y="40" width="74" height="${H}" fill="url(#gMadera)"/><rect x="${W - 134}" y="40" width="74" height="${H}" fill="url(#gMadera)"/>
      <rect x="-10" y="40" width="${W + 20}" height="62" fill="url(#gMaderaH)"/>
      <path d="M134,330 L360,102 L420,102 L134,400Z" fill="url(#gMaderaH)"/><path d="M${W - 134},330 L${W - 360},102 L${W - 420},102 L${W - 134},400Z" fill="url(#gMaderaH)"/>
    </g>`;
    const lr = portada ? 360 : gozos ? 230 : 190;
    s += ramaPino(150, 122, 5, lr, { seed: 5 }) + ramaPino(W - 150, 122, 175, lr, { seed: 8 });
    s += `<circle class="pulso" cx="960" cy="70" r="150" fill="url(#gLuzCalida)"/><path class="destella" d="${puntas(960, 70, 64, 7, 4)}" fill="#fff6d8"/><path d="${puntas(960, 70, 30, 6, 4)}" fill="#fff" transform="rotate(45 960 70)" opacity=".85"/>`;
    const vy = 1010, h1 = portada ? 150 : 230, h2 = portada ? 100 : 150;
    s += vela(196, vy, h1) + vela(262, vy, h2);
    if (lectura) {
      s += nicho(1622, 800, 0.58, escena) + vela(1560, vy, 96) + vela(1622, vy, 140) + vela(1684, vy, 72);
    } else {
      s += vela(W - 196, vy, h1) + vela(W - 262, vy, h2) + vela(330, vy, portada ? 64 : 95) + vela(W - 330, vy, portada ? 64 : 95);
    }
    if (gozos) {
      s += campana(905, 232, 1.05, 'url(#gOro)', '#fff', -14) + campana(1015, 238, 1.05, 'url(#gOro)', '#fff', 14)
        + `<path d="M960,150 q-60,-34 -94,8 q42,26 94,-8Z M960,150 q60,-34 94,8 q-42,26 -94,-8Z" fill="#a32738"/><circle cx="960" cy="152" r="12" fill="#c23a4c"/>`
        + `<g class="onda">${pentagrama(905, 12, '#e7c877', 0.5)}</g>`;
    }
    return s;
  }

  /* =====================================================================
   * VERSION B — Navidad cinematografica (noche azul, luz volumetrica, capas)
   * ===================================================================== */
  function fondoB(escena) {
    const portada = escena === 'portada', dorado = escena === 'gozos';
    const sx = portada ? 1330 : 1480, sy = portada ? 200 : 170;
    const lejos = colina(650, 40, 21, { fill: '#173a6b' });
    const media = colina(730, 46, 34, { fill: '#0e2850' });
    const cerca = colina(840, 30, 58, { fill: '#071a38' });
    const frente = colina(960, 26, 90, { fill: '#030b1a' });
    const yp = cerca.y(sx) + 14, N = '#030b1a';
    let sujeto;
    if (escena === 'maria') sujeto = sagrada(sx + 110, yp, 1.5, N, { jose: false, cuna: false, rluz: 250 });
    else if (escena === 'jose') sujeto = sagrada(sx - 120, yp, 1.45, N, { maria: false, cuna: false, rluz: 250 });
    else if (escena === 'dia5') sujeto = sagrada(sx, yp, 1.15, N, { cuna: false, rluz: 300 });
    else if (escena === 'dia6') sujeto = `<circle class="pulso" cx="${sx}" cy="${yp - 80}" r="260" fill="url(#gLuzCalida)" opacity=".55"/>` + viaje(sx - 90, yp + 2, 1.5, { b: N, m: N, j: N });
    else if (escena === 'nino') sujeto = `<g fill="${N}">${orante(sx + 292, yp + 10, 0.8, -1)}${orante(sx + 372, yp + 16, 0.72, -1)}</g>` + sagrada(sx, yp, 0.98, N, { establo: true, rluz: 420 });
    else sujeto = sagrada(sx, yp, 0.92, N, { establo: true, rluz: 360 });
    let s = `<defs>
      <linearGradient id="gCieloB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#030816"/><stop offset=".45" stop-color="#0b2552"/><stop offset=".72" stop-color="#2a5f9a"/><stop offset=".86" stop-color="${dorado ? '#c99a5a' : '#6fa3cf'}"/></linearGradient>
      <radialGradient id="gLuzCalida"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".95"/><stop offset=".35" stop-color="#ffb347" stop-opacity=".38"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
      <radialGradient id="gEstrella"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".25" stop-color="#cfe6ff" stop-opacity=".55"/><stop offset="1" stop-color="#8fc0ff" stop-opacity="0"/></radialGradient>
      <linearGradient id="gHaz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".6" stop-color="#ffe9b8" stop-opacity=".22"/><stop offset="1" stop-color="#ffd58a" stop-opacity=".04"/></linearGradient>
      <linearGradient id="gNiebla" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc4ea" stop-opacity="0"/><stop offset=".5" stop-color="#9cc4ea" stop-opacity=".30"/><stop offset="1" stop-color="#9cc4ea" stop-opacity="0"/></linearGradient>
      <linearGradient id="gVelo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#020611" stop-opacity=".92"/><stop offset=".55" stop-color="#020611" stop-opacity=".55"/><stop offset="1" stop-color="#020611" stop-opacity="0"/></linearGradient>
      <linearGradient id="gFugaz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>
      <filter id="fBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
      <filter id="fBlur2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
    </defs>
    <rect x="-60" width="${W + 120}" height="${H}" fill="url(#gCieloB)"/>
    <ellipse cx="760" cy="250" rx="1100" ry="120" fill="#7fb0e6" opacity=".10" filter="url(#fBlur)" transform="rotate(-16 760 250)"/>
    <g class="deriva">${estrellas(340, 15, { w: W + 160, h: 640 })}</g>
    <g class="fugaz"><rect x="0" y="0" width="230" height="2.4" rx="1.2" fill="url(#gFugaz)"/></g>
    <g class="capa" style="--d:3">
      <path class="hazluz" d="M${sx - 7},${sy} L${sx + 7},${sy} L${sx + 190},${yp} L${sx - 190},${yp}Z" fill="url(#gHaz)" filter="url(#fBlur)"/>
      <path class="hazluz" style="animation-delay:-4s" d="M${sx - 2},${sy} L${sx + 2},${sy} L${sx + 26},${yp - 120} L${sx - 26},${yp - 120}Z" fill="url(#gHaz)" filter="url(#fBlur2)"/>
      <circle class="pulso" cx="${sx}" cy="${sy}" r="150" fill="url(#gEstrella)"/>
      <path class="destella" d="${puntas(sx, sy, 120, 5, 4)}" fill="#fff"/>
      <path d="${puntas(sx, sy, 44, 6, 4)}" fill="#fff" transform="rotate(45 ${sx} ${sy})" opacity=".85"/>
    </g>
    <g class="capa" style="--d:5">${lejos.svg}${belen(sx + 190, lejos.y(sx + 300) + 6, 0.8, '#102c55', '#ffd58a')}</g>
    <rect class="niebla" x="-200" y="610" width="${W + 400}" height="150" fill="url(#gNiebla)"/>
    <g class="capa" style="--d:8">${media.svg}
      ${reyes(portada ? 190 : 250, media.y(400) + 8, portada ? 0.9 : 0.74, '#06142c')}
      ${palma(1140, media.y(1140) + 10, 230, '#081c3c', 4)}${palma(1195, media.y(1195) + 10, 170, '#081c3c', 9)}</g>
    <rect class="niebla" style="animation-delay:-14s" x="-200" y="700" width="${W + 400}" height="170" fill="url(#gNiebla)" opacity=".7"/>
    <g class="capa" style="--d:11">${cerca.svg}${sujeto}</g>
    <g class="capa" style="--d:14">${frente.svg}${palma(1790, frente.y(1790) + 20, 420, '#030b1a', 13)}${palma(1870, frente.y(1870) + 20, 300, '#030b1a', 17)}</g>`;
    if (dorado) s += `<g class="onda">${pentagrama(945, 20, '#ffd98a', 0.45)}</g>`;
    s += portada ? `<rect x="-60" width="1160" height="${H}" fill="url(#gVelo)" opacity=".45"/>` : `<rect x="-60" width="1560" height="${H}" fill="url(#gVelo)"/>`;
    return s;
  }

  /* =====================================================================
   * VERSION C — Navidad magica y artistica (papel recortado, color)
   * ===================================================================== */
  function oveja(x, y, k, mira = 1, anda = null) {
    const cuerpo = `<g transform="translate(${x},${y}) scale(${k * mira},${k})">
      <rect class="pata" x="-22" y="-14" width="7" height="24" rx="3" fill="#3b2a4a"/><rect class="pata pata2" x="12" y="-14" width="7" height="24" rx="3" fill="#3b2a4a"/>
      <g fill="#fff8ee"><circle cx="-18" cy="-34" r="17"/><circle cx="2" cy="-42" r="19"/><circle cx="20" cy="-32" r="16"/><circle cx="-2" cy="-24" r="20"/></g>
      <g class="cabecea"><ellipse cx="34" cy="-40" rx="13" ry="15" fill="#3b2a4a"/><ellipse cx="24" cy="-52" rx="6" ry="4" fill="#3b2a4a" transform="rotate(-30 24 -52)"/>
      <circle cx="38" cy="-43" r="2" fill="#fff"/></g>
    </g>`;
    if (!anda) return `<g class="oveja quieta">${cuerpo}</g>`;
    return `<g class="oveja entra" style="--desde:${anda.desde}px;--dur:${anda.dur}s;--espera:${anda.espera || 0}s;--n:${Math.round(anda.dur / 0.42)}"><g class="trote">${cuerpo}</g></g>`;
  }
  function familiaC(x, y, k, o = {}) {
    const on = (n) => o[n] !== false, cara = '#f6c9a4', mej = '#f08a80';
    let s = `<g transform="translate(${x},${y}) scale(${k})"><ellipse cx="0" cy="6" rx="${o.sombra || 330}" ry="22" fill="#1a1140" opacity=".28"/>`;
    if (on('jose')) s += `<g transform="translate(${o.dxJose || 0},0)">
      <circle class="pulso" cx="120" cy="-250" r="64" fill="none" stroke="#ffcf5a" stroke-width="7"/>
      <path d="M120,-296 C40,-270 40,-80 28,0 L214,0 C204,-80 200,-270 120,-296Z" fill="#b5432f"/>
      <path d="M120,-296 C70,-280 60,-150 56,0 L98,0 C100,-110 104,-230 120,-296Z" fill="#8f2f22" opacity=".6"/>
      <path d="M92,-190 C110,-120 130,-120 150,-190 L150,-60 Q120,-30 92,-60Z" fill="#f3e6cf"/>
      <circle cx="120" cy="-246" r="44" fill="${cara}"/>
      <path d="M76,-254 C74,-304 166,-304 164,-254 C150,-276 92,-276 76,-254Z" fill="#6b3d22"/>
      <path d="M80,-238 C82,-176 158,-176 160,-238 C148,-214 92,-214 80,-238Z" fill="#6b3d22"/>
      <path d="M100,-250 q7,-7 14,0 M128,-250 q7,-7 14,0" stroke="#3b2414" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="94" cy="-236" r="8" fill="${mej}" opacity=".6"/><circle cx="148" cy="-236" r="8" fill="${mej}" opacity=".6"/>
      <path d="M236,-330 q24,-26 42,0 q6,18 -12,26 M240,-326 L240,0" stroke="#8a5a2b" stroke-width="11" fill="none" stroke-linecap="round"/></g>`;
    if (on('maria')) s += `<g transform="translate(${o.dxMaria || 0},0)">
      <circle class="pulso" cx="-120" cy="-214" r="62" fill="none" stroke="#ffcf5a" stroke-width="7"/>
      <path d="M-120,-268 C-200,-250 -214,-80 -226,0 L-22,0 C-30,-80 -44,-250 -120,-268Z" fill="#7fc4dd"/>
      <path d="M-120,-268 C-170,-250 -176,-120 -180,0 L-140,0 C-140,-110 -134,-210 -120,-268Z" fill="#fff" opacity=".28"/>
      <path d="M-150,-160 C-136,-110 -104,-110 -90,-160 L-84,0 L-156,0Z" fill="#fdf6e9"/>
      <circle cx="-120" cy="-210" r="42" fill="${cara}"/>
      <path d="M-164,-206 C-170,-270 -70,-270 -76,-206 C-88,-246 -152,-246 -164,-206Z" fill="#5a3320"/>
      <path d="M-140,-212 q7,6 14,0 M-112,-212 q7,6 14,0" stroke="#3b2414" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <path d="M-128,-192 q8,7 16,0" stroke="#b5432f" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="-148" cy="-198" r="8" fill="${mej}" opacity=".7"/><circle cx="-92" cy="-198" r="8" fill="${mej}" opacity=".7"/></g>`;
    if (on('nino')) s += `<g transform="scale(${o.kNino || 1})">
      <path d="M-64,0 L40,-70 L52,-60 L-48,0Z M64,0 L-40,-70 L-52,-60 L48,0Z" fill="#8a5a2b"/>
      <path d="M-92,-74 L-70,-106 L-58,-76 L-40,-112 L-24,-78 L0,-116 L22,-78 L40,-112 L58,-76 L72,-106 L92,-74 Q0,-10 -92,-74Z" fill="#ffc94d"/>
      <path d="M-78,-70 Q0,-26 78,-70 L70,-84 Q0,-50 -70,-84Z" fill="#e0a52c"/>
      <ellipse cx="6" cy="-92" rx="46" ry="20" fill="#fffaf0"/>
      <circle cx="-30" cy="-100" r="20" fill="${cara}"/>
      <path d="M-38,-102 q4,4 8,0 M-28,-102 q4,4 8,0" stroke="#3b2414" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <circle class="pulso" cx="-30" cy="-100" r="31" fill="none" stroke="#ffcf5a" stroke-width="5"/></g>`;
    return s + (o.ovejas || '') + '</g>';
  }
  function colgante(x, largo, tipo, color, k = 1) {
    let obj;
    if (tipo === 'estrella') obj = `<path class="gira-lento" d="${puntas(0, 0, 30 * k, 13 * k, 5)}" fill="${color}"/>`;
    else if (tipo === 'bola') obj = `<circle r="${26 * k}" fill="${color}"/><circle cx="${-8 * k}" cy="${-8 * k}" r="${7 * k}" fill="#fff" opacity=".45"/><rect x="${-6 * k}" y="${-33 * k}" width="${12 * k}" height="${9 * k}" fill="#ffcf5a"/>`;
    else obj = `<circle class="parpadea" r="${54 * k}" fill="url(#gLuzCalida)"/><path d="M${-20 * k},${-24 * k} h${40 * k} l${6 * k},${44 * k} h${-52 * k}Z" fill="${color}"/><path class="parpadea" d="M${-12 * k},${-16 * k} h${24 * k} l${4 * k},${28 * k} h${-32 * k}Z" fill="#fff3b8"/><path d="M${-24 * k},${-24 * k} h${48 * k} l${-24 * k},${-18 * k}Z" fill="${color}"/>`;
    return `<g class="pendulo" style="transform-origin:${x}px 0px;animation-delay:${-(x % 7) / 1.3}s;animation-duration:${4.6 + (x % 5) * 0.5}s"><path d="M${x},-20 V${largo}" stroke="#ffe9c4" stroke-width="2" opacity=".7"/><g transform="translate(${x},${largo})">${obj}</g></g>`;
  }
  function guirnalda(y, caida) {
    const col = ['#ff6b5a', '#ffc94d', '#BBE437', '#6fd3e8', '#ff8fb8']; let s = '', d = '';
    const pts = [];
    for (let i = 0; i <= 36; i++) {
      const x = -30 + ((W + 60) * i) / 36, ph = (i % 12) / 12, yy = y + Math.sin(ph * Math.PI) * caida;
      pts.push([x, yy]); d += (i ? 'L' : 'M') + f(x) + ',' + f(yy);
    }
    s += `<path d="${d}" fill="none" stroke="#1a1140" stroke-width="4" stroke-linejoin="round"/>`;
    pts.forEach(([x, yy], i) => { if (i % 12 && i !== 36) s += `<circle class="bombillo" style="animation-delay:${(i % 5) * 0.45}s" cx="${f(x)}" cy="${f(yy + 16)}" r="26" fill="${col[i % 5]}" opacity=".18"/><circle cx="${f(x)}" cy="${f(yy + 16)}" r="11" fill="${col[i % 5]}"/>`; });
    return s;
  }
  function fondoC(escena) {
    const portada = escena === 'portada';
    const p1 = colina(640, 44, 12, { fill: '#5b3a9e', attr: 'filter="url(#fPapel)"' });
    const p2 = colina(730, 50, 27, { fill: '#2f7f8f', attr: 'filter="url(#fPapel)"' });
    const p3 = colina(830, 34, 44, { fill: '#1f5f73', attr: 'filter="url(#fPapel)"' });
    const p4 = colina(930, 28, 63, { fill: '#173f5c', attr: 'filter="url(#fPapel)"' });
    const p5 = colina(1010, 18, 81, { fill: '#241552', attr: 'filter="url(#fPapel)"' });
    const fx = portada ? 960 : 1520, fk = portada ? 0.86 : 0.62, fy = portada ? 985 : 1000;
    const quietas = oveja(-320, 0, 1.15, 1) + oveja(330, 0, 1.0, -1) + oveja(410, 4, 0.72, -1);
    let grupo;
    if (portada) grupo = familiaC(fx, fy, fk, { ovejas:
        oveja(-330, 0, 1.15, 1, { desde: -900, dur: 9 }) + oveja(-470, 6, 0.8, 1, { desde: -820, dur: 10.5, espera: 1.2 }) + oveja(-590, 2, 0.95, 1, { desde: -760, dur: 12, espera: 2.6 })
      + oveja(330, 0, 1.0, -1, { desde: 900, dur: 9.5, espera: 0.6 }) + oveja(440, 6, 0.72, -1, { desde: 850, dur: 11, espera: 1.8 }) + oveja(560, 2, 0.9, -1, { desde: 780, dur: 12.5, espera: 3.2 }) });
    else if (escena === 'maria') grupo = familiaC(fx, fy, fk * 1.25, { jose: false, nino: false, dxMaria: 120, sombra: 150, ovejas: oveja(-190, 0, 0.9, 1) + oveja(200, 0, 0.8, -1) });
    else if (escena === 'jose') grupo = familiaC(fx, fy, fk * 1.2, { maria: false, nino: false, dxJose: -140, sombra: 160, ovejas: oveja(-210, 0, 0.9, 1) });
    else if (escena === 'dia5') grupo = familiaC(fx, fy, fk, { nino: false, dxMaria: 40, dxJose: -30, sombra: 250, ovejas: oveja(-300, 0, 1.0, 1) + oveja(320, 0, 0.8, -1) });
    else if (escena === 'dia6') grupo = `<ellipse cx="${fx + 20}" cy="${fy + 4}" rx="230" ry="14" fill="#1a1140" opacity=".28"/>` + viaje(fx - 60, fy, 1.9, { b: '#8f8aa6', m: '#7fc4dd', j: '#b5432f', h: '#f6c9a4' });
    else if (escena === 'nino') grupo = familiaC(fx, fy, fk, { ovejas:
        oveja(-320, 0, 1.15, 1, { desde: -700, dur: 8 }) + oveja(330, 0, 1.0, -1, { desde: 560, dur: 8.5, espera: 0.8 }) + oveja(410, 4, 0.72, -1, { desde: 520, dur: 10, espera: 2 }) });
    else grupo = familiaC(fx, fy, fk, { ovejas: quietas });
    const cy = portada ? 400 : 290, cx = fx + (portada ? 430 : 262);
    return `<defs>
      <linearGradient id="gCieloC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1247"/><stop offset=".4" stop-color="#3d1f78"/><stop offset=".66" stop-color="#b13f86"/><stop offset=".8" stop-color="#ff9a62"/></linearGradient>
      <radialGradient id="gLuna"><stop offset="0" stop-color="#fff6cf"/><stop offset=".7" stop-color="#ffe08a"/><stop offset="1" stop-color="#ffc94d"/></radialGradient>
      <radialGradient id="gLuzCalida"><stop offset="0" stop-color="#fff3b8" stop-opacity=".8"/><stop offset="1" stop-color="#ffc94d" stop-opacity="0"/></radialGradient>
      <linearGradient id="gCola" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b8" stop-opacity=".9"/><stop offset="1" stop-color="#fff3b8" stop-opacity="0"/></linearGradient>
      <filter id="fPapel" x="-5%" y="-20%" width="110%" height="140%"><feDropShadow dx="0" dy="-7" stdDeviation="7" flood-color="#0d0730" flood-opacity=".45"/></filter>
    </defs>
    <rect x="-60" width="${W + 120}" height="${H}" fill="url(#gCieloC)"/>
    <g class="deriva">${estrellas(200, 22, { w: W + 160, h: 620, color: '#fff6cf', rmax: 2.8 })}</g>
    <g class="capa" style="--d:2">
      <circle class="pulso" cx="${fx}" cy="${fy - 330 * fk / 0.86}" r="${portada ? 520 : 380}" fill="url(#gLuzCalida)"/>
      <circle cx="${fx}" cy="${fy - 300 * fk / 0.86}" r="${portada ? 300 : 215}" fill="url(#gLuna)" filter="url(#fPapel)"/>
    </g>
    <g class="cometa"><path class="hazluz" d="M${cx - 12},${cy + 10} l-520,180 l500,-120Z" fill="url(#gCola)"/>
      <path class="destella" d="${puntas(cx, cy, 58, 24, 5)}" fill="#ffd75e" stroke="#fff3b8" stroke-width="4"/></g>
    <g class="capa" style="--d:4">${p1.svg}${belen(120, p1.y(260) + 10, 1.0, '#4a2d88', '#ffe08a')}</g>
    <g class="capa" style="--d:7">${p2.svg}${palma(1700, p2.y(1700) + 10, 300, '#256a79', 5)}${palma(1640, p2.y(1640) + 10, 220, '#256a79', 8)}${palma(250, p2.y(250) + 10, 260, '#256a79', 12)}
      ${portada ? reyes(1330, p2.y(1450) + 10, 0.62, '#1c5565') : ''}</g>
    <g class="capa" style="--d:10">${p3.svg}</g>
    <g class="capa" style="--d:12">${p4.svg}</g>
    ${p5.svg}
    ${escena === 'gozos' ? '<g transform="translate(290,0)"><g class="onda">' + pentagrama(962, 12, '#fff3b8', 0.55) + '</g></g>' : ''}
    ${grupo}
    ${guirnalda(30, 70)}
    ${portada
      ? colgante(105, 300, 'farol', '#BBE437', 0.9) + colgante(170, 430, 'estrella', '#ffc94d') + colgante(1750, 430, 'estrella', '#ffc94d') + colgante(1815, 300, 'farol', '#ff8fb8', 0.9)
      : colgante(1360, 190, 'bola', '#ff6b5a', 0.9) + colgante(1500, 280, 'farol', '#ff8fb8', 0.9) + colgante(1640, 180, 'bola', '#6fd3e8', 0.9) + colgante(1760, 150, 'estrella', '#ffc94d', 0.8) + colgante(1835, 230, 'farol', '#BBE437', 0.9)}`;
  }

  window.ESCENAS = { A: fondoA, B: fondoB, C: fondoC };
})();
