const PERMISOS = {
  admin_panel: ["Jefe"],
  crear_usuario: ["Jefe"],
  eliminar_usuario: ["Jefe"],
  ver_auditoria: ["Jefe", "Supervisor"]
};

function tienePermiso(accion) {
  const sesion = JSON.parse(localStorage.getItem("usuarioLogueado")); // <- cambio aquí
  if (!sesion) return false;
  return PERMISOS[accion]?.includes(sesion.rol);
}
