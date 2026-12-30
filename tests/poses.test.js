import { expect, test } from "vitest";
import { approach, POSES, poseAt } from "../src/lib/poses";

test("the page's scroll picks the pose, the ends included", () => {
	expect(poseAt(0)).toBe(POSES[0]);
	expect(poseAt(0.5)).toBe(POSES[2]);
	expect(poseAt(1)).toBe(POSES[4]);
	// a page pulled past its ends, as phones let you
	expect(poseAt(-0.1)).toBe(POSES[0]);
	expect(poseAt(1.1)).toBe(POSES[4]);
});

test("the way to a pose does not depend on the frame rate", () => {
	const left = (frames) => (1 - approach(1 / frames)) ** frames;
	expect(left(30)).toBeCloseTo(left(144), 10);
});
