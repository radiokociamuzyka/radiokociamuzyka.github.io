import { expect, test } from "vitest";
import { raised } from "../scripts/version.mjs";

test("a round on a released line gets the next one, only once", () => {
	expect(raised("0.7.48", "0.7.0", "minor")).toBe("0.8.0");
	expect(raised("0.8.0", "0.7.0", "minor")).toBe("0.8.0");
	expect(raised("0.8.0", "0.8.0", "minor")).toBe("0.9.0");
	expect(raised("1.7.0", "0.7.0", "minor")).toBe("1.7.0");
});
