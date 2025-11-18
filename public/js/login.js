// login.js
document.getElementById('form-login').addEventListener('submit', async (e) => {
  e.preventDefault();
  const usuario = document.getElementById('usuario').value;
  const password = document.getElementById('password').value;

  const res = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario, password })
  });

  const data = await res.json();
  if (data.ok) {
    alert('Bienvenido ' + data.usuario);
    location.reload();
  } else {
    alert(data.mensaje || 'Error');
  }
});
