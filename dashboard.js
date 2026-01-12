/* ===========================
   PROTECCIÓN DE SESIÓN
=========================== */

const sesion = JSON.parse(localStorage.getItem("sesion"));
if (!sesion) {
    window.location.href = "/login/login.html";
}

/* ADAPTADOR: compatibilidad con tu código */
const usuario = {
    nombre: sesion.usuario,
    rol: sesion.rol
};

/* ===========================
   INFO USUARIO
=========================== */

const usuarioInfo = document.getElementById("usuarioInfo");
usuarioInfo.textContent = `${usuario.nombre} · ${usuario.rol.toUpperCase()}`;

/* ===========================
   PERMISOS POR ROL
=========================== */

const permisos = {
    Jefe: ["inventario", "os", "entrada", "trabajadores", "rebaje"],
    Supervisor: ["inventario", "os", "entrada", "rebaje"],
    Bodeguero: ["inventario", "entrada", "rebaje"]
};

function irA(modulo) {
    if (!permisos[usuario.rol].includes(modulo)) {
        alert("No tienes permiso para acceder a este módulo");
        return;
    }

    const rutas = {
        inventario: "../inventario/inventario.html",
        os: "../os/os.html",
        entrada: "../entrada/entrada.html",
        trabajadores: "../trabajadores/trabajadores.html",
        rebaje: "../rebaje/rebaje.html"
    };

    location.href = rutas[modulo];
}

/* ===========================
   DATOS DEL SISTEMA
=========================== */

const inventario = JSON.parse(localStorage.getItem("inventario")) || [];
const ordenesServicio = JSON.parse(localStorage.getItem("ordenesServicio")) || [];
const trabajadores = JSON.parse(localStorage.getItem("trabajadores")) || [];
const rebajes = JSON.parse(localStorage.getItem("rebajes")) || [];

/* ===========================
   RESUMEN
=========================== */

const invCount = document.getElementById("invCount");
const trabCount = document.getElementById("trabCount");
const osCount = document.getElementById("osCount");

invCount.textContent = inventario.length;
trabCount.textContent = trabajadores.length;

const abiertas = ordenesServicio.filter(o => o.estado === "abierta").length;
const cerradas = ordenesServicio.filter(o => o.estado === "cerrada").length;
osCount.textContent = `${abiertas} abiertas / ${cerradas} cerradas`;

/* ===========================
   STOCK MÍNIMO
=========================== */

const stockMinimoTexto = document.getElementById("stockMinimoTexto");

const bajoMinimo = inventario.filter(i => i.cantidad <= i.minimo);
stockMinimoTexto.textContent = bajoMinimo.length
    ? `${bajoMinimo.length} items bajo mínimo`
    : "Sin alertas";

/* ===========================
   OS - GRÁFICOS
=========================== */

const carrusel = document.getElementById("carruselGraficos");

ordenesServicio
    .filter(os => os.estado === "abierta")
    .forEach(os => {

        const consumo = rebajes
            .filter(r => r.os === os.descripcion)
            .reduce((s, r) => s + r.cantidad, 0);

        const meta = os.meta || consumo + 50;
        const porcentaje = (consumo / meta) * 100;

        const card = document.createElement("div");
        card.className = "os-card";
        if (porcentaje >= 80) card.classList.add("critica");

        card.innerHTML = `
            <h3>${os.descripcion}</h3>
            <canvas width="150" height="150"></canvas>
            <p><strong>${Math.round(porcentaje)}%</strong> consumido</p>
        `;

        card.onclick = () =>
            alert(
                `OS: ${os.descripcion}\n` +
                `Consumido: ${consumo}\n` +
                `Meta: ${meta}`
            );

        carrusel.appendChild(card);

        new Chart(card.querySelector("canvas"), {
            type: "doughnut",
            data: {
                datasets: [{
                    data: [consumo, meta - consumo],
                    backgroundColor: ["#0a2a43", "#dce2ea"]
                }]
            },
            options: {
                cutout: "65%",
                plugins: { legend: { display: false } }
            }
        });
    });