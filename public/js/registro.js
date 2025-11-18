// registro.js
document.getElementById('form-registro').addEventListener('submit', async (e) => {
  e.preventDefault();
  const nombre = document.getElementById('reg-nombre').value;
  const email = document.getElementById('reg-email').value;
  const password = document.getElementById('reg-password').value;
  const msj = document.getElementById('mensaje-registro');

  try {
    const res = await fetch('/api/registro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, email, password })
    });

    const data = await res.json();
    msj.textContent = data.mensaje;
    msj.style.color = 'green';
    e.target.reset();
  } catch (err) {
    msj.textContent = 'Error al conectar';
    msj.style.color = 'red';
  }
});
