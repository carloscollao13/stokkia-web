/* =====================
   SESIÓN
===================== */

const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));
if (!usuario) window.location.href = "../login/login.html";

/* =====================
   STORAGE
===================== */

let inventario = JSON.parse(localStorage.getItem("inventario")) || [];
let vales = JSON.parse(localStorage.getItem("valesEntrada")) || [];

const form = document.getElementById("formEntrada");
const contenedorVales = document.getElementById("listadoVales");
const selectDescripcion = document.getElementById("descripcion");
const tipoItemSpan = document.getElementById("tipoItem");
const stockItemSpan = document.getElementById("stockItem");

/* =====================
   CARGAR SELECT DE ITEMS
===================== */

function cargarItemsSelect() {
    selectDescripcion.innerHTML = `<option value="">Selecciona un item</option>`;
    inventario.forEach(item => {
        selectDescripcion.innerHTML += `
            <option value="${item.id}">${item.descripcion} (${item.tipo.toUpperCase()}) - Stock: ${item.cantidad}</option>
        `;
    });
    // Limpiar info al recargar
    tipoItemSpan.textContent = "Tipo: -";
    stockItemSpan.textContent = "Stock actual: -";
}

/* =====================
   MOSTRAR INFO AL SELECCIONAR ITEM
===================== */

selectDescripcion.addEventListener("change", () => {
    const itemId = Number(selectDescripcion.value);
    const item = inventario.find(i => i.id === itemId);

    if (item) {
        tipoItemSpan.textContent = `Tipo: ${item.tipo.toUpperCase()}`;
        stockItemSpan.textContent = `Stock actual: ${item.cantidad}`;
        // Ajustar el tipo del formulario automáticamente
        document.getElementById("tipo").value = item.tipo;
    } else {
        tipoItemSpan.textContent = "Tipo: -";
        stockItemSpan.textContent = "Stock actual: -";
        document.getElementById("tipo").value = "";
    }
});

/* =====================
   REGISTRAR ENTRADA
===================== */

form.addEventListener("submit", e => {
    e.preventDefault();

    const vale = document.getElementById("vale").value.trim();
    const itemId = Number(selectDescripcion.value);
    const cantidad = Number(document.getElementById("cantidad").value);

    if (!vale || !itemId || cantidad <= 0) {
        alert("Completa todos los campos correctamente");
        return;
    }

    // Buscar item en inventario
    const itemInv = inventario.find(i => i.id === itemId);
    if (!itemInv) {
        alert("Item no encontrado en inventario");
        return;
    }

    // Buscar o crear vale
    let registroVale = vales.find(v => v.numero === vale);
    if (!registroVale) {
        registroVale = {
            numero: vale,
            usuario: usuario.nombre,
            fecha: new Date().toLocaleString(),
            items: []
        };
        vales.push(registroVale);
    }

    // Limite 15 items
    if (registroVale.items.length >= 15) {
        alert("Este vale ya alcanzó el máximo de 15 items");
        return;
    }

    // SUMAR cantidad al item existente
    itemInv.cantidad += cantidad;

    // Registrar item en vale
    registroVale.items.push({
        descripcion: itemInv.descripcion,
        tipo: itemInv.tipo,
        cantidad
    });

    // Guardar cambios
    localStorage.setItem("inventario", JSON.stringify(inventario));
    localStorage.setItem("valesEntrada", JSON.stringify(vales));

    form.reset();
    cargarItemsSelect();
    renderVales();
});

/* =====================
   RENDER VALES
===================== */

function renderVales() {
    contenedorVales.innerHTML = "";

    vales.slice().reverse().forEach(v => {
        contenedorVales.innerHTML += `
            <div class="vale">
                <div class="vale-header">
                    <strong>Vale Nº ${v.numero}</strong>
                    <span>${v.usuario} · ${v.fecha}</span>
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>Tipo</th>
                            <th>Descripción</th>
                            <th>Cantidad</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${v.items.map(i => `
                            <tr>
                                <td>${i.tipo}</td>
                                <td>${i.descripcion}</td>
                                <td>${i.cantidad}</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        `;
    });
}

/* =====================
   UTILS
===================== */

function volverDashboard() {
    window.location.href = "../dashboard/dashboard.html";
}

/* =====================
   INIT
===================== */

cargarItemsSelect();
renderVales();
