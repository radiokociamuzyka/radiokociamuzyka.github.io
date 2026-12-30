// Links between the repository's own Markdown files: each has to lead to something that exists.
//   node scripts/links.mjs      (review/markdown)
// Addresses on the net are left alone: they fail for reasons that are not ours.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";

// the targets of [text](target), code left out
export function targets(markdown) {
	const text = markdown
		.replace(/^(```|~~~)[\s\S]*?^\1/gm, "")
		.replace(/`[^`\n]*`/g, "");
	return [...text.matchAll(/\]\(<?([^)\s>]+)>?(?:\s+"[^"]*")?\)/g)]
		.map(([, target]) => target)
		.filter((one) => !/^([a-z][a-z+.-]*:|#|\/\/)/i.test(one))
		.map((one) => decodeURI(one.replace(/[#?].*$/, "")));
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const files = execFileSync("git", ["ls-files", "-z", "*.md"], {
		encoding: "utf8",
	})
		.split("\0")
		.filter((file) => file && existsSync(file));
	const lost = files.flatMap((file) =>
		targets(readFileSync(file, "utf8"))
			.filter(
				(one) =>
					!existsSync(
						one.startsWith("/") ? join(".", one) : join(dirname(file), one),
					),
			)
			.map((one) => `${file}: ${one} is not there`),
	);
	console.log(
		lost.join("\n") || `${files.length} files, every link leads somewhere`,
	);
	if (lost.length) process.exitCode = 1;
}
