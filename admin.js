// ========================
// Verificar sesión
// ========================
const sesion = JSON.parse(localStorage.getItem("sesion"));
if (!sesion) {
  alert("Acceso denegado");
  window.location.href = "../login/login.html";
}

// ========================
// Variables globales
// ========================
let editIndex = null;

const cerrarBtn = document.getElementById("cerrarSesionBtn");
const guardarBtn = document.getElementById("guardarUsuarioBtn");
const usuarioInput = document.getElementById("nuevoUsuario");
const passwordInput = document.getElementById("nuevaPassword");
const rolInput = document.getElementById("nuevoRol");
const tbody = document.querySelector("#tablaUsuarios tbody");
const auditoriaDiv = document.getElementById("auditoria");

// ========================
// Cerrar sesión
// ========================
cerrarBtn.addEventListener("click", function() {
  localStorage.removeItem("sesion");
  alert("Sesión cerrada correctamente");
  window.location.href = "../login/login.html";
});

// ========================
// Crear / Editar usuario
// ========================
guardarBtn.addEventListener("click", function() {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const usuarioVal = usuarioInput.value.trim();
  const passwordVal = passwordInput.value.trim();
  const rolVal = rolInput.value;

  // Validaciones
  if (!usuarioVal || !passwordVal) { 
    alert("Complete todos los campos"); 
    return; 
  }

  if (passwordVal.length < 6) { 
    alert("La contraseña debe tener al menos 6 caracteres"); 
    return; 
  }

  if (editIndex !== null) {
    // Editar usuario
    const duplicado = usuarios.find((u, i) => u.usuario === usuarioVal && i !== editIndex);
    if (duplicado) { alert("Ya existe un usuario con ese nombre"); return; }

    const anterior = usuarios[editIndex];
    usuarios[editIndex] = { usuario: usuarioVal, password: passwordVal, rol: rolVal };
    registrarAuditoria(`Editó usuario ${anterior.usuario} → ${usuarioVal} (${rolVal})`);

    editIndex = null;
    guardarBtn.textContent = "Crear usuario";
    alert(`Usuario ${usuarioVal} editado correctamente`);
  } else {
    // Crear usuario
    const duplicado = usuarios.find(u => u.usuario === usuarioVal);
    if (duplicado) { alert("Ya existe un usuario con ese nombre"); return; }

    usuarios.push({ usuario: usuarioVal, password: passwordVal, rol: rolVal });
    registrarAuditoria(`Creó usuario ${usuarioVal} (${rolVal})`);
    alert(`Usuario ${usuarioVal} creado correctamente`);
  }

  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  // Limpiar formulario
  usuarioInput.value = "";
  passwordInput.value = "";
  rolInput.value = "Jefe";

  cargarUsuarios();
});

// ========================
// Cargar usuarios
// ========================
function cargarUsuarios() {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  tbody.innerHTML = "";

  usuarios.forEach((u, index) => {
    const tr = document.createElement("tr");

    const tdUsuario = document.createElement("td");
    tdUsuario.textContent = u.usuario;

    const tdRol = document.createElement("td");
    tdRol.textContent = u.rol;

    const tdAcciones = document.createElement("td");
    tdAcciones.classList.add("actions");

    const btnEditar = document.createElement("button");
    btnEditar.textContent = "✏️";
    btnEditar.classList.add("edit");
    btnEditar.addEventListener("click", () => editarUsuario(index));

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "🗑️";
    btnEliminar.classList.add("delete");
    btnEliminar.addEventListener("click", () => eliminarUsuario(index));

    tdAcciones.appendChild(btnEditar);
    tdAcciones.appendChild(btnEliminar);

    tr.appendChild(tdUsuario);
    tr.appendChild(tdRol);
    tr.appendChild(tdAcciones);

    tbody.appendChild(tr);
  });
}

// ========================
// Editar usuario
// ========================
function editarUsuario(index) {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const u = usuarios[index];
  usuarioInput.value = u.usuario;
  passwordInput.value = u.password;
  rolInput.value = u.rol;
  guardarBtn.textContent = "Guardar cambios";
  editIndex = index;
}

// ========================
// Eliminar usuario
// ========================
function eliminarUsuario(index) {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const eliminado = usuarios[index];

  if (!confirm(`¿Desea eliminar el usuario ${eliminado.usuario}?`)) return;

  usuarios.splice(index, 1);
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  registrarAuditoria(`Eliminó usuario ${eliminado.usuario} (${eliminado.rol})`);
  cargarUsuarios();
  alert(`Usuario ${eliminado.usuario} eliminado`);
}

// ========================
// Auditoría
// ========================
function registrarAuditoria(accion) {
  const log = JSON.parse(localStorage.getItem("auditoria")) || [];
  log.push({ 
      usuario: sesion.usuario, 
      accion, 
      fecha: new Date().toLocaleString() 
  });
  localStorage.setItem("auditoria", JSON.stringify(log));
  cargarAuditoria();
}

function cargarAuditoria() {
  const log = JSON.parse(localStorage.getItem("auditoria")) || [];
  auditoriaDiv.innerHTML = log.map(l =>
    `<p><b>${l.usuario}</b>: ${l.accion}<br><small>${l.fecha}</small></p>`
  ).join("");
}

// ========================
// Inicializar
// ========================
cargarUsuarios();
cargarAuditoria();