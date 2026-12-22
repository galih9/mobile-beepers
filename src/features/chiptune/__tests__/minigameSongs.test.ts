import { describe, expect, it } from "vitest";
import { getDemoSongMetadata, MODERN_DEMO_SONGS } from "../constants/demoSongs";
import { MINIGAME_SONGS } from "../constants/minigames/minigameSongs";
import { parseChart, parseChord } from "../constants/minigames/sketch";
import type { Channel, NoteEvent, SongProject } from "../types/music";

const catOf = (song: SongProject): Channel => {
	const channel = song.channels.find((candidate) =>
		candidate.id.endsWith("-cat")
	);
	if (!channel) {
		throw new Error(`${song.title} has no cat`);
	}
	return channel;
};

const notesInBar = (channel: Channel, bar: number): Array<NoteEvent> =>
	channel.patterns[String(channel.barSequence[bar])]?.notes ?? [];

const loopSeconds = (song: SongProject): number =>
	(song.totalBars * song.beatsPerBar * 60) / song.bpm;

describe("song sketch notation", () => {
	it("reads chords and rejects unknown ones", () => {
		expect(parseChord("Bbmaj7").tones).toEqual([10, 2, 5, 9]);
		expect(parseChart("C | Dm7 G7").map((bar) => bar.length)).toEqual([1, 2]);
		expect(() => parseChord("Czzz")).toThrow();
	});
});

describe("mini-game songs", () => {
	it("has one different song for each of the eight games", () => {
		expect(MINIGAME_SONGS).toHaveLength(8);
		expect(new Set(MINIGAME_SONGS.map(({ song }) => song.id)).size).toBe(8);
		expect(new Set(MINIGAME_SONGS.map(({ song }) => song.bpm)).size).toBe(8);
		for (const { song } of MINIGAME_SONGS) {
			expect(MODERN_DEMO_SONGS).toContain(song);
			expect(getDemoSongMetadata(song.id).badge).toContain("Mini-game");
		}
	});

	it.each(MINIGAME_SONGS)("$game is a short, valid loop", ({ song }) => {
		expect(loopSeconds(song)).toBeGreaterThan(20);
		expect(loopSeconds(song)).toBeLessThan(45);
		const stepsPerBar = song.beatsPerBar * song.stepsPerBeat;
		const ids = new Set<string>();
		for (const channel of song.channels) {
			expect(channel.barSequence).toHaveLength(song.totalBars);
			for (const pattern of Object.values(channel.patterns)) {
				for (const note of pattern.notes) {
					expect(ids.has(note.id), note.id).toBe(false);
					ids.add(note.id);
					expect(note.step + note.duration, note.id).toBeLessThanOrEqual(
						stepsPerBar
					);
					const [low, high] = channel.type === "drum" ? [2, 6] : [36, 84];
					expect(note.pitch, note.id).toBeGreaterThanOrEqual(low);
					expect(note.pitch, note.id).toBeLessThanOrEqual(high);
				}
			}
		}
	});

	it.each(MINIGAME_SONGS)(
		"$game is led by a low cat from the first bar",
		({ song }) => {
			const cat = catOf(song);
			expect(cat.instrument.modern?.engine).toBe("meow");
			expect(notesInBar(cat, 0)[0]?.step).toBe(0);
			const bars = cat.barSequence.filter((index) => index > 0).length;
			expect(bars / song.totalBars).toBeGreaterThan(0.8);
			for (let bar = 0; bar < song.totalBars; bar += 1) {
				let end = 0;
				for (const note of notesInBar(cat, bar)) {
					expect(note.pitch, note.id).toBeLessThanOrEqual(76);
					expect(note.step, `${note.id} overlaps`).toBeGreaterThanOrEqual(end);
					end = note.step + note.duration;
				}
			}
		}
	);

	it.each(MINIGAME_SONGS)("$game brings its opening idea back", ({ song }) => {
		const cat = catOf(song);
		const shape = (bar: number): string =>
			JSON.stringify(
				notesInBar(cat, bar).map((note) => [note.step, note.pitch])
			);
		const later = Array.from({ length: song.totalBars - 1 }, (_, index) =>
			shape(index + 1)
		);
		expect(later).toContain(shape(0));
	});
});
