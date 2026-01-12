let inventario = JSON.parse(localStorage.getItem("inventario")) || [];

const tabla = document.getElementById("tablaInventario");

function guardar() {
    localStorage.setItem("inventario", JSON.stringify(inventario));
}

/* =====================
   AGREGAR ITEM
===================== */
function agregarItem() {
    const descripcion = document.getElementById("descripcion").value.trim();
    const tipo = document.getElementById("tipo").value;
    const cantidad = Number(document.getElementById("cantidad").value);
    const minimo = Number(document.getElementById("minimo").value);

    if (!descripcion || cantidad < 0) {
        alert("Datos inválidos");
        return;
    }

    inventario.push({
        id: Date.now(),
        descripcion,
        tipo,
        cantidad,
        minimo,
        prestado: false,
        os: null,
        trabajador: null,
        fechaPrestamo: null
    });

    guardar();
    render();
}

/* =====================
   DEVOLVER HERRAMIENTA
===================== */
function devolver(id) {
    const item = inventario.find(i => i.id === id);

    if (!confirm(
        `¿Confirmar devolución?\n\nItem: ${item.descripcion}\nOS: ${item.os}\nTrabajador: ${item.trabajador}`
    )) return;

    item.prestado = false;
    item.os = null;
    item.trabajador = null;
    item.fechaPrestamo = null;
    item.cantidad += 1;

    guardar();
    alert("✔ Herramienta devuelta correctamente");
    render();
}

/* =====================
   ELIMINAR
===================== */
function eliminar(id) {
    if (!confirm("¿Eliminar este item?")) return;
    inventario = inventario.filter(i => i.id !== id);
    guardar();
    render();
}

/* =====================
   RENDER
===================== */
function render() {
    tabla.innerHTML = "";

    inventario.forEach(item => {
        const diasPrestado = item.fechaPrestamo
            ? Math.floor((Date.now() - item.fechaPrestamo) / 86400000)
            : 0;

        const retenido = diasPrestado > 7;

        tabla.innerHTML += `
            <tr>
                <td>${item.descripcion}</td>
                <td>${item.tipo.toUpperCase()}</td>
                <td>${item.cantidad}</td>
                <td>${item.os || "-"}</td>
                <td>${item.trabajador || "-"}</td>
                <td class="${retenido ? 'estado-retenido' : 'estado-prestado'}">
                    ${item.prestado ? (retenido ? 'RETENIDA ⚠️' : 'Prestada') : 'Disponible'}
                </td>
                <td class="acciones">
                    <button class="btn eliminar" onclick="eliminar(${item.id})">🗑</button>
                    ${item.prestado && item.tipo === 'herramienta'
                        ? `<button class="btn devolver" onclick="devolver(${item.id})">↩</button>`
                        : ""}
                </td>
            </tr>
        `;
    });
}

/* =====================
   FILTRAR
===================== */
function filtrarItems() {
    const texto = document.getElementById("buscador").value.toLowerCase();
    Array.from(tabla.children).forEach(row => {
        row.style.display = row.innerText.toLowerCase().includes(texto)
            ? ""
            : "none";
    });
}

/* =====================
   PDF
===================== */
function generarPDF() {
    window.print();
}

function volverDashboard() {
    window.location.href = "../dashboard/dashboard.html";
}

render();
