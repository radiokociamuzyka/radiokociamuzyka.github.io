// The row of cats on the error pages: where each stands, sliding sideways without an end.
export const GAP = 2.2;
const SPEED = 0.6;

// how many it takes to fill `width` while they slide: one is always on its way in
export const heads = (width: number) => Math.ceil(width / GAP) + 2;

// The place of head `index` of `count` after `seconds`. The bounce follows from the place, so a
// head that leaves on one side comes back on the other without a jump of its neighbours.
export function place(
	index: number,
	count: number,
	seconds: number,
	direction: number,
): { x: number; y: number } {
	const row = count * GAP;
	const slid = index * GAP + direction * SPEED * seconds;
	const x = (((slid % row) + row) % row) - row / 2;
	return { x, y: Math.abs(Math.sin(seconds * 2 + x)) * 0.5 - 0.25 };
}
