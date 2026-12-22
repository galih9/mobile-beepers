import { describe, expect, it } from "vitest";
import { renderSongToMidiBytes } from "../audio/midiExporter";
import { encodeAudioBufferToWav } from "../audio/wavExporter";
import { CAT_ISLAND_CHORDS, catIslandSong } from "../constants/catIslandDemo";
import { getDemoSongMetadata, MODERN_DEMO_SONGS } from "../constants/demoSongs";
import { getModernPresetById } from "../constants/modernPresets";
import type { Channel, NoteEvent } from "../types/music";

const channelById = (id: string): Channel => {
	const channel = catIslandSong.channels.find(
		(candidate) => candidate.id === id
	);
	if (!channel) {
		throw new Error(`missing channel ${id}`);
	}
	return channel;
};

const notesInBar = (channel: Channel, bar: number): Array<NoteEvent> =>
	channel.patterns[String(channel.barSequence[bar])]?.notes ?? [];

describe("meow presets", () => {
	it("open the filter from a closed mouth", () => {
		for (const id of ["modern-meow-lead", "modern-little-mew"]) {
			const modern = getModernPresetById(id)?.configuration.modern;
			expect(modern?.engine).toBe("meow");
			expect(modern?.filterEnv).toBeGreaterThan(0.5);
		}
	});
});

describe("Cat Island demo", () => {
	it("is a valid 16-bar modern song", () => {
		expect(MODERN_DEMO_SONGS).toContain(catIslandSong);
		expect(getDemoSongMetadata(catIslandSong.id).category).toBe("ambient");
		const ids = new Set<string>();
		for (const channel of catIslandSong.channels) {
			expect(channel.barSequence).toHaveLength(16);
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
		expect(renderSongToMidiBytes(catIslandSong).length).toBeGreaterThan(500);
	});

	it("keeps chord tones on the beats of both melodies", () => {
		for (const id of ["ci-cat", "ci-piano"]) {
			for (let bar = 0; bar < 16; bar += 1) {
				for (const note of notesInBar(channelById(id), bar)) {
					if (note.step % 4 === 0) {
						expect(
							CAT_ISLAND_CHORDS[bar]?.tones,
							`${id} bar ${bar + 1} step ${note.step}`
						).toContain(note.pitch % 12);
					}
				}
			}
		}
	});

	it("leaves room for the cat: no clashes, no kick or snare", () => {
		for (let bar = 0; bar < 16; bar += 1) {
			const cat = notesInBar(channelById("ci-cat"), bar);
			const chords = notesInBar(channelById("ci-piano-chords"), bar);
			if (cat.length > 0) {
				expect(Math.max(...chords.map((note) => note.pitch))).toBeLessThan(
					Math.min(...cat.map((note) => note.pitch))
				);
			}
			for (const note of notesInBar(channelById("ci-piano"), bar)) {
				const overlaps = cat.some(
					(other) =>
						other.step < note.step + note.duration &&
						note.step < other.step + other.duration
				);
				expect(overlaps, `bar ${bar + 1} step ${note.step}`).toBe(false);
			}
			for (const note of notesInBar(channelById("ci-percussion"), bar)) {
				expect([0, 1]).not.toContain(note.pitch);
			}
		}
	});
});

describe("Cat Island energy", () => {
	it("starts on a meow and keeps the melodies busy", () => {
		const cat = channelById("ci-cat");
		expect(notesInBar(cat, 0)[0]?.step).toBe(0);
		const melodyNotes = ["ci-cat", "ci-kitten", "ci-piano"]
			.flatMap((id) => Object.values(channelById(id).patterns))
			.reduce((total, pattern) => total + pattern.notes.length, 0);
		expect(melodyNotes / 16).toBeGreaterThan(6);
	});
});

describe("game loop WAV", () => {
	const buffer = {
		numberOfChannels: 1,
		sampleRate: 44_100,
		length: 100,
		getChannelData: () => new Float32Array(100),
	} as unknown as AudioBuffer;

	it("marks the whole file as a forward loop only when asked", async () => {
		expect(encodeAudioBufferToWav(buffer).size).toBe(44 + 200);

		const blob = encodeAudioBufferToWav(buffer, true);
		const view = new DataView(await blob.arrayBuffer());
		expect(view.byteLength).toBe(44 + 200 + 68);
		expect(view.getUint32(4, true)).toBe(view.byteLength - 8);
		const loop = 44 + 200;
		expect(view.getUint32(loop, false)).toBe(0x73_6d_70_6c); // "smpl"
		expect(view.getUint32(loop + 36, true)).toBe(1);
		expect(view.getUint32(loop + 52, true)).toBe(0);
		expect(view.getUint32(loop + 56, true)).toBe(99);
	});
});
