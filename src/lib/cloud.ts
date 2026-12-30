// The cloud of emojis behind the entrance's card: 81 of them on a turning ball so large that
// the visitor stands inside of it. LoadingScreen.vue of FRONTEND-www.sms.ngo used TagCloud.
export type Point = [x: number, y: number, z: number];

// `count` points spread evenly over a ball of radius 1 (a Fibonacci sphere)
export const ball = (count: number): Point[] =>
	Array.from({ length: count }, (_, i) => {
		const y = 1 - (2 * (i + 0.5)) / count;
		const ring = Math.sqrt(1 - y * y);
		const turn = i * Math.PI * (3 - Math.sqrt(5));
		return [Math.cos(turn) * ring, y, Math.sin(turn) * ring];
	});

// turned by `a` around the upright axis and by `b` around the level one
export function turned([x, y, z]: Point, a: number, b: number): Point {
	const x1 = x * Math.cos(a) + z * Math.sin(a);
	const z1 = z * Math.cos(a) - x * Math.sin(a);
	return [
		x1,
		y * Math.cos(b) - z1 * Math.sin(b),
		y * Math.sin(b) + z1 * Math.cos(b),
	];
}

// some of `all`, each once, by chance
export function some<T>(all: T[], count: number): T[] {
	const left = [...all];
	return Array.from(
		{ length: Math.min(count, left.length) },
		() => left.splice(Math.floor(Math.random() * left.length), 1)[0],
	);
}

// fills `sky` and returns what stops it
export async function fly(sky: HTMLElement): Promise<() => void> {
	const { default: emojis } = await import("../data/emojis.json");
	const points = ball(81);
	const marks = some(emojis, points.length).map((emoji) => {
		const mark = document.createElement("span");
		mark.textContent = emoji;
		return mark;
	});
	sky.replaceChildren(...marks);

	const draw = (seconds: number) => {
		const radius = Math.max(sky.clientWidth, sky.clientHeight) * 0.6;
		points.forEach((point, i) => {
			const [x, y, z] = turned(point, -seconds * 0.35, seconds * 0.2);
			const near = 2 / (2 - z); // from 2/3 far away to 2 close by
			marks[i].style.transform =
				`translate(-50%, -50%) translate(${x * near * radius}px, ${y * near * radius}px) scale(${near})`;
			marks[i].style.opacity = String(Math.min(1, near * near * 0.4));
		});
	};

	const still = window.matchMedia("(prefers-reduced-motion: reduce)");
	let request = 0;
	const frame = (time: number) => {
		draw(time / 1000);
		if (!still.matches) request = requestAnimationFrame(frame);
	};
	const start = () => {
		cancelAnimationFrame(request);
		request = requestAnimationFrame(frame);
	};
	still.addEventListener("change", start);
	start();
	return () => {
		cancelAnimationFrame(request);
		still.removeEventListener("change", start);
		sky.replaceChildren();
	};
}
