document.addEventListener("DOMContentLoaded", () => {
    const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));
    if (!usuario) {
        alert("No hay usuario logueado");
        window.location.href = "../login/login.html";
        return;
    }

    document.getElementById("usuarioInfo").textContent = 
        `${usuario.nombre} · ${usuario.rol.toUpperCase()}`;

    // Elementos del formulario
    const formRebaje = document.getElementById("formRebaje");
    const selectOS = document.getElementById("selectOS");
    const selectItem = document.getElementById("selectItem");
    const selectTrabajador = document.getElementById("selectTrabajador");
    const cantidadInput = document.getElementById("cantidad");
    const tablaRebajes = document.getElementById("tablaRebajes");
    const buscador = document.getElementById("buscadorRebajes");

    // Datos
    let inventario = JSON.parse(localStorage.getItem("inventario")) || [];
    let trabajadores = JSON.parse(localStorage.getItem("trabajadores")) || [];
    let ordenesServicio = JSON.parse(localStorage.getItem("ordenesServicio")) || [];
    let rebajes = JSON.parse(localStorage.getItem("rebajes")) || [];

    // ========================
    // CARGAR SELECTS
    // ========================
    function cargarSelects() {
        // OS abiertas
        selectOS.innerHTML = '<option value="">--Seleccionar OS--</option>';
        ordenesServicio.filter(os => os.estado === "abierta").forEach(os => {
            const option = document.createElement("option");
            option.value = os.descripcion; // guardamos nombre de OS
            option.textContent = `${os.descripcion}`;
            selectOS.appendChild(option);
        });

        // Items
        selectItem.innerHTML = '<option value="">--Seleccionar Item--</option>';
        inventario.forEach(item => {
            const option = document.createElement("option");
            option.value = item.descripcion;
            option.textContent = `${item.descripcion} (Stock: ${item.cantidad})`;
            selectItem.appendChild(option);
        });

        // Trabajadores
        selectTrabajador.innerHTML = '<option value="">--Seleccionar Trabajador--</option>';
        trabajadores.forEach(trab => {
            const option = document.createElement("option");
            option.value = trab.nombre;
            option.textContent = `${trab.nombre} (${trab.rol})`;
            selectTrabajador.appendChild(option);
        });
    }

    cargarSelects();

    // ========================
    // RENDER TABLA HISTORIAL
    // ========================
    function renderHistorial(filtro = "") {
        tablaRebajes.innerHTML = "";

        let listaFiltrada = rebajes;

        if (filtro.trim() !== "") {
            const f = filtro.toLowerCase();
            listaFiltrada = rebajes.filter(r =>
                r.os.toLowerCase().includes(f) ||
                r.trabajador.toLowerCase().includes(f)
            );
        }

        listaFiltrada.forEach(r => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${r.usuario}</td>
                <td>${r.os}</td>
                <td>${r.trabajador}</td>
                <td>${r.item}</td>
                <td>${r.cantidad}</td>
                <td>${r.fecha}</td>
            `;
            tablaRebajes.appendChild(tr);
        });
    }

    renderHistorial();

    // ========================
    // FILTRO BUSCADOR
    // ========================
    buscador.addEventListener("input", () => {
        renderHistorial(buscador.value);
    });

    // ========================
    // MANEJAR REBAJE
    // ========================
    formRebaje.addEventListener("submit", e => {
        e.preventDefault();

        const osSeleccionada = selectOS.value;
        const itemSeleccionado = selectItem.value;
        const trabajadorSeleccionado = selectTrabajador.value;
        const cantidad = Number(cantidadInput.value);

        if (!osSeleccionada || !itemSeleccionado || !trabajadorSeleccionado || cantidad <= 0) {
            alert("Completa todos los campos");
            return;
        }

        if (cantidad > 20) {
            alert("No puedes rebajar más de 20 items a la vez");
            return;
        }

        // Buscar item en inventario
        const itemObj = inventario.find(i => i.descripcion === itemSeleccionado);
        if (!itemObj) {
            alert("Item no encontrado en inventario");
            return;
        }

        if (cantidad > itemObj.cantidad) {
            alert(`No hay suficiente stock. Stock disponible: ${itemObj.cantidad}`);
            return;
        }

        // Rebajar del inventario
        itemObj.cantidad -= cantidad;
        localStorage.setItem("inventario", JSON.stringify(inventario));
        cargarSelects(); // actualizar select stock

        // Guardar rebaje
        const nuevoRebaje = {
            usuario: usuario.nombre,      // quien realiza el rebaje
            trabajador: trabajadorSeleccionado,
            os: osSeleccionada,
            item: itemSeleccionado,
            cantidad,
            fecha: new Date().toLocaleString()
        };

        rebajes.push(nuevoRebaje);
        localStorage.setItem("rebajes", JSON.stringify(rebajes));

        // Actualizar historial
        renderHistorial(buscador.value);

        // Limpiar cantidad
        cantidadInput.value = "";
    });

});