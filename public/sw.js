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
	await Promise.all(
		[...files].map(async (file) => {
			const answer = (await caches.match(file)) ? null : await fetch(file);
			if (answer?.ok) await keep(file, answer);
		}),
	);
	await keep(url, response); // last: a kept page has its files
}

self.addEventListener("install", (event) => {
	self.skipWaiting();
	event.waitUntil(Promise.allSettled(FRONT.map(keepPage)));
});

// A page says it is open (src/layouts/Layout.astro). One that was loaded before the worker could
// see it is kept now. The worker cannot find such pages by itself: while they load, Firefox
// does not name them.
self.addEventListener("message", (event) => {
	const { pathname } = new URL(event.source.url);
	event.waitUntil(
		(async () => {
			if (!(await caches.match(pathname))) await keepPage(pathname);
			await self.clients.claim();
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
