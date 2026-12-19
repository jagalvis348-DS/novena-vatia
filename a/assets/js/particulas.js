/* particulas.js — polvo luminoso sobre un canvas (detras del texto).
 * A: motas doradas que suben como chispas de vela · B: polvo de estrellas a la deriva · C: destellos de colores que caen. */
(function () {
  const W = 1920, H = 1080;
  const TIPOS = {
    A: { n: 90, col: ['#ffe2a0', '#ffd27a', '#fff3cf'], vy: [-0.22, -0.06], vx: 0.08, r: [1, 3.2], alfa: 0.55, forma: 'punto' },
    B: { n: 80, col: ['#ffffff', '#cfe6ff', '#ffe9b8'], vy: [-0.05, 0.05], vx: 0.16, r: [0.8, 2.4], alfa: 0.5, forma: 'punto' },
    C: { n: 80, col: ['#fff6cf', '#ffc94d', '#ff8fb8', '#6fd3e8', '#BBE437'], vy: [0.10, 0.34], vx: 0.10, r: [2.5, 6], alfa: 0.75, forma: 'destello' },
  };
  window.iniciarParticulas = function (canvas, tipo) {
    const T = TIPOS[tipo]; if (!canvas || !T) return;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d'), al = (a, b) => a + Math.random() * (b - a);
    const P = Array.from({ length: Math.round(T.n * 2.4) }, () => ({
      x: al(0, W), y: al(0, H), r: al(T.r[0], T.r[1]), vy: al(T.vy[0], T.vy[1]), vx: al(-T.vx, T.vx),
      fase: al(0, 6.28), vel: al(0.6, 1.8), c: T.col[(Math.random() * T.col.length) | 0],
    }));
    let visibles = T.n, meta = T.n, t0 = performance.now();
    window.PARTICULAS = { intensidad(k) { meta = Math.min(P.length, Math.round(T.n * k)); } };
    function destello(x, y, r) { ctx.beginPath(); ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill(); }
    function cuadro(t) {
      const dt = Math.min(50, t - t0) / 16.7; t0 = t;
      visibles += Math.sign(meta - visibles) * Math.min(1, Math.abs(meta - visibles));
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < visibles; i++) {
        const p = P[i];
        p.x += (p.vx + Math.sin(t / 2600 + p.fase) * 0.12) * dt; p.y += p.vy * dt;
        if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10; if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
        ctx.globalAlpha = T.alfa * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t / 900 * p.vel + p.fase)));
        ctx.fillStyle = p.c;
        if (T.forma === 'destello') destello(p.x, p.y, p.r * 1.6);
        else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(cuadro);
    }
    requestAnimationFrame(cuadro);
  };
})();
