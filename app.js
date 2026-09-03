/* Registro do service worker. A pagina funciona sem este arquivo:
   o botao de acesso e um link HTML puro. */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(function () {});
  });
}
