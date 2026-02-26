if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('ServiceWorker registrado com sucesso');
      })
      .catch(err => {
        console.log('Falha no registro do ServiceWorker: ', err);
      });
  });
}