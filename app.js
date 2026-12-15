document.addEventListener("DOMContentLoaded", () => {
  const cardLogin = document.getElementById("cardLogin");
  const cardRegister = document.getElementById("cardRegister");
  const switchFooter = document.getElementById("switchFooter");
  const togglePass = document.getElementById("togglePass");
  const loginPass = document.getElementById("loginPass");
  const formLogin = document.getElementById("formLogin");
  const formRegister = document.getElementById("formRegister");
  const loginMsg = document.getElementById("loginMsg");
  const regMsg = document.getElementById("regMsg");

  togglePass?.addEventListener("click", () => {
    loginPass.type = loginPass.type === "password" ? "text" : "password";
  });

  let isLoginView = true;
  switchFooter?.addEventListener("click", (e) => {
    if (e.target.id === "linkCrear" || e.target.id === "linkVolverLogin") {
      e.preventDefault();
      isLoginView = !isLoginView;
      cardLogin.classList.toggle("hidden", !isLoginView);
      cardRegister.classList.toggle("hidden", isLoginView);
      switchFooter.innerHTML = isLoginView
        ? '¿No tienes cuenta? <a href="#" id="linkCrear" class="link-accent">Crea una gratis</a>'
        : '¿Ya tienes cuenta? <a href="#" id="linkVolverLogin" class="link-accent">Inicia sesión</a>';
    }
  });

  formRegister?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const pass = document.getElementById("regPass").value;
    const users = JSON.parse(localStorage.getItem("twiy_users") || "[]");
    if (users.some(u => u.email === email)) {
      regMsg.style.color = "#f87171";
      regMsg.textContent = "Este correo ya está registrado.";
      return;
    }
    users.push({ nombre, email, pass });
    localStorage.setItem("twiy_users", JSON.stringify(users));
    regMsg.style.color = "#4ade80";
    regMsg.textContent = "¡Cuenta creada! Ya puedes iniciar sesión.";
    setTimeout(() => {
      document.getElementById("loginEmail").value = email;
      document.getElementById("linkVolverLogin")?.click();
    }, 800);
  });

  formLogin?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const pass = loginPass.value;
    const users = JSON.parse(localStorage.getItem("twiy_users") || "[]");
    const found = users.find(u => u.email === email && u.pass === pass);
    if (!found && users.length > 0) {
      loginMsg.style.color = "#f87171";
      loginMsg.textContent = "Email o contraseña incorrectos.";
      return;
    }
    const userSession = found || { nombre: email.split("@")[0], email };
    localStorage.setItem("twiy_session", JSON.stringify(userSession));
    loginMsg.style.color = "#4ade80";
    loginMsg.textContent = `Bienvenido, ${userSession.nombre}. Entrando al panel...`;
  });

  document.getElementById("linkOlvidaste")?.addEventListener("click", (e) => {
    e.preventDefault();
    loginMsg.style.color = "#38bdf8";
    loginMsg.textContent = "Ingresa tu email arriba y contacta soporte o crea una cuenta nueva.";
  });
});

