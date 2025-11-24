// productos.js
async function cargarProductos() {
  const res = await fetch('/api/productos');
  const productos = await res.json();
  const cont = document.getElementById('lista-productos');
  if (!cont) return;
  cont.innerHTML = '';

  productos.forEach(p => {
    cont.innerHTML += `
      <div class="product-card">
        <img src="${p.imagen}" alt="${p.nombre}" style="width:100%; height:160px; object-fit:cover; border-radius:8px;">
        <h3>${p.nombre}</h3>
        <p>$${p.precio}</p>
        <p>Stock: ${p.stock}</p>
        <button class="btn-add" data-id="${p.id}">Agregar al carrito</button>
      </div>
    `;
  });

  document.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.id;
      const res = await fetch('/api/carrito/agregar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productoId: id , cantidad:1 })
      });
      const data = await res.json();
      if (data.ok) 
        /*{
        parseInt(prompt(`Ingrese una cantidad a comprar. No debe superar ${p.stock}`))
      }*/

      
        
        alert('Producto agregado al carrito');
      else alert(data.mensaje || 'Error');
    });
  });
}

cargarProductos();
