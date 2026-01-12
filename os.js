// ============================
// SESIÓN
// ============================
const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));
if (!usuario) window.location.href = "../login/login.html";
const rolUsuario = usuario.rol;

// ============================
// ELEMENTOS
// ============================
const formOS = document.getElementById("formOS");
const tablaOS = document.getElementById("tablaOS");

// ============================
// DATA
// ============================
let ordenesServicio = JSON.parse(localStorage.getItem("ordenesServicio")) || [];

// ============================
// INIT
// ============================
document.addEventListener("DOMContentLoaded", renderOS);

// ============================
// REGISTRAR OS
// ============================
formOS.addEventListener("submit", (e) => {
    e.preventDefault();

    const nuevaOS = {
        numero: document.getElementById("osNumero").value.trim(),
        cliente: document.getElementById("osCliente").value.trim(),
        descripcion: document.getElementById("osDescripcion").value.trim(),
        fecha: new Date().toLocaleDateString("es-CL"),
        estado: "abierta"
    };

    ordenesServicio.push(nuevaOS);
    guardarOS();
    formOS.reset();
    renderOS();
});

// ============================
// RENDER TABLA
// ============================
function renderOS() {
    tablaOS.innerHTML = "";

    if (ordenesServicio.length === 0) {
        tablaOS.innerHTML = `
            <tr>
                <td colspan="6" class="tabla-vacia">
                    No hay Órdenes de Servicio registradas
                </td>
            </tr>
        `;
        return;
    }

    ordenesServicio.forEach((os, index) => {
        let acciones = "—";

        if (rolUsuario === "jefe" || rolUsuario === "supervisor") {
            acciones = `
                ${os.estado === "abierta"
                    ? `<button class="btn-cerrar" onclick="cerrarOS(${index})">Cerrar</button>`
                    : `<span class="estado-cerrada">Cerrada</span>`
                }
                <button class="btn-eliminar" onclick="eliminarOS(${index})">Eliminar</button>
            `;
        }

        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${os.numero}</td>
            <td>${os.cliente}</td>
            <td>${os.descripcion}</td>
            <td>${os.fecha}</td>
            <td>${os.estado}</td>
            <td class="acciones-os">${acciones}</td>
        `;

        tablaOS.appendChild(fila);
    });
}

// ============================
// ACCIONES
// ============================
function cerrarOS(index) {
    ordenesServicio[index].estado = "cerrada";
    guardarOS();
    renderOS();
}

function eliminarOS(index) {
    if (!confirm("¿Eliminar esta Orden de Servicio?")) return;
    ordenesServicio.splice(index, 1);
    guardarOS();
    renderOS();
}

function guardarOS() {
    localStorage.setItem("ordenesServicio", JSON.stringify(ordenesServicio));
}