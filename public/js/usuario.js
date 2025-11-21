// usuario.js
async function actualizarUsuario() {
  const res = await fetch('/api/usuarioActual');
  const data = await res.json();
  if (!data.ok) return;

  document.getElementById('user-name').textContent = 'Hola ' + data.usuario;
  document.getElementById('user-photo').src = 'img/perfil_user.png';
  document.getElementById('btn-logout').classList.remove('oculto');
}

document.getElementById('btn-logout')?.addEventListener('click', async () => {
  await fetch('/api/logout');
  location.reload();
});

document.getElementById('btn-login')?.addEventListener('click', () => {
  document.getElementById('login').classList.toggle('oculto');
});

document.getElementById('btn-registro')?.addEventListener('click', () => {
  document.getElementById('registro').classList.toggle('oculto');
});

document.getElementById('btn-contacto')?.addEventListener('click', () => {
  document.getElementById('contacto').classList.toggle('oculto');
});

actualizarUsuario();
