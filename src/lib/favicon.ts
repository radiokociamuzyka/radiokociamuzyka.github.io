// The small icons of other sites, taken while this site is built: nobody is told of a visit.

// An .ico holds the same picture in several sizes, up to 200 KB of them. This keeps the one
// nearest to `size` pixels: fewer pixels are what the footer wants to show.
export function onePicture(ico: Uint8Array, size = 16): Uint8Array | null {
	const view = new DataView(ico.buffer, ico.byteOffset, ico.byteLength);
	if (ico.length < 22 || view.getUint32(0, true) !== 0x00010000) return null;
	const pictures = Array.from({ length: view.getUint16(4, true) }, (_, i) => {
		const at = 6 + i * 16;
		if (at + 16 > ico.length) return null;
		return {
			at,
			width: view.getUint8(at) || 256, // 0 stands for 256
			bytes: view.getUint32(at + 8, true),
			start: view.getUint32(at + 12, true),
		};
	}).filter((one) => one !== null && one.start + one.bytes <= ico.length);
	const [best] = pictures.sort(
		(a, b) => Math.abs(a.width - size) - Math.abs(b.width - size),
	);
	if (!best) return null;
	const out = new Uint8Array(22 + best.bytes);
	out.set(ico.subarray(0, 6));
	out.set(ico.subarray(best.at, best.at + 16), 6);
	out.set(ico.subarray(best.start, best.start + best.bytes), 22);
	const header = new DataView(out.buffer);
	header.setUint16(4, 1, true);
	header.setUint32(18, 22, true);
	return out;
}

const asked = new Map<string, Promise<string | null>>();

async function ask(url: string): Promise<string | null> {
	try {
		const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
		if (!response.ok) return null;
		const picture = onePicture(new Uint8Array(await response.arrayBuffer()));
		return (
			picture &&
			`data:image/x-icon;base64,${Buffer.from(picture).toString("base64")}`
		);
	} catch {
		return null; // an ornament does not stop the build
	}
}

// asked once for all pages; null when the place gives no icon
export function favicon(url: string): Promise<string | null> {
	const found = asked.get(url) ?? ask(url);
	asked.set(url, found);
	return found;
}
