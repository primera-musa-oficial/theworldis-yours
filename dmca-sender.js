let procesandoCola = false;

function actualizarContadoresGlobales() {
  const links = JSON.parse(localStorage.getItem("hya_links") || "[]");
  const enCola = links.filter(l => l.estado === "queue").length;
  const completados = links.filter(l => l.estado === "done").length;

  const countQueue = document.getElementById("countQueue");
  const countDone = document.getElementById("countDone");
  if (countQueue) countQueue.textContent = enCola;
  if (countDone) countDone.textContent = completados;

  // Barra y tanque muestran el llenado del bloque (de 0 a 5)
  const progresoTanque = Math.min(5, enCola);
  const blockCount = document.getElementById("blockCount");
  const tankBigNum = document.getElementById("tankBigNum");
  const tankLiquid = document.getElementById("tankLiquid");
  const blockHint = document.getElementById("blockHint");

  if (blockCount) blockCount.textContent = `${progresoTanque} / 5`;
  if (tankBigNum) tankBigNum.innerHTML = `${progresoTanque} <small>/ 5</small>`;
  if (tankLiquid) tankLiquid.style.height = `${Math.max(15, progresoTanque * 20)}%`;
  if (blockHint) {
    if (procesandoCola) {
      blockHint.textContent = `⚡ Bloque lleno (5/5): enviando reclamos DMCA uno por uno...`;
    } else if (enCola > 0) {
      blockHint.textContent = `Faltan ${5 - progresoTanque} enlace(s) para completar el bloque de 5 y disparar el envío.`;
    } else {
      blockHint.textContent = `Bloque vacío (0/5). Agrega 5 enlaces para iniciar la ejecución.`;
    }
  }

  const blkFillNum = document.getElementById("blkFillNum");
  const blkFillBar = document.getElementById("blkFillBar");
  const blkFillSub = document.getElementById("blkFillSub");

  if (blkFillNum) blkFillNum.textContent = progresoTanque;
  if (blkFillBar) blkFillBar.style.width = `${progresoTanque * 20}%`;
  if (blkFillSub) {
    if (procesandoCola) {
      blkFillSub.textContent = `⚡ Ejecutando bloque completo: quedan ${enCola} por enviar...`;
    } else if (enCola > 0) {
      blkFillSub.textContent = `Faltan ${5 - progresoTanque} elemento(s) para completarlo y enviarlo automáticamente`;
    } else {
      blkFillSub.textContent = `Faltan 5 elementos para completarlo`;
    }
  }
}

function pintarMisEnlacesReales() {
  const cont = document.getElementById("blocksLinksList");
  const links = JSON.parse(localStorage.getItem("hya_links") || "[]");
  
  actualizarContadoresGlobales();

  if (!cont) return;
  if (!links.length) {
    cont.innerHTML = '<div class="item-meta" style="padding:10px;opacity:.7">Aún no has enviado enlaces reales.</div>';
    return;
  }

  cont.innerHTML = links.map((l, idx) => `
    <div class="item-row">
      <div style="overflow:hidden;text-overflow:ellipsis;max-width:68%">
        <div class="item-id">${l.nombre || ("Reclamo #" + (links.length - idx))}</div>
        <div class="item-meta" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${l.urlCompleto || l.id}</div>
      </div>
      ${l.estado === "done"
        ? '<span class="pill-done"><canvas class="pill-lava-cv"></canvas><span>• Completado</span></span>'
        : '<span class="pill-queue">• En cola</span>'}
    </div>
  `).join("");
}

