// carrito.js
async function renderCarrito() {
  const cont = document.getElementById('carrito-container');
  if (!cont) return;

  const res = await fetch('/api/carrito');
  const items = await res.json();

  if (!items || items.length === 0) {
    cont.innerHTML = '<h2>No hay productos en el carrito</h2>';
    return;
  }

  let total = 0;
  let html = `<table style="width:100%; background:#fff; border-collapse:collapse;">`;
  html += `<tr style="background:#0077b6; color:#fff;"><th>Imagen</th><th>Producto</th><th>Precio</th><th>Cantidad</th><th style="width:25%;">Acción</th></tr>`;

  items.forEach(it => {
    total += parseFloat(it.precio) * it.cantidad;
    html += `
      <tr>
        <td><img src="${it.imagen}"  style="align-item:center; width:140px;"></td>
        <td>${it.nombre}</td>
        <td>$${it.precio}</td>
        <td>${it.cantidad}</td>
        <td class="accion">
          <button class="product-card" onclick="eliminar(${it.id})">Eliminar</button>
          <button class="product-card" onclick="aumentarCantidad(${it.id})">Cantidad +1</button>
          <button class="product-card" onclick="reducirCantidad(${it.id})">Cantidad -1</button>
        </td>
      </tr>
    `;
  });

  html += `</table><div style="text-align:right; font-size: 30px;"><strong style="margin-right:30px">Total: $${total}</strong><button class="product-card" onclick="comprar()">Comprar</button>
  </div>`;
  cont.innerHTML = html;
}

async function eliminar(productoId) {

  const seguro = confirm("¿Estás seguro de que deseas eliminar este producto?");
  if (!seguro) return; // Si toca "Cancelar", no sigue

  const res = await fetch('/api/carrito/eliminar', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productoId })
  });
  const data = await res.json();
  if (data.ok) renderCarrito();
}

async function aumentarCantidad(productoId) {
  const res = await fetch('/api/carrito/aumentar', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productoId })
  });

  const data = await res.json();
  if (data.ok) renderCarrito();
}

async function reducirCantidad(productoId) {
  const res = await fetch('/api/carrito/reducir', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productoId })
  });
  const data = await res.json();
  if (data.ok) renderCarrito();
}


renderCarrito();