(function(){
  const cv = document.getElementById("globe3d");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height, R = 132, cx = W/2, cy = H/2 - 12;
  let rotY = 0, drag = false, lastX = 0, vel = 0.015;

  cv.addEventListener("pointerdown", e => { drag = true; lastX = e.clientX; });
  window.addEventListener("pointerup", () => { drag = false; });
  window.addEventListener("pointermove", e => {
    if (!drag) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    rotY += dx * 0.015;
    vel = dx * 0.002;
  });

  const land = [
    [40,-100],[45,-90],[35,-85],[50,-110],[25,-102],[15,-90],[55,-120],[62,-140],
    [-10,-55],[-20,-60],[-30,-65],[0,-70],[-15,-48],[-35,-58],[-45,-70],
    [48,10],[52,20],[42,15],[60,25],[55,38],[45,30],[38,-5],[64,15],
    [10,20],[0,25],[-15,25],[-25,22],[20,10],[5,35],[30,30],[-32,20],
    [35,105],[45,90],[55,80],[60,110],[25,80],[15,100],[35,135],[50,130],[65,120],
    [-25,135],[-30,145],[-20,122],[-35,150]
  ];

  const orbitText = "  THE WORLD IS YOURS  ★  ";

  function drawRing(isFront) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.24);
    ctx.beginPath();
    if (isFront) {
      ctx.ellipse(0, 0, R + 54, 34, 0, 0, Math.PI);
    } else {
      ctx.ellipse(0, 0, R + 54, 34, 0, Math.PI, Math.PI * 2);
    }
    ctx.strokeStyle = isFront ? "rgba(250, 204, 21, 0.78)" : "rgba(180, 83, 9, 0.35)";
    ctx.lineWidth = isFront ? 28 : 20;
    if (isFront) { ctx.shadowColor = "rgba(250, 204, 21, 0.65)"; ctx.shadowBlur = 18; }
    ctx.stroke();

    // Borde fino dorado brillante del anillo
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = isFront ? "#fef08a" : "rgba(250, 204, 21, 0.3)";
    ctx.stroke();
    ctx.restore();
  }

  function drawOrbitText(isFront) {
    const orbitR = R + 54;
    const tilt = -0.24;
    for (let i = 0; i < orbitText.length; i++) {
      const ang = rotY * 1.45 + (i / orbitText.length) * Math.PI * 2;
      const z = Math.cos(ang);
      if ((isFront && z < 0) || (!isFront && z >= 0)) continue;

      const ox = Math.sin(ang) * orbitR;
      const oy = Math.cos(ang) * 34;
      const rx = ox * Math.cos(tilt) - oy * Math.sin(tilt);
      const ry = ox * Math.sin(tilt) + oy * Math.cos(tilt);

      const scale = 0.78 + (z + 1) * 0.28;
      ctx.save();
      ctx.translate(cx + rx, cy + ry);
      ctx.rotate(tilt);
      ctx.scale(scale, scale);
      ctx.font = "900 18px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (isFront) {
        ctx.fillStyle = "#180c02";
        ctx.shadowColor = "#fef08a";
        ctx.shadowBlur = 6;
      } else {
        ctx.fillStyle = "rgba(254, 240, 138, 0.32)";
      }
      ctx.fillText(orbitText[i], 0, 0);
      ctx.restore();
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    if (!drag) { rotY += vel; vel += (0.015 - vel) * 0.03; }

    // 1. Mitad trasera del anillo dorado y letras por detras del planeta
    drawRing(false);
    drawOrbitText(false);

    // 2. Esfera 3D gigante con iluminacion oro/purpura/cian
    const grad = ctx.createRadialGradient(cx - 34, cy - 34, 12, cx, cy, R);
    grad.addColorStop(0, "rgba(253, 224, 71, 0.62)");
    grad.addColorStop(0.45, "rgba(153, 27, 27, 0.72)");
    grad.addColorStop(0.85, "rgba(28, 8, 4, 0.96)");
    grad.addColorStop(1, "rgba(6, 8, 18, 0.98)");
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = grad; ctx.fill();
    ctx.strokeStyle = "rgba(250, 204, 21, 0.8)"; ctx.lineWidth = 2.4; ctx.stroke();

    // Meridianos y paralelos dorados sutiles
    ctx.strokeStyle = "rgba(250, 204, 21, 0.16)";
    ctx.lineWidth = 1;
    for (let i = -2; i <= 2; i++) {
      const y = cy + (i * R) / 3;
      const rx = Math.sqrt(Math.max(0, R*R - Math.pow(y - cy, 2)));
      ctx.beginPath(); ctx.ellipse(cx, y, rx, rx * 0.24, 0, 0, Math.PI * 2); ctx.stroke();
    }
    for (let m = 0; m < 6; m++) {
      const ang = rotY + (m * Math.PI) / 6;
      const rx = Math.abs(Math.cos(ang)) * R;
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, R, 0, 0, Math.PI * 2); ctx.stroke();
    }

    // Continentes iluminados en oro y cian
    const pts = [];
    land.forEach(([lat, lon]) => {
      const phi = (lat * Math.PI) / 180;
      const theta = ((lon * Math.PI) / 180) + rotY;
      const z = Math.cos(phi) * Math.cos(theta);
      if (z > -0.1) {
        const x = cx + R * Math.cos(phi) * Math.sin(theta);
        const y = cy - R * Math.sin(phi);
        pts.push({ x, y, z });
      }
    });

    ctx.strokeStyle = "rgba(250, 204, 21, 0.35)";
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < 40) { ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
      }
    }

    pts.forEach(p => {
      const alpha = Math.max(0.3, (p.z + 0.2));
      ctx.beginPath(); ctx.arc(p.x, p.y, p.z > 0.4 ? 3.2 : 2.1, 0, Math.PI * 2);
      ctx.fillStyle = p.z > 0.3 ? `rgba(253, 224, 71, ${alpha})` : `rgba(239, 68, 68, ${alpha})`;
      ctx.fill();
    });

    // Pedestal dorado 3D estilo monumento Scarface
    const baseY = cy + R + 12;
    const pGrad = ctx.createLinearGradient(cx - 65, baseY, cx + 65, baseY + 34);
    pGrad.addColorStop(0, "#78350f");
    pGrad.addColorStop(0.5, "#facc15");
    pGrad.addColorStop(1, "#78350f");
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.moveTo(cx - 26, baseY - 4);
    ctx.lineTo(cx + 26, baseY - 4);
    ctx.lineTo(cx + 58, baseY + 26);
    ctx.lineTo(cx - 58, baseY + 26);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#fef08a";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // 3. Banda orbital dorada 3D frontal con "THE WORLD IS YOURS ★" girando por delante
    drawRing(true);
    drawOrbitText(true);

    requestAnimationFrame(draw);
  }
  draw();
})();

