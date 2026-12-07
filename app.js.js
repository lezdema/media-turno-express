const medicos = [
  {
    id: 1,
    nombre: "Dr. Carlos Gómez",
    especialidad: "Dermatología",
    cmp: "CMP 54321",
    sede: "San Isidro",
    seguros: ["Pacífico EPS", "Particular"],
    copago: "S/ 35.00 con EPS",
    horarios: ["Mañana 10:00 AM", "Mañana 05:00 PM", "Jueves 11:30 AM"]
  },
  {
    id: 2,
    nombre: "Dra. Elena Torres",
    especialidad: "Cardiología",
    cmp: "CMP 67890",
    sede: "Miraflores",
    seguros: ["Rimac EPS", "Pacífico EPS", "Particular"],
    copago: "S/ 40.00 con EPS",
    horarios: ["Mañana 09:00 AM", "Viernes 04:00 PM"]
  },
  {
    id: 3,
    nombre: "Dr. Luis Paredes",
    especialidad: "Medicina General",
    cmp: "CMP 41235",
    sede: "San Isidro",
    seguros: ["Pacífico EPS", "Rimac EPS", "Particular"],
    copago: "S/ 25.00 con EPS",
    horarios: ["Hoy 06:30 PM", "Mañana 08:30 AM", "Mañana 12:00 PM"]
  }
];

let citasReservadas = [];

const grid = document.getElementById("doctorsGrid");
const contador = document.getElementById("contadorResultados");
const modal = document.getElementById("bookingModal");
const modalBody = document.getElementById("modalBody");

function renderMedicos(lista) {
  contador.textContent = `${lista.length} médico(s) encontrado(s)`;
  if (lista.length === 0) {
    grid.innerHTML = `<p>No encontramos especialistas con esos filtros. Intenta ampliar tu búsqueda.</p>`;
    return;
  }

  grid.innerHTML = lista.map(doc => `
    <article class="doctor-card">
      <div>
        <h3>${doc.nombre}</h3>
        <p style="color:#525252">${doc.especialidad} • ${doc.cmp} • Sede ${doc.sede}</p>
        <span class="badge-eps">✔ ${doc.seguros.join(" / ")} (${doc.copago})</span>
      </div>
      <div>
        <strong style="font-size:0.85rem; color:#525252;">Horarios disponibles:</strong>
        <div class="slots-list">
          ${doc.horarios.map(hora => `
            <button class="slot-btn" onclick="abrirReserva(${doc.id}, '${hora}')">${hora}</button>
          `).join("")}
        </div>
      </div>
    </article>
  `).join("");
}

document.getElementById("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const esp = document.getElementById("especialidad").value;
  const seg = document.getElementById("seguro").value;
  const sed = document.getElementById("sede").value;

  const filtrados = medicos.filter(m =>
    (esp === "todas" || m.especialidad === esp) &&
    (seg === "todos" || m.seguros.includes(seg)) &&
    (sed === "todas" || m.sede === sed)
  );
  renderMedicos(filtrados);
});

window.abrirReserva = function(docId, horario) {
  const doc = medicos.find(m => m.id === docId);
  modalBody.innerHTML = `
    <h3 style="margin-bottom:8px;">Confirmar Cita Rápida</h3>
    <p style="font-size:0.9rem; color:#525252; margin-bottom:16px;">
      <strong>${doc.nombre}</strong> (${doc.especialidad})<br>
      Sede ${doc.sede} • <strong>${horario}</strong>
    </p>
    <form id="confirmForm">
      <div class="form-field">
        <label>DNI del Paciente</label>
        <input type="text" id="dniPaciente" maxlength="8" pattern="[0-9]{8}" placeholder="Ej. 71234567" required />
      </div>
      <div class="form-field">
        <label>Nombre Completo</label>
        <input type="text" id="nombrePaciente" placeholder="Ej. Valeria Mendoza" required />
      </div>
      <div class="form-field">
        <label>Celular (para recordatorio SMS)</label>
        <input type="tel" id="celPaciente" maxlength="9" placeholder="Ej. 987654321" required />
      </div>
      <button type="submit" class="btn-primary" style="width:100%;">Confirmar Cita Ahora</button>
    </form>
  `;
  modal.classList.remove("hidden");

  document.getElementById("confirmForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const paciente = document.getElementById("nombrePaciente").value;
    citasReservadas.push({ doc: doc.nombre, esp: doc.especialidad, horario, paciente });
    document.getElementById("btnVerCita").textContent = `Mis Citas (${citasReservadas.length})`;

    modalBody.innerHTML = `
      <div style="text-align:center; padding:12px 0;">
        <div style="font-size:2.5rem; color:#198038;">✔</div>
        <h3>¡Cita Confirmada!</h3>
        <p style="margin:10px 0; color:#525252;">
          Paciente: <strong>${paciente}</strong><br>
          Especialista: <strong>${doc.nombre}</strong><br>
          Fecha y hora: <strong>${horario}</strong>
        </p>
        <button onclick="cerrarModal()" class="btn-primary" style="margin-top:12px; width:100%;">Listo</button>
      </div>
    `;
  });
};

window.cerrarModal = () => modal.classList.add("hidden");
document.getElementById("closeModal").addEventListener("click", cerrarModal);

// Carga inicial
renderMedicos(medicos);