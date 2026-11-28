export const actualizarContador = (carrito) => {
  const contador = document.getElementById("contador-carrito");
  if (contador) {
    contador.textContent = carrito.length || "";
  }
};

export const mostrarMensaje = (texto) => {
  Swal.fire({
    icon: "success",
    title: texto,
    background: "#3e2723",
    color: "#faf3e0",
    iconColor: "#e6a15c",
    confirmButtonColor: "#e6a15c",
    timer: 1500,
    showConfirmButton: false,
  });
};
