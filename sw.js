self.addEventListener('fetch', (event) => {
  // Huwag i-cache ang anumang requests sa iyong API
  if (event.request.url.includes('sportunes-api')) {
    event.respondWith(fetch(event.request));
  }
  // Para sa ibang files (HTML, CSS), gamitin ang default behavior (o cache)
});