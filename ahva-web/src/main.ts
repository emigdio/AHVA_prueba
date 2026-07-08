// 1. Importar estilos de Bootstrap y sus iconos primero
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

// 2. Importar tu archivo de estilos personalizados (el que acabamos de limpiar)
import "./style.css";

// 3. Importar el JS de Bootstrap para componentes interactivos
import "bootstrap";

import "./style.css";

// Configura aquí la URL local o de producción de tu API en .NET
const API_URL = "http://localhost:5255/api/auth/login";

function inicializarFlujo() {
  const btnIniciarSesion = document.getElementById("btnIniciarSesion");
  const contenedorBienvenida = document.getElementById("contenedorBienvenida");
  const contenedorLogin = document.getElementById("contenedorLogin");
  const loginForm = document.getElementById(
    "loginForm",
  ) as HTMLFormElement | null;

  const btnTogglePass = document.querySelector(
    ".btn-toggle-pass",
  ) as HTMLSpanElement | null;
  const txtContrasena = document.getElementById(
    "txtContrasena",
  ) as HTMLInputElement | null;

  if (btnTogglePass && txtContrasena) {
    btnTogglePass.addEventListener("click", () => {
      // Obtenemos el icono interno
      const icono = btnTogglePass.querySelector("i");

      if (!icono) return;

      // Alternamos el tipo de atributo del input
      if (txtContrasena.type === "password") {
        txtContrasena.type = "text";
        // Cambiamos el icono a "ojo cerrado"
        icono.classList.remove("bi-eye");
        icono.classList.add("bi-eye-slash");
      } else {
        txtContrasena.type = "password";
        // Restauramos al icono de "ojo abierto"
        icono.classList.remove("bi-eye-slash");
        icono.classList.add("bi-eye");
      }
    });
  }

  // 1. Manejo del intercambio de pantallas (Bienvenida -> Login)
  if (btnIniciarSesion && contenedorBienvenida && contenedorLogin) {
    btnIniciarSesion.onclick = (e) => {
      e.preventDefault();
      contenedorBienvenida.classList.add("d-none");
      contenedorLogin.classList.remove("d-none");
    };
  }

  // 2. Manejo del Envío del Formulario a la API
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault(); // Evita que la página se recargue

      // Capturamos los inputs del DOM
      const txtUsuario = document.getElementById(
        "txtUsuario",
      ) as HTMLInputElement | null;
      const txtContrasena = document.getElementById(
        "txtContrasena",
      ) as HTMLInputElement | null;
      const btnIngresar = document.getElementById(
        "btnIngresar",
      ) as HTMLButtonElement | null;

      if (!txtUsuario || !txtContrasena) return;

      // Estructuramos el Body tal como lo espera tu DTO en el Controlador de .NET
      const loginPayload = {
        dni: txtUsuario.value.trim(),
        password: txtContrasena.value,
      };

      try {
        // Limpiamos errores previos antes de intentar una nueva petición
        ocultarErrores();

        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(loginPayload),
        });

        if (!response.ok) {
          // Si la API devuelve un 401 (Credenciales inválidas) u otros errores
          const errorData = await response.json().catch(() => ({}));

          // Evaluamos qué falló (aquí puedes adaptarlo según lo que mande tu API en .NET)
          mostrarErrores(errorData.tipoError);
          throw new Error(errorData.mensaje || "Error de autenticación");
        }

        const data = await response.json();
        if (data.token) {
          localStorage.setItem("token", data.token);
        }

        // === INTERCAMBIO TOTAL A LA PANTALLA DE DASHBOARD ===
        const contenedorLogin = document.getElementById("contenedorLogin");
        const contenedorDashboard = document.getElementById(
          "contenedorDashboard",
        );

        if (
          contenedorLogin &&
          contenedorDashboard //&&
          // sidebarDashboard &&
          // navNotificaciones &&
          // navOperador
        ) {
          // Ocultamos el bloque de login
          contenedorLogin.classList.add("d-none");

          contenedorDashboard.classList.remove("d-none");
        }
      } catch (error) {
        console.error(error);
      } finally {
        // Restauramos el botón a su estado original
        if (btnIngresar) {
          btnIngresar.disabled = false;
          btnIngresar.innerText = "Ingresar";
        }
      }
    });
  }
}

// Aseguramos el montaje en el DOM
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", inicializarFlujo);
} else {
  inicializarFlujo();
}

// Funciones auxiliares para controlar el DOM de los errores:
function mostrarErrores(tipoError?: string) {
  const groupUsuario = document.getElementById("groupUsuario");
  const errorUsuario = document.getElementById("errorUsuario");
  const groupContrasena = document.getElementById("groupContrasena");
  const errorContrasena = document.getElementById("errorContrasena");

  // Por defecto, si falla el login pintamos ambos en rojo como en tu captura de Figma
  if (groupUsuario && errorUsuario && groupContrasena && errorContrasena) {
    groupUsuario.classList.add("input-group-error");
    errorUsuario.classList.remove("d-none");

    groupContrasena.classList.add("input-group-error");
    errorContrasena.classList.remove("d-none");
  }
}

function ocultarErrores() {
  const elements = [
    ["groupUsuario", "errorUsuario"],
    ["groupContrasena", "errorContrasena"],
  ];
  elements.forEach(([groupId, errorId]) => {
    document.getElementById(groupId)?.classList.remove("input-group-error");
    document.getElementById(errorId)?.classList.add("d-none");
  });
}
