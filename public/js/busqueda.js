//Apretás el botón, agarra lo que escribiste en el buscador y te lleva a otra página mostrando esos resultados.

document.getElementById('search-btn').addEventListener('click', () => {
  const query = document.getElementById('search-input').value;
  // Redirige a la página de resultados con el texto como parámetro GET
  window.location.href = `/resultados?texto=${encodeURIComponent(query)}`;
});