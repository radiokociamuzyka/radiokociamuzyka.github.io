// The site without a network. FRONTEND-www.sms.ngo registered a service worker nobody wrote.
// Pages: the network first, the kept copy when it fails, so a release reaches everyone online.
// /_astro/ files: the kept copy first, their names change with what is in them.
// Other sites' files are none of its business.
const KEPT = "rkm-1";
const FRONT = ["/", "/pl/"];
const MOST = 60; // files of /_astro/, the oldest leave first

const isFile = (url) => new URL(url).pathname.startsWith("/_astro/");

async function keep(request, response) {
	const cache = await caches.open(KEPT);
	await cache.put(request, response);
	const files = (await cache.keys()).filter(({ url }) => isFile(url));
	for (const old of files.slice(0, Math.max(0, files.length - MOST)))
		await cache.delete(old);
}

// a page and the files it names
async function keepPage(url) {
	const response = await fetch(url);
	if (!response.ok) return;
	const files = new Set(
		(await response.clone().text()).match(/\/_astro\/[\w.~-]+/g),
	);
	await keep(url, response);
	await Promise.all(
		[...files].map(async (file) => {
			const answer = (await caches.match(file)) ? null : await fetch(file);
			if (answer?.ok) await keep(file, answer);
		}),
	);
}

self.addEventListener("install", (event) => {
	self.skipWaiting();
	event.waitUntil(
		(async () => {
			// the page that brought the worker was loaded before it
			const open = await self.clients.matchAll({ includeUncontrolled: true });
			const pages = new Set([
				...FRONT,
				...open.map(({ url }) => new URL(url).pathname),
			]);
			await Promise.allSettled([...pages].map(keepPage));
		})(),
	);
});

self.addEventListener("activate", (event) => {
	event.waitUntil(
		(async () => {
			for (const name of await caches.keys())
				if (name !== KEPT) await caches.delete(name);
			await self.clients.claim();
		})(),
	);
});

async function page(event) {
	const { request } = event;
	try {
		const response = await fetch(request);
		if (response.ok) event.waitUntil(keep(request.url, response.clone()));
		return response;
	} catch (error) {
		const { pathname } = new URL(request.url);
		const kept =
			(await caches.match(request.url, { ignoreSearch: true })) ??
			(await caches.match(pathname.startsWith("/pl/") ? "/pl/" : "/"));
		if (kept) return kept;
		throw error;
	}
}

async function file(event) {
	const { request } = event;
	const kept = await caches.match(request);
	if (kept) return kept;
	const response = await fetch(request);
	if (response.ok) event.waitUntil(keep(request, response.clone()));
	return response;
}

self.addEventListener("fetch", (event) => {
	const { request } = event;
	if (
		request.method !== "GET" ||
		new URL(request.url).origin !== location.origin
	)
		return;
	if (request.mode === "navigate") event.respondWith(page(event));
	else if (isFile(request.url)) event.respondWith(file(event));
});
