self.addEventListener('install', (event) => {
	// Pré-cache mínimo (opcional)
	event.waitUntil(
		caches.open('perigo-cache-v1').then((cache) => cache.addAll([
			'./',
			'index.html',
			'anuncios.html',
			'manifest.json',
			'icons/icon-192.png.jpg',
			'icons/icon-512.png.png'
		]))
	);
});

self.addEventListener('activate', () => {
	// Limpeza simples de caches antigos
	const keep = new Set(['perigo-cache-v1']);
	caches.keys().then((keys) => keys.forEach((k) => {!keep.has(k) && caches.delete(k);}));
});

self.addEventListener('fetch', (event) => {
	// Estratégia cache-first com fallback a rede
	event.respondWith(
		caches.match(event.request).then((cached) => {
			return cached || fetch(event.request);
		})
	);
});


