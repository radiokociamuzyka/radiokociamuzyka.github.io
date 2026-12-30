// Where the cat stands and looks in each part of the page: the five sections of the first
// site (May 2025), the values as they were.
export type Pose = {
	rotation: [x: number, y: number, z: number];
	position: [x: number, y: number, z: number];
};

export const POSES: Pose[] = [
	{ rotation: [0, 0, 0], position: [0, 0, 0] },
	{ rotation: [0.2, Math.PI * 0.5, 0], position: [-1, 0.5, 0] },
	{ rotation: [-0.2, Math.PI, 0.1], position: [1, -0.5, 0.5] },
	{ rotation: [0, Math.PI * 1.5, -0.1], position: [0, 1, -0.5] },
	{ rotation: [0.3, Math.PI * 2, 0.2], position: [0, 0, -1] },
];

// the pose for how far the page is scrolled, 0 at the top and 1 at the bottom
export function poseAt(progress: number): Pose {
	const index = Math.floor(progress * POSES.length);
	return POSES[Math.min(Math.max(index, 0), POSES.length - 1)];
}

// how much of the way to its target something moves in `delta` seconds; the same path at any frame rate
export const approach = (delta: number, speed = 2) =>
	1 - Math.exp(-speed * delta);
