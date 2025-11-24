/*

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
*/

async function actualizarUsuario() {
  const res = await fetch('/api/usuarioActual');
  const data = await res.json();

  // Si no hay usuario logeado → no hacemos nada
  if (!data.ok) return;

  // Tomamos los elementos del HTML
  const userName = document.getElementById('user-name');
  const userPhoto = document.getElementById('user-photo');
  const btnLogout = document.getElementById('btn-logout');

  // Si alguno NO existe, salimos sin hacer nada
  if (!userName || !userPhoto || !btnLogout) return;

  // ✔ Aqui ya es seguro usarlos
  userName.textContent = 'Hola ' + data.usuario;
  userPhoto.src = 'img/perfil_user.png';
  btnLogout.classList.remove('oculto');
}

actualizarUsuario();

// Tomamos los elementos del DOM
const btnLogout = document.getElementById('btn-logout');
const btnLogin = document.getElementById('btn-login');
const loginSection = document.getElementById('login');
const registroSection = document.getElementById('registro');
const contactoSection = document.getElementById('contacto');

// Logout
btnLogout?.addEventListener('click', async () => {
  const res = await fetch('/api/logout');
  const data = await res.json();

  if (data.ok) {
    // Limpiar interfaz
    document.getElementById('user-name').textContent = '';
    document.getElementById('user-photo').src = 'img/perfil_default.png';
    btnLogout.classList.add('oculto');
    btnLogin.classList.remove('oculto'); // mostrar login nuevamente
    alert('Sesión cerrada');
  }
});

// Mostrar u ocultar login
btnLogin?.addEventListener('click', () => {
  loginSection?.classList.toggle('oculto');
  registroSection?.classList.add('oculto'); // asegurar que registro esté oculto
});

// Mostrar u ocultar registro
document.getElementById('btn-registro')?.addEventListener('click', () => {
  registroSection?.classList.toggle('oculto');
  loginSection?.classList.add('oculto'); // asegurar que login esté oculto
});

// Mostrar u ocultar contacto
document.getElementById('btn-contacto')?.addEventListener('click', () => {
  contactoSection?.classList.toggle('oculto');
});
