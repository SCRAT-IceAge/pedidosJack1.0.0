
document.getElementById('search-btn').addEventListener('click', () => {
  const query = document.getElementById('search-input').value;
  // Redirige a la página de resultados con el texto como parámetro GET
  window.location.href = `/resultados?texto=${encodeURIComponent(query)}`;
});