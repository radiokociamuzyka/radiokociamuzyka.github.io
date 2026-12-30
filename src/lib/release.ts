// Which release this build belongs to, read from git while the site is built.
import { execFileSync } from "node:child_process";

// Each release is one merge on `releasing`, which the site is built from: the count grows by
// one per release and stays the same in the weekly rebuild. 0 where there is no git.
export function releases(): number {
	try {
		return Number(
			execFileSync("git", ["rev-list", "--count", "--first-parent", "HEAD"], {
				encoding: "utf8",
			}),
		);
	} catch {
		return 0;
	}
}

// 1 to the right, -1 to the left: the other way in each next release
export const direction = (release: number): 1 | -1 =>
	release % 2 === 0 ? 1 : -1;