(function(){
  const c = document.getElementById("hackerBg");
  if (!c) return;
  const ctx = c.getContext("2d");
  let W, H, t = 0;

  function resize() { W = c.width = window.innerWidth; H = c.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);

  // Nubes realistas en capas que se mueven con el viento
  const clouds = Array.from({ length: 14 }, (_, i) => ({
    x: Math.random() * 1600,
    y: 40 + (i % 7) * 58,
    w: 240 + Math.random() * 320,
    h: 28 + Math.random() * 34,
    speed: 0.18 + (i % 4) * 0.12,
    warm: i % 2 === 0
  }));

  function drawCloud(cl, horizon) {
    if (cl.y > horizon - 20) return;
    ctx.save();
    const grad = ctx.createRadialGradient(cl.x, cl.y, 10, cl.x, cl.y, cl.w * 0.55);
    if (cl.warm) {
      grad.addColorStop(0, "rgba(254, 240, 138, 0.42)");
      grad.addColorStop(0.5, "rgba(249, 115, 22, 0.28)");
      grad.addColorStop(1, "rgba(154, 52, 18, 0)");
    } else {
      grad.addColorStop(0, "rgba(124, 45, 18, 0.48)");
      grad.addColorStop(0.6, "rgba(67, 20, 7, 0.25)");
      grad.addColorStop(1, "rgba(67, 20, 7, 0)");
    }
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(cl.x, cl.y, cl.w * 0.55, cl.h, 0, 0, Math.PI * 2);
    ctx.ellipse(cl.x - cl.w * 0.22, cl.y + 6, cl.w * 0.35, cl.h * 0.75, 0, 0, Math.PI * 2);
    ctx.ellipse(cl.x + cl.w * 0.24, cl.y + 4, cl.w * 0.38, cl.h * 0.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawPalm(x, baseY, h, lean, sway) {
    ctx.save();
    ctx.fillStyle = "#0a0301";
    const topX = x + lean + Math.sin(t + sway) * 9;
    const topY = baseY - h;

    ctx.beginPath();
    ctx.moveTo(x - 8, baseY);
    ctx.quadraticCurveTo(x + lean * 0.45, baseY - h * 0.5, topX - 3, topY);
    ctx.lineTo(topX + 3, topY);
    ctx.quadraticCurveTo(x + lean * 0.45 + 7, baseY - h * 0.5, x + 8, baseY);
    ctx.closePath();
    ctx.fill();

    const angles = [-2.7, -2.2, -1.6, -1.0, -0.3, 0.35, 1.0, 1.8, 2.5];
    angles.forEach((a, idx) => {
      const len = h * (0.36 + (idx % 3) * 0.06);
      const ex = topX + Math.cos(a + Math.sin(t + sway) * 0.06) * len;
      const ey = topY + Math.sin(a) * len * 0.72 + 22;
      ctx.beginPath();
      ctx.moveTo(topX, topY);
      ctx.quadraticCurveTo((topX + ex) / 2, topY - 22, ex, ey);
      ctx.quadraticCurveTo((topX + ex) / 2, topY - 5, topX, topY);
      ctx.fill();
    });
    ctx.restore();
  }

  function renderRealisticSunset() {
    t += 0.014;
    const horizon = H * 0.73;

    // 1. Cielo atardecer intenso (rojo oscuro -> naranja fuego -> oro brillante)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizon);
    skyGrad.addColorStop(0, "#4a0e04");
    skyGrad.addColorStop(0.38, "#b92b06");
    skyGrad.addColorStop(0.72, "#f97316");
    skyGrad.addColorStop(0.92, "#fde047");
    skyGrad.addColorStop(1, "#fef9c3");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, horizon);

    // Resplandor solar en el horizonte
    const glow = ctx.createRadialGradient(W * 0.5, horizon, 10, W * 0.5, horizon, W * 0.45);
    glow.addColorStop(0, "rgba(254, 249, 195, 0.85)");
    glow.addColorStop(0.4, "rgba(251, 146, 60, 0.35)");
    glow.addColorStop(1, "rgba(234, 88, 12, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, horizon);

    // 1.5 Letrero gigante SCARFACE en rojo carmesi intenso en el cielo
    ctx.save();
    const fontSize = Math.max(85, Math.min(260, Math.floor(W * 0.16)));
    ctx.font = `900 ${fontSize}px 'Arial Black', Impact, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const textY = horizon * 0.36;

    // Sombra 3D negra profunda para que resalte nitido sobre el atardecer
    ctx.fillStyle = "rgba(10, 2, 2, 0.72)";
    ctx.fillText("SCARFACE", W / 2 + 8, textY + 8);

    // Degradado rojo carmesi clasico de la pelicula
    const redGrad = ctx.createLinearGradient(0, textY - fontSize * 0.5, 0, textY + fontSize * 0.5);
    redGrad.addColorStop(0, "rgba(255, 45, 45, 0.92)");
    redGrad.addColorStop(0.55, "rgba(210, 15, 25, 0.88)");
    redGrad.addColorStop(1, "rgba(120, 5, 12, 0.85)");
    ctx.fillStyle = redGrad;
    ctx.shadowColor = "rgba(220, 20, 30, 0.75)";
    ctx.shadowBlur = 28;
    ctx.fillText("SCARFACE", W / 2, textY);

    // Contorno fino oscuro y brillo superior
    ctx.shadowBlur = 0;
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "rgba(25, 0, 0, 0.65)";
    ctx.strokeText("SCARFACE", W / 2, textY);
    ctx.restore();

    // 2. Nubes realistas moviendose por el cielo
    clouds.forEach(cl => {
      cl.x += cl.speed;
      if (cl.x - cl.w > W) cl.x = -cl.w;
      drawCloud(cl, horizon);
    });

    // 3. Isla lejana en el horizonte izquierdo (como en la imagen)
    ctx.fillStyle = "rgba(28, 8, 3, 0.88)";
    ctx.beginPath();
    ctx.moveTo(0, horizon);
    ctx.quadraticCurveTo(W * 0.14, horizon - 48, W * 0.34, horizon);
    ctx.closePath();
    ctx.fill();

    // 4. Oceano dorado-naranja con ondas realistas en movimiento
    const seaGrad = ctx.createLinearGradient(0, horizon, 0, H);
    seaGrad.addColorStop(0, "#fb923c");
    seaGrad.addColorStop(0.35, "#c2410c");
    seaGrad.addColorStop(0.75, "#431407");
    seaGrad.addColorStop(1, "#0f0401");
    ctx.fillStyle = seaGrad;
    ctx.fillRect(0, horizon, W, H - horizon);

    for (let y = horizon + 4; y < H; y += 7) {
      const p = (y - horizon) / (H - horizon);
      const shift = Math.sin(y * 0.18 + t * 2.6) * 28;
      const wBar = W * (0.65 - p * 0.35);
      ctx.fillStyle = `rgba(254, 240, 138, ${0.34 * (1 - p)})`;
      ctx.fillRect(W / 2 - wBar / 2 + shift, y, wBar, 2.2);
      ctx.fillStyle = `rgba(28, 7, 2, ${0.35 * p})`;
      ctx.fillRect(W * 0.15 - shift * 0.6, y + 3, W * 0.7, 2);
    }

    // 5. Orilla y palmeras altas meciendose con la brisa
    ctx.fillStyle = "#0a0301";
    ctx.fillRect(0, H - 28, W, 28);

    drawPalm(W * 0.05, H - 18, H * 0.62, 42, 0.2);
    drawPalm(W * 0.13, H - 18, H * 0.44, -24, 1.4);
    drawPalm(W * 0.22, H - 18, H * 0.54, 28, 2.6);

    drawPalm(W * 0.95, H - 18, H * 0.65, -45, 0.8);
    drawPalm(W * 0.87, H - 18, H * 0.48, 30, 2.0);
    drawPalm(W * 0.78, H - 18, H * 0.56, -26, 3.2);

    requestAnimationFrame(renderRealisticSunset);
  }
  renderRealisticSunset();
})();


(function(){
  const cv = document.getElementById("float3d");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  let W, H;

  function resize() { W = cv.width = window.innerWidth; H = cv.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);

  // Estrellas nocturnas y particulas doradas de lujo flotando suave
  const stars = Array.from({ length: 65 }, (_, i) => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * (window.innerHeight * 0.68),
    r: 0.8 + Math.random() * 2.1,
    phase: Math.random() * Math.PI * 2,
    speed: 0.02 + Math.random() * 0.04,
    isGold: i % 3 === 0
  }));

  const goldDust = Array.from({ length: 28 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vy: -0.25 - Math.random() * 0.45,
    vx: (Math.random() - 0.5) * 0.3,
    r: 1.5 + Math.random() * 2.5
  }));

  function loopLuxury() {
    ctx.clearRect(0, 0, W, H);

    // Estrellas titilando en el cielo de Miami
    stars.forEach(s => {
      s.phase += s.speed;
      const alpha = 0.25 + (Math.sin(s.phase) + 1) * 0.38;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.isGold ? `rgba(253, 224, 71, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
      ctx.fill();
    });

    // Destellos dorados ascendentes
    goldDust.forEach(g => {
      g.x += g.vx;
      g.y += g.vy;
      if (g.y < -20) { g.y = H + 20; g.x = Math.random() * W; }
      ctx.beginPath();
      ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(250, 204, 21, 0.55)";
      ctx.shadowColor = "#facc15";
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    requestAnimationFrame(loopLuxury);
  }
  loopLuxury();
})();

(function(){
  const ADMIN_USER = "admin@hy-a.com";
  const ADMIN_PASS = "HYA2026*";

  const cardLogin = document.getElementById("cardLogin");
  const globeHeader = document.querySelector(".globe-header");
  const adminDash = document.getElementById("adminDashboard");
  const formLogin = document.getElementById("formLogin");
  const loginMsg = document.getElementById("loginMsg");

  const defaultLinks = [
    { id: "216273353", bloque: 62, tiempo: "hace 2 m", estado: "cola" },
    { id: "216270743", bloque: 62, tiempo: "hace 5 m", estado: "cola" },
    { id: "216293410", bloque: 62, tiempo: "hace 9 m", estado: "cola" },
    { id: "216275274", bloque: 61, tiempo: "hace 1 h", estado: "done" },
    { id: "216275282", bloque: 61, tiempo: "hace 1 h", estado: "done" },
    { id: "215871170", bloque: 61, tiempo: "hace 2 h", estado: "done" }
  ];

  const defaultActivity = [
    { titulo: "Enlaces enviados a bloque #62", tiempo: "hace 2 m", badge: "Enviado" },
    { titulo: "Bloque #61 ejecutado con éxito", tiempo: "hace 1 h", badge: "Completado" },
    { titulo: "Enlaces enviados a bloque #61", tiempo: "hace 2 h", badge: "Enviado" }
  ];

  function getLinks() { return JSON.parse(localStorage.getItem("hya_links") || "null") || defaultLinks; }
  function getAct() { return JSON.parse(localStorage.getItem("hya_act") || "null") || defaultActivity; }

  function renderDashboard() {
    const links = getLinks();
    const act = getAct();
    const enCola = links.filter(x => x.estado === "cola");
    const completados = links.filter(x => x.estado === "done").length + 9;

    document.getElementById("countQueue").textContent = enCola.length;
    document.getElementById("countDone").textContent = completados;

    const progreso = Math.min(5, enCola.length);
    document.getElementById("blockCount").textContent = `${progreso} / 5`;
    const bb = document.getElementById("blockBar"); if (bb) bb.style.width = `${progreso * 20}%`; const tl = document.getElementById("tankLiquid"); if (tl) tl.style.height = `${Math.max(18, progreso * 10)}%`; const tn = document.getElementById("tankBigNum"); if (tn) tn.innerHTML = `${progreso} <small>/ 5</small>`;
    document.getElementById("blockHint").textContent = progreso >= 5
      ? "Bloque completo listo para ejecución."
      : `Faltan ${5 - progreso} cuentas para que se cierre y pase a ejecución.`;

    document.getElementById("linksList").innerHTML = links.slice(0, 8).map(item => `
      <div class="item-row ${item.estado === "cola" ? "row-queue" : "row-done"}"><canvas class="row-lava-cv" data-type="${item.estado}"></canvas>
        <div class="item-left">
          <div class="item-avatar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4ade80" stroke-width="2.2"><circle cx="12" cy="8" r="4"/><path d="M5 20c1.5-4 12.5-4 14 0"/></svg></div>
          <div>
            <div class="item-id">${item.id}</div>
            <div class="item-meta">Bloque #${item.bloque} • ${item.tiempo}</div>
          </div>
        </div>
        <span class="${item.estado === "cola" ? "pill-queue" : "pill-done"}">
          ${item.estado === "cola" ? "• En cola" : `<canvas class="pill-lava-cv"></canvas><span>• Completado</span>`}
        </span>
      </div>
    `).join("");

    document.getElementById("activityList").innerHTML = act.slice(0, 6).map(a => `
      <div class="item-row row-done"><canvas class="row-lava-cv" data-type="done"></canvas>
        <div class="item-left">
          <div class="item-avatar">❖</div>
          <div>
            <div class="item-id" style="font-size:.9rem">${a.titulo}</div>
            <div class="item-meta">${a.tiempo}</div>
          </div>
        </div>
        <span class="item-status-tag">${a.badge}</span>
      </div>
    `).join("");
  }

  function entrarDashboard() {
    cardLogin?.classList.add("hidden");
    globeHeader?.classList.add("hidden");
    document.querySelector(".bottom-switch")?.classList.add("hidden");
    document.body.classList.add("logged-in"); adminDash?.classList.remove("hidden");
    renderDashboard();
  }

  if (localStorage.getItem("hya_auth") === "1") {
    entrarDashboard();
  }

  formLogin?.addEventListener("submit", e => {
    e.preventDefault();
    const u = document.getElementById("loginEmail").value.trim().toLowerCase();
    const p = document.getElementById("loginPass").value;
    if (u === ADMIN_USER && p === ADMIN_PASS) {
      localStorage.setItem("hya_auth", "1");
      entrarDashboard();
    } else {
      loginMsg.style.color = "#f87171";
      loginMsg.textContent = "Acceso denegado. Credenciales incorrectas.";
    }
  });

  document.getElementById("btnLogout")?.addEventListener("click", () => {
    localStorage.removeItem("hya_auth");
    location.reload();
  });

  // Modal Enviar Enlaces
  const modal = document.getElementById("sendModal");
  document.getElementById("btnOpenSend")?.addEventListener("click", () => modal?.classList.remove("hidden"));
  document.getElementById("btnCancelSend")?.addEventListener("click", () => modal?.classList.add("hidden"));
  document.getElementById("btnConfirmSend")?.addEventListener("click", () => {
    const raw = document.getElementById("linksInput").value.trim();
    if (!raw) return;
    const nuevos = raw.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    const links = getLinks();
    const act = getAct();
    nuevos.forEach(id => {
      links.unshift({ id, bloque: 62, tiempo: "ahora", estado: "cola" });
    });
    act.unshift({ titulo: `${nuevos.length} enlace(s) enviados a bloque #62`, tiempo: "ahora", badge: "Enviado" });
    localStorage.setItem("hya_links", JSON.stringify(links));
    localStorage.setItem("hya_act", JSON.stringify(act));
    document.getElementById("linksInput").value = "";
    modal?.classList.add("hidden");
    renderDashboard();
  });
})();

(function(){
  const dash = document.getElementById("adminDashboard");
  const blkView = document.getElementById("blocksView");
  const btnOpenSend = document.getElementById("btnOpenSend");
  const btnBackDash = document.getElementById("btnBackDash");
  const btnVisualSend = document.getElementById("btnVisualSend");
  const boxEnlaces = document.getElementById("boxEnlaces");
  const msg = document.getElementById("visualSendMsg");

  if (btnOpenSend && blkView && dash) {
    // Reemplazar apertura del modal anterior por la vista completa de Bloques
    const clone = btnOpenSend.cloneNode(true);
    btnOpenSend.parentNode.replaceChild(clone, btnOpenSend);
    clone.addEventListener("click", () => {
      dash.classList.add("hidden");
      blkView.classList.remove("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  btnBackDash?.addEventListener("click", () => {
    blkView?.classList.add("hidden");
    dash?.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  btnVisualSend?.addEventListener("click", () => {
    const lines = (boxEnlaces?.value || "").split(/\r?\n/).map(s => s.trim()).filter(Boolean).slice(0, 5);
    if (!lines.length) {
      msg.style.color = "#f87171";
      msg.textContent = "Escribe o pega al menos un enlace de ejemplo.";
      return;
    }
    const n = lines.length;
    document.getElementById("blkFillNum").textContent = n;
    document.getElementById("blkFillBar").style.width = `${n * 20}%`;
    document.getElementById("blkFillSub").textContent = n >= 5
      ? "Bloque #62 completo"
      : `Faltan ${5 - n} elementos para completarlo`;
    msg.style.color = "#4ade80";
    msg.textContent = `Vista actualizada: ${n} elemento(s) añadidos al Bloque #62 (solo interfaz visual).`;
    boxEnlaces.value = "";
  });
})();

(function(){
  const cv = document.getElementById("tankCanvas");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  let lavaPhase = 0;

  const embers = Array.from({ length: 28 }, () => ({
    x: Math.random() * 520,
    y: Math.random() * 190,
    r: 1.5 + Math.random() * 3.5,
    vy: 0.45 + Math.random() * 1.1,
    isSpark: Math.random() > 0.45
  }));

  function draw3DLava(W, H, fillRatio) {
    const baseLevel = H * (1 - fillRatio);
    lavaPhase += 0.038;

    // 1. Capa trasera de magma oscuro (profundidad 3D)
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 6) {
      const y = baseLevel + Math.sin(x * 0.02 + lavaPhase * 0.7 + 1.4) * 7 + Math.cos(x * 0.015 - lavaPhase * 0.4) * 4;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    const backGrad = ctx.createLinearGradient(0, baseLevel - 10, 0, H);
    backGrad.addColorStop(0, "rgba(185, 28, 28, 0.85)");
    backGrad.addColorStop(1, "rgba(45, 6, 2, 0.96)");
    ctx.fillStyle = backGrad;
    ctx.fill();

    // 2. Capa frontal de lava fundida (rojo fuego -> naranja -> oro)
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 6) {
      const y = baseLevel + Math.sin(x * 0.025 - lavaPhase) * 8 + Math.sin(x * 0.045 + lavaPhase * 1.3) * 3;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    const frontGrad = ctx.createLinearGradient(0, baseLevel, 0, H);
    frontGrad.addColorStop(0, "rgba(251, 146, 60, 0.82)");
    frontGrad.addColorStop(0.35, "rgba(220, 38, 38, 0.88)");
    frontGrad.addColorStop(1, "rgba(69, 10, 10, 0.96)");
    ctx.fillStyle = frontGrad;
    ctx.fill();

    // 3. Cresta incandescente dorada en la superficie de la lava
    ctx.beginPath();
    for (let x = 0; x <= W; x += 6) {
      const y = baseLevel + Math.sin(x * 0.025 - lavaPhase) * 8 + Math.sin(x * 0.045 + lavaPhase * 1.3) * 3;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 3;
    ctx.shadowColor = "#f97316";
    ctx.shadowBlur = 16;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // 4. Burbujas de magma y chispas de fuego subiendo
    embers.forEach(b => {
      b.y -= b.vy;
      if (b.y < -10) { b.y = H + 10; b.x = Math.random() * W; }
      const swayX = b.x + Math.sin(b.y * 0.06) * 4;

      if (b.y > baseLevel) {
        // Burbuja brillante dentro de la lava
        ctx.beginPath();
        ctx.arc(swayX, b.y, b.r * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(253, 224, 71, 0.45)";
        ctx.fill();
        ctx.strokeStyle = "rgba(254, 240, 138, 0.8)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      } else if (b.isSpark) {
        // Chispa de fuego flotando sobre la lava
        ctx.beginPath();
        ctx.arc(swayX, b.y, b.r * 0.75, 0, Math.PI * 2);
        ctx.fillStyle = "#fde047";
        ctx.shadowColor = "#f97316";
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    });
  }

  function animTank() {
    if (cv.offsetWidth > 0 && cv.width !== cv.offsetWidth) { cv.width = cv.offsetWidth; cv.height = cv.offsetHeight; }
    const W = cv.width || 520, H = cv.height || 190;
    ctx.clearRect(0, 0, W, H);

    const numTxt = (document.getElementById("tankBigNum")?.textContent || "3").split("/")[0].trim();
    const val = Math.max(1, Math.min(5, parseInt(numTxt, 10) || 3));
    const ratio = 0.16 + (val / 5) * 0.74;

    draw3DLava(W, H, ratio);
    requestAnimationFrame(animTank);
  }
  animTank();
})();
(function(){
  const quotes = [
    '"El mundo es tuyo, chico... y todo lo que hay en él."',
    '"Yo siempre digo la verdad, incluso cuando miento."',
    '"Los ojos, chico... nunca mienten."',
    '"En este país primero haces el dinero, luego tienes el poder."',
    '"Nací para estar en la cima. The World Is Yours."',
    '"Lo único que tengo en este mundo es mi palabra y mis bolas, y no las rompo por nadie."',
    '"Me subestimaron desde el principio, y mírame ahora."',
    '"No necesitas ser el más grande, solo el que nunca se rinde."',
    '"Cuando tienes el poder, las reglas las pones tú."',
    '"El éxito no se pide permiso, se conquista."',
    '"Todo imperio empieza con una visión que nadie más ve."',
    '"H & A en la cima: el mundo nos pertenece."'
  ];
  const box = document.getElementById("tonyQuoteBox");
  if (!box) return;
  let idx = 0;
  setInterval(() => {
    box.style.opacity = "0";
    setTimeout(() => {
      idx = (idx + 1) % quotes.length;
      box.textContent = quotes[idx];
      box.style.opacity = "1";
    }, 400);
  }, 4500);
})();

(function(){
  let pPhase = 0;
  function animPills() {
    pPhase += 0.06;
    document.querySelectorAll(".pill-lava-cv").forEach((cv, idx) => {
      if (cv.offsetWidth > 0 && (cv.width !== cv.offsetWidth || cv.height !== cv.offsetHeight)) {
        cv.width = cv.offsetWidth;
        cv.height = cv.offsetHeight;
      }
      const W = cv.width || 110, H = cv.height || 28;
      const ctx = cv.getContext("2d");
      ctx.clearRect(0, 0, W, H);

      const baseY = H * 0.34;
      const shift = idx * 1.3;

      // Ola trasera oscura (profundidad 3D)
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 4) {
        ctx.lineTo(x, baseY + Math.sin(x * 0.08 + pPhase * 0.8 + shift) * 3.2);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fillStyle = "#14532d";
      ctx.fill();

      // Ola frontal de lava verde brillante
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 4) {
        ctx.lineTo(x, baseY + Math.sin(x * 0.1 - pPhase + shift) * 3.5);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, baseY, 0, H);
      grad.addColorStop(0, "#4ade80");
      grad.addColorStop(0.55, "#16a34a");
      grad.addColorStop(1, "#052e16");
      ctx.fillStyle = grad;
      ctx.fill();

      // Cresta luminosa lima sobre la ola
      ctx.beginPath();
      for (let x = 0; x <= W; x += 4) {
        const y = baseY + Math.sin(x * 0.1 - pPhase + shift) * 3.5;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "#bef264";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Burbujas subiendo dentro de la pildora
      for (let b = 0; b < 4; b++) {
        const bx = ((b * 27 + idx * 13) % (W - 10)) + 5;
        const by = H - (((pPhase * 14 + b * 9) % (H - 4)));
        if (by > baseY) {
          ctx.beginPath();
          ctx.arc(bx, by, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = "#fef08a";
          ctx.fill();
        }
      }
    });
    requestAnimationFrame(animPills);
  }
  animPills();
})();
(function(){
  let rPhase = 0;
  function animRowLava() {
    rPhase += 0.045;
    document.querySelectorAll(".row-lava-cv").forEach((cv, idx) => {
      if (cv.offsetWidth > 0 && (cv.width !== cv.offsetWidth || cv.height !== cv.offsetHeight)) {
        cv.width = cv.offsetWidth;
        cv.height = cv.offsetHeight;
      }
      const W = cv.width || 480, H = cv.height || 64;
      const ctx = cv.getContext("2d");
      ctx.clearRect(0, 0, W, H);

      const isDone = cv.dataset.type === "done";
      const baseY = isDone ? H * 0.22 : H * 0.55;
      const shift = idx * 1.1;

      // Ola trasera 3D
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 6) {
        ctx.lineTo(x, baseY + Math.sin(x * 0.025 + rPhase * 0.8 + shift) * 4.5);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fillStyle = isDone ? "rgba(20, 83, 45, 0.72)" : "rgba(127, 29, 29, 0.55)";
      ctx.fill();

      // Ola frontal de lava 3D
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 6) {
        ctx.lineTo(x, baseY + Math.sin(x * 0.032 - rPhase + shift) * 5);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, baseY, 0, H);
      if (isDone) {
        grad.addColorStop(0, "rgba(74, 222, 128, 0.42)");
        grad.addColorStop(0.5, "rgba(22, 163, 74, 0.55)");
        grad.addColorStop(1, "rgba(5, 46, 22, 0.92)");
      } else {
        grad.addColorStop(0, "rgba(249, 115, 22, 0.32)");
        grad.addColorStop(0.5, "rgba(220, 38, 38, 0.45)");
        grad.addColorStop(1, "rgba(69, 10, 10, 0.88)");
      }
      ctx.fillStyle = grad;
      ctx.fill();

      // Cresta luminosa en la superficie de la lava
      ctx.beginPath();
      for (let x = 0; x <= W; x += 6) {
        const y = baseY + Math.sin(x * 0.032 - rPhase + shift) * 5;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = isDone ? "#4ade80" : "#f97316";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Burbujas brillantes subiendo
      for (let b = 0; b < 7; b++) {
        const bx = ((b * 73 + idx * 29) % (W - 20)) + 10;
        const by = H - (((rPhase * 18 + b * 17) % (H - 6)));
        if (by > baseY) {
          ctx.beginPath();
          ctx.arc(bx, by, 2.1, 0, Math.PI * 2);
          ctx.fillStyle = isDone ? "rgba(190, 242, 100, 0.7)" : "rgba(253, 224, 71, 0.65)";
          ctx.fill();
        }
      }
    });
    requestAnimationFrame(animRowLava);
  }
  animRowLava();
})();