async function ejecutarColaAutomatica5() {
  if (procesandoCola) return;
  let links = JSON.parse(localStorage.getItem("hya_links") || "[]");
  const pendientes = links.filter(l => l.estado === "queue").reverse();

  // Solo se dispara automáticamente cuando hay 5 o más enlaces en cola
  if (pendientes.length < 5) return;

  procesandoCola = true;
  const msg = document.getElementById("visualSendMsg");
  const lote = pendientes.slice(0, 5); // Toma el bloque exacto de 5

  for (let i = 0; i < lote.length; i++) {
    const item = lote[i];
    if (msg) {
      msg.style.color = "#fde047";
      msg.textContent = `⚡ Bloque 5/5 lleno • Enviando correo ${i + 1} de 5 (${item.nombre})...`;
    }
    actualizarContadoresGlobales();

    // Pausa previa para ver la transición en vivo
    await new Promise(r => setTimeout(r, 1500));

    try {
      const urlBackend = "http://127.0.0.1:" + "8787/enviar-gratis";
      const res = await fetch(urlBackend, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre: item.nombre, enlaces: [item.urlCompleto] })
      });

      const data = await res.json();
      if (data.ok) {
        links = JSON.parse(localStorage.getItem("hya_links") || "[]");
        const target = links.find(x => x.uid === item.uid);
        if (target) {
          target.estado = "done";
          target.tiempo = "ahora";
        }
        localStorage.setItem("hya_links", JSON.stringify(links));
        pintarMisEnlacesReales();
      }
    } catch (err) {
      console.error("Error enviando enlace:", err);
    }

    if (i < lote.length - 1) {
      await new Promise(r => setTimeout(r, 1500));
    }
  }

  procesandoCola = false;
  actualizarContadoresGlobales();

  if (msg) {
    msg.style.color = "#4ade80";
    msg.textContent = `✔ ¡Bloque de 5 completado! Los 5 correos legales DMCA fueron enviados uno por uno.`;
  }

  // Si quedaron más de 5 en cola, continúa con el siguiente bloque
  const restantes = JSON.parse(localStorage.getItem("hya_links") || "[]").filter(l => l.estado === "queue");
  if (restantes.length >= 5) {
    ejecutarColaAutomatica5();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  pintarMisEnlacesReales();
  setInterval(actualizarContadoresGlobales, 1000);

  // Si al recargar la página ya había 5 en cola, arrancarlo
  ejecutarColaAutomatica5();

  const oldBtn = document.getElementById("btnVisualSend");
  if (!oldBtn) return;

  const btn = oldBtn.cloneNode(true);
  oldBtn.parentNode.replaceChild(btn, oldBtn);

  btn.addEventListener("click", () => {
    const nombre = document.getElementById("dmcaNombre")?.value.trim();
    const autorizado = document.getElementById("dmcaAuth")?.checked;
    const boxEnlaces = document.getElementById("boxEnlaces");
    const msg = document.getElementById("visualSendMsg");
    const lines = (boxEnlaces?.value || "").split(/\r?\n/).map(s => s.trim()).filter(Boolean).slice(0, 5);

    if (!nombre) {
      msg.style.color = "#f87171";
      msg.textContent = "Por favor escribe el nombre completo del titular.";
      return;
    }
    if (!lines.length) {
      msg.style.color = "#f87171";
      msg.textContent = "Escribe o pega al menos un enlace.";
      return;
    }
    if (!autorizado) {
      msg.style.color = "#f87171";
      msg.textContent = "Debes marcar la casilla de autorización legal.";
      return;
    }

    const links = JSON.parse(localStorage.getItem("hya_links") || "[]");
    lines.forEach((url, i) => {
      links.unshift({
        uid: "job_" + Date.now() + "_" + i,
        id: url.slice(0, 28) + "...",
        urlCompleto: url,
        nombre: nombre,
        bloque: 62,
        tiempo: "en cola",
        estado: "queue"
      });
    });

    localStorage.setItem("hya_links", JSON.stringify(links));
    pintarMisEnlacesReales();
    boxEnlaces.value = "";

    const totalEnCola = links.filter(l => l.estado === "queue").length;
    if (totalEnCola >= 5) {
      ejecutarColaAutomatica5();
    } else {
      msg.style.color = "#facc15";
      msg.textContent = `⏳ En cola (${totalEnCola}/5). Faltan ${5 - totalEnCola} enlace(s) para llenar el bloque y enviar los 5 correos.`;
    }
  });
});

