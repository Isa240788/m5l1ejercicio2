'use strict';

// ================= CRONÓMETRO =================
class Cronometro {
  constructor() {
    this.inicio = new Date();
    this.pantalla = document.getElementById("pantalla");
    this.mostrar("⏱️ Presiona «Mostrar tiempo» para comenzar");
  }

  // Actualiza el texto en pantalla
  mostrar(texto) {
    if (this.pantalla) {
      this.pantalla.textContent = texto;
    }
  }

  // Calcula y muestra el tiempo transcurrido
  mostrarTiempo() {
    const ahora = new Date();
    const diferencia = ahora - this.inicio;

    const segundosTotales = Math.floor(diferencia / 1000);
    const minutos = Math.floor(segundosTotales / 60);
    const segundos = segundosTotales % 60;
    const centesimas = Math.floor((diferencia % 1000) / 10);

    this.mostrar(
      `⏱️ ${minutos} min ${segundos} seg ${centesimas} centésimas`
    );
  }

  // Reinicia el cronómetro
  reiniciar() {
    this.inicio = new Date();
    this.mostrar("🔄 Cronómetro reiniciado (0 min 0 seg)");
  }
}

// ================= SUMATORIA =================
class Sumatoria {
  constructor(base) {
    this.baseOriginal = base;
    this.numeroActual = base;
    this.contador = 0;
  }

  // Calcula la sumatoria y avanza al siguiente número
  sumar() {
    this.contador++;
    const n = this.numeroActual;
    const resultado = (n * (n + 1)) / 2;
    this.numeroActual++;

    return {
      numero: n,
      sumatoria: resultado,
      siguiente: this.numeroActual,
      contador: this.contador
    };
  }

  // Reinicia con una nueva base aleatoria
  reiniciar() {
    const nuevaBase = Math.floor(Math.random() * 10) + 1;
    this.baseOriginal = nuevaBase;
    this.numeroActual = nuevaBase;
    this.contador = 0;
    return nuevaBase;
  }
}

// ================= DOM =================
document.addEventListener("DOMContentLoaded", () => {

  // ---- BIENVENIDA ----
  Swal.fire({
    title: "👋 Bienvenido",
    html: `
      <div style="text-align:center">
        <p>Esta aplicación contiene dos ejercicios:</p>
        <ul style="list-style:none; padding:0">
          <li>⏱️ <strong>Cronómetro</strong>: interactúa con botones y checkbox.</li>
          <li>🧮 <strong>Sumatoria</strong>: calcula y avanza al siguiente número.</li>
        </ul>
        <p>✨ Explora libremente.</p>
      </div>
    `,
    icon: "info",
    confirmButtonText: "Entendido",
    customClass: {
      popup: "swal-centrado"
    }
  });


  // ---------- CRONÓMETRO ----------
  const cronometro = new Cronometro();
  const btnMostrar = document.getElementById("btnMostrar");
  const btnReiniciar = document.getElementById("btnReiniciar");
  const checkbox = document.getElementById("autoUpdateCrono");
  const logCrono = document.getElementById("logCronometro");

  let intervalo = null;

  function guardarHistorial(tipo, mensaje) {
    // Si hay mensaje de sistema, eliminarlo
    const mensajeSistema = logCrono.querySelector(".mensaje-sistema");
    if (mensajeSistema) {
      logCrono.innerHTML = "";
    }

    const ahora = new Date();

    logCrono.innerHTML += `
      <div style="margin-bottom:8px">
        <strong>${tipo}</strong><br>
        ${mensaje}<br>
        <small>📅 ${ahora.toLocaleTimeString()}</small>
      </div>
    `;

    if (logCrono.children.length > 6) {
      logCrono.removeChild(logCrono.firstElementChild);
    }
  }


  // Estado inicial
  checkbox.disabled = true;
  checkbox.checked = false;

  btnMostrar.addEventListener("click", () => {
    cronometro.mostrarTiempo();
    checkbox.disabled = false;

    guardarHistorial(
      "🖱️ Consulta manual",
      `⏱️ ${cronometro.pantalla.textContent}`
    );
  });


  btnReiniciar.addEventListener("click", () => {
    cronometro.reiniciar();
    clearInterval(intervalo);

    checkbox.checked = false;
    btnMostrar.disabled = false;

    logCrono.innerHTML = "<p class='mensaje-sistema'><em>Historial reiniciado</em></p>";
  });

  checkbox.addEventListener("change", function () {
    const tiempoActual = cronometro.pantalla.textContent;

    if (this.checked) {
      intervalo = setInterval(() => cronometro.mostrarTiempo(), 100);
      btnMostrar.disabled = true;

      guardarHistorial(
        "▶️ Automático iniciado",
        `⏱️ ${tiempoActual}`
      );
    } else {
      clearInterval(intervalo);
      btnMostrar.disabled = false;

      guardarHistorial(
        "⏹️ Automático detenido",
        `⏱️ ${tiempoActual}`
      );
    }
  });

  // ---------- SUMATORIA ----------
  const sumatoria = new Sumatoria(Math.floor(Math.random() * 10) + 1);

  const baseElem = document.getElementById("baseInicial");
  const actualElem = document.getElementById("numeroActual");
  const totalElem = document.getElementById("totalCalculos");
  const btnSumar = document.getElementById("btnSumar");
  const btnNuevo = document.getElementById("btnResetearSumatoria");
  const log = document.getElementById("logSumatoria");


  function guardarHistorialSumatoria(texto) {
    log.innerHTML += `
      <div style="margin-bottom:8px">
        ${texto}<br>
        <small>📅 ${new Date().toLocaleTimeString()}</small>
      </div>
    `;

    // Limitar historial
    if (log.children.length > 6) {
      log.removeChild(log.firstElementChild);
    }
  }

  function actualizar() {
    baseElem.textContent = sumatoria.baseOriginal;
    actualElem.textContent = sumatoria.numeroActual;
    totalElem.textContent = sumatoria.contador;
  }
  

  btnSumar.addEventListener("click", () => {
    const r = sumatoria.sumar();
    actualizar();

    guardarHistorialSumatoria(
      `<strong>Sumatoria(1…${r.numero})</strong> = ${r.sumatoria}<br>
      Próximo número: ${r.siguiente}`
    );
  });


  btnNuevo.addEventListener("click", () => {
    const nuevaBase = sumatoria.reiniciar();
    actualizar();

    log.innerHTML = `
      <p class="mensaje-sistema">
        <em>Nueva base generada: ${nuevaBase}</em>
      </p>
    `;
  });


  actualizar();
});
