// Share+ — enregistrement PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {
      // L'application reste utilisable même si le service worker ne s'enregistre pas.
    });
  });
}
