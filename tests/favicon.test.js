import { afterEach, expect, test, vi } from "vitest";
import { favicon, onePicture } from "../src/lib/favicon";

// an .ico of pictures [width, bytes], each filled with its own width
function ico(...pictures) {
	const head = Buffer.alloc(6 + 16 * pictures.length);
	head.writeUInt16LE(1, 2);
	head.writeUInt16LE(pictures.length, 4);
	let start = head.length;
	pictures.forEach(([width, bytes], i) => {
		head.writeUInt8(width % 256, 6 + i * 16);
		head.writeUInt32LE(bytes, 6 + i * 16 + 8);
		head.writeUInt32LE(start, 6 + i * 16 + 12);
		start += bytes;
	});
	const bodies = pictures.map(([width, bytes]) =>
		Buffer.alloc(bytes, width % 256),
	);
	return new Uint8Array(Buffer.concat([head, ...bodies]));
}

test("the picture nearest to 16 pixels is kept, alone", () => {
	const one = onePicture(ico([256, 900], [16, 40], [32, 80]));
	expect(one).toEqual(ico([16, 40]));
	expect(onePicture(ico([256, 30]))).toEqual(ico([256, 30]));
});

test("what is not an icon is refused", () => {
	expect(onePicture(new TextEncoder().encode("<!doctype html><p>no"))).toBe(
		null,
	);
	expect(onePicture(ico([16, 40]).subarray(0, 30))).toBe(null);
});

afterEach(() => vi.unstubAllGlobals());

test("a place that does not answer stops nothing", async () => {
	vi.stubGlobal("fetch", () => Promise.reject(new Error("no network")));
	expect(await favicon("https://gone.example/favicon.ico")).toBe(null);
	vi.stubGlobal("fetch", async () => new Response("", { status: 404 }));
	expect(await favicon("https://none.example/favicon.ico")).toBe(null);
});
