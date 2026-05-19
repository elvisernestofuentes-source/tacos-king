const botonesPedir = document.querySelectorAll(".btn-pedir");
const productoTexto = document.getElementById("productoTexto");
const pedidoWhatsApp = document.getElementById("pedidoWhatsApp");

let carrito = [];

botonesPedir.forEach(function (boton) {
  boton.addEventListener("click", function () {
    const card = boton.parentElement;

    const producto = card.getAttribute("data-producto");
    const precio = Number(card.getAttribute("data-precio"));

    const productoExistente = carrito.find(function (item) {
      return item.producto === producto;
    });

    if (productoExistente) {
      productoExistente.cantidad++;
    } else {
      carrito.push({
        producto: producto,
        precio: precio,
        cantidad: 1
      });
    }

    actualizarCarrito();
  });
});

function actualizarCarrito() {
  let textoPantalla = "";
  let mensajeWhatsApp = "Hola, quiero hacer este pedido:%0A%0A";
  let total = 0;

  if (carrito.length === 0) {
    productoTexto.innerHTML = "<p>Todavía no has seleccionado ningún producto.</p>";
    pedidoWhatsApp.href = "https://wa.me/5353739488";
    return;
  }

  carrito.forEach(function (item, index) {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;

    textoPantalla += `
      <div class="item-carrito">
        <p>
          ${item.cantidad} x ${item.producto} - $${subtotal}
        </p>

        <button onclick="quitarUno(${index})">
          Quitar 1
        </button>

        <button onclick="eliminarProducto(${index})">
          Eliminar
        </button>
      </div>
    `;

    mensajeWhatsApp += `${item.cantidad} x ${item.producto} - $${subtotal}%0A`;
  });

  textoPantalla += `
    <h3 class="total">TOTAL: $${total}</h3>
  `;

  mensajeWhatsApp += `%0ATOTAL: $${total}`;

  productoTexto.innerHTML = textoPantalla;

  pedidoWhatsApp.href =
    "https://wa.me/5353739488?text=" + mensajeWhatsApp;
}

function quitarUno(index) {
  carrito[index].cantidad--;

  if (carrito[index].cantidad <= 0) {
    carrito.splice(index, 1);
  }

  actualizarCarrito();
}

function eliminarProducto(index) {
  carrito.splice(index, 1);
  actualizarCarrito();
}