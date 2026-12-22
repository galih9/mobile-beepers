import { describe, expect, it } from "vitest";
import { MODERN_DEMO_SONGS } from "../constants/demoSongs";
import { SUNNY_NAP_CHORDS, sunnyNapSong } from "../constants/sunnyNapDemo";
import type { NoteEvent } from "../types/music";

const notesInBar = (id: string, bar: number): Array<NoteEvent> => {
	const channel = sunnyNapSong.channels.find(
		(candidate) => candidate.id === id
	);
	return channel?.patterns[String(channel.barSequence[bar])]?.notes ?? [];
};

describe("Sunny Nap demo", () => {
	it("is a valid 24-bar slow modern song", () => {
		expect(MODERN_DEMO_SONGS).toContain(sunnyNapSong);
		expect(sunnyNapSong.bpm).toBeLessThanOrEqual(80);
		const ids = new Set<string>();
		for (const channel of sunnyNapSong.channels) {
			expect(channel.barSequence).toHaveLength(24);
			for (const pattern of Object.values(channel.patterns)) {
				for (const note of pattern.notes) {
					expect(ids.has(note.id)).toBe(false);
					ids.add(note.id);
					expect(note.step + note.duration).toBeLessThanOrEqual(16);
					const [low, high] = channel.type === "drum" ? [0, 7] : [36, 84];
					expect(note.pitch).toBeGreaterThanOrEqual(low);
					expect(note.pitch).toBeLessThanOrEqual(high);
				}
			}
		}
	});

	it("keeps chord tones on the beats and never overlaps the two melodies", () => {
		for (let bar = 0; bar < 24; bar += 1) {
			const piano = notesInBar("sn-piano", bar);
			const cat = notesInBar("sn-cat", bar);
			for (const note of [...piano, ...cat]) {
				if (note.step % 4 === 0) {
					expect(
						SUNNY_NAP_CHORDS[bar]?.[note.step < 8 ? 0 : 1].tones,
						`bar ${bar + 1} step ${note.step}`
					).toContain(note.pitch % 12);
				}
			}
			for (const note of piano) {
				const overlaps = cat.some(
					(other) =>
						other.step < note.step + note.duration &&
						note.step < other.step + other.duration
				);
				expect(overlaps, `bar ${bar + 1} step ${note.step}`).toBe(false);
			}
		}
	});

	it("uses no kick or snare", () => {
		for (let bar = 0; bar < 24; bar += 1) {
			for (const note of notesInBar("sn-percussion", bar)) {
				expect([0, 1]).not.toContain(note.pitch);
			}
		}
	});
});
