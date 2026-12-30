// The fingerprint of the entrance's notice, in all languages together: whoever read it in one
// is not asked in the other, and a changed text is shown again. Used while the site is built.
import { createHash } from "node:crypto";

export const fingerprint = (...texts: string[]) =>
	createHash("sha256").update(texts.join("\0")).digest("hex").slice(0, 16);
