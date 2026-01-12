const form = document.getElementById("formTrabajador");
const tabla = document.getElementById("tablaTrabajadores");

let trabajadores = JSON.parse(localStorage.getItem("trabajadores")) || [];

document.addEventListener("DOMContentLoaded", mostrarTrabajadores);

form.addEventListener("submit", e => {
  e.preventDefault();

  const trabajador = {
    rut: rut.value.trim(),
    nombre: nombre.value.trim(),
    cargo: cargo.value.trim(),
    area: area.value.trim()
  };

  trabajadores.push(trabajador);
  localStorage.setItem("trabajadores", JSON.stringify(trabajadores));

  form.reset();
  mostrarTrabajadores();
});

function mostrarTrabajadores() {
  tabla.innerHTML = "";

  trabajadores.forEach((t, index) => {
    tabla.innerHTML += `
      <tr>
        <td>${t.rut}</td>
        <td>${t.nombre}</td>
        <td>${t.cargo}</td>
        <td>${t.area}</td>
        <td>
          <button class="btn-delete" onclick="eliminarTrabajador(${index})">
            Eliminar
          </button>
        </td>
      </tr>
    `;
  });
}

function eliminarTrabajador(index) {
  trabajadores.splice(index, 1);
  localStorage.setItem("trabajadores", JSON.stringify(trabajadores));
  mostrarTrabajadores();
}

/* AJUSTA LA RUTA SI TU DASHBOARD ESTÁ EN OTRA CARPETA */
function volverDashboard() {
  window.location.href = "../dashboard/dashboard.html";
}
