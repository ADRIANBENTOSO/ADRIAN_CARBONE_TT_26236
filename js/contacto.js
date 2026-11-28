import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
  const carrito = obtenerCarrito();
  actualizarContador(carrito);

  const formulario = document.getElementById("form-contacto");

  if (formulario) {
    formulario.addEventListener("submit", async (e) => {
      e.preventDefault();

      const datos = new FormData(formulario);

      try {
        const respuesta = await fetch(formulario.action, {
          method: formulario.method,
          body: datos,
          headers: {
            Accept: "application/json",
          },
        });

        if (respuesta.ok) {
          Swal.fire({
            icon: "success",
            title: "¡Mensaje enviado!",
            text: "Gracias por escribirnos a El cafecito de Adrián. Te responderemos pronto.",
            confirmButtonColor: "#e6a15c",
          });
          formulario.reset();
        } else {
          Swal.fire({
            icon: "error",
            title: "Hubo un problema",
            text: "No se pudo enviar el formulario. Revisa los campos e intenta nuevamente.",
          });
        }
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Error de conexión",
          text: "Verifica tu conexión a internet e intenta de nuevo.",
        });
      }
    });
  }
});
