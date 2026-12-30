// What gitrecon's watcher keeps about the organization (branch `data` of radiokociamuzyka/.github),
// read while the site is built. No data stops the build: the last good page stays online.
const DATA = "https://raw.githubusercontent.com/radiokociamuzyka/.github/data";
const DAY = 24 * 60 * 60 * 1000;

export type Repository = {
	name: string;
	url: string;
	description: string | null;
	language: string | null;
	topics: string[];
	stars: number;
	fork: boolean;
	archived: boolean;
	pushed_at: string;
};

type Event = { created_at: string };

async function read(path: string): Promise<string | null> {
	const response = await fetch(`${DATA}/${path}`);
	if (response.status === 404) return null;
	if (!response.ok) throw new Error(`${DATA}/${path}: ${response.status}`);
	return response.text();
}

export async function repositories(): Promise<Repository[]> {
	const text = await read("repos.json");
	if (text === null) throw new Error("the watcher's data has no repos.json");
	const repos: Repository[] = JSON.parse(text);
	return repos.sort((a, b) => b.pushed_at.localeCompare(a.pushed_at));
}

// "2026-12", "2026-11": the files that can hold the last `days` days
export function months(now: Date, days: number): string[] {
	const found = new Set<string>();
	for (let day = 0; day <= days; day++)
		found.add(new Date(now.getTime() - day * DAY).toISOString().slice(0, 7));
	return [...found];
}

export const since = (events: Event[], now: Date, days: number) =>
	events.filter(
		({ created_at }) => now.getTime() - Date.parse(created_at) <= days * DAY,
	).length;

export async function eventsOfLast(
	days: number,
	now = new Date(),
): Promise<number> {
	// a month without events has no file
	const files = await Promise.all(
		months(now, days).map((month) => read(`events/${month}.jsonl`)),
	);
	const events = files.flatMap((text) =>
		(text ?? "").split("\n").filter(Boolean),
	);
	return since(
		events.map((line) => JSON.parse(line)),
		now,
		days,
	);
}
