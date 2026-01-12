// Toggle mostrar/ocultar contraseña
const toggleBtn = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

toggleBtn.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleBtn.textContent = "🙈";
  } else {
    passwordInput.type = "password";
    toggleBtn.textContent = "👁️";
  }
});

// Login funcional
document.getElementById("loginBtn").addEventListener("click", () => {
  const usuario = document.getElementById("usuario").value.trim();
  const password = document.getElementById("password").value.trim();
  const error = document.getElementById("error");

  if (!usuario || !password) {
    error.innerText = "Por favor complete todos los campos";
    return;
  }

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  // Crear usuario admin si no existe
  if (!usuarios.some(u => u.usuario === "admin")) {
    usuarios.push({ usuario: "admin", password: "admin123", rol: "Jefe" });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
  }

  // Buscar usuario
  const user = usuarios.find(u => u.usuario === usuario && u.password === password);

  if (!user) {
    error.innerText = "Usuario o contraseña incorrectos";
    return;
  }

  // Guardar sesión en la clave que usa admin.js y permiso.js
  localStorage.setItem("sesion", JSON.stringify(user));

  // Redirigir según rol
  if (user.rol === "Jefe") {
    window.location.href = "../admin/admin.html"; // ruta relativa correcta
  } else {
    window.location.href = "../dashboard/dashboard.html";
  }
});