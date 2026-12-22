import type { Channel, NoteEvent, Pattern, SongProject } from "../types/music";
import { createModernSongChannel } from "./modernSongChannel";

/**
 * "Sunny Nap" — a 24-bar, 72 BPM D-major loop for a quiet island (1:20).
 *
 * Form A B A', eight bars each:
 *   A  D – Bm7 – G – A7sus | D – F#m7 – G Gm6 – D
 *   B  Em7 – A7 – F#m7 – Bm7 | Em7 – Gm6 – D – A7sus
 *
 * The piano carries a slow sigh: a long note, a step down, then a soft fall.
 * The second bar climbs back up, so every pair of bars breathes out and in. The
 * borrowed Gm6 gives the drowsy, late-afternoon colour. In B the cat hums the
 * same sigh low and half asleep while the piano only rocks underneath.
 */

interface NoteOptions {
	velocity?: number;
	/** Semitones the note droops by at its end */
	bend?: number;
}
type NoteTuple = [
	step: number,
	pitch: number,
	duration: number,
	options?: NoteOptions,
];
type Bar = Array<NoteTuple>;

export interface SunnyNapChord {
	name: string;
	bass: number;
	/** Rocking left hand, low to high */
	broken: [number, number, number];
	/** Pad notes */
	voicing: [number, number, number];
	/** Pitch classes that sound at home on strong beats */
	tones: Array<number>;
}

const D: SunnyNapChord = {
	name: "Dmaj9",
	bass: 38,
	broken: [45, 54, 57],
	voicing: [57, 61, 66],
	tones: [2, 6, 9, 1, 4],
};
const BM: SunnyNapChord = {
	name: "Bm7",
	bass: 47,
	broken: [54, 57, 62],
	voicing: [57, 62, 66],
	tones: [11, 2, 6, 9],
};
const G: SunnyNapChord = {
	name: "Gmaj7",
	bass: 43,
	broken: [50, 54, 59],
	voicing: [54, 59, 62],
	tones: [7, 11, 2, 6],
};
const ASUS: SunnyNapChord = {
	name: "A7sus",
	bass: 45,
	broken: [52, 55, 62],
	voicing: [55, 62, 64],
	tones: [9, 2, 4, 7],
};
const FSM: SunnyNapChord = {
	name: "F#m7",
	bass: 42,
	broken: [49, 52, 57],
	voicing: [57, 61, 64],
	tones: [6, 9, 1, 4],
};
const GM: SunnyNapChord = {
	name: "Gm6",
	bass: 43,
	broken: [50, 52, 58],
	voicing: [55, 58, 64],
	tones: [7, 10, 2, 4],
};
const EM: SunnyNapChord = {
	name: "Em7",
	bass: 40,
	broken: [47, 50, 55],
	voicing: [55, 59, 62],
	tones: [4, 7, 11, 2],
};
const A7: SunnyNapChord = {
	name: "A7",
	bass: 45,
	broken: [52, 55, 61],
	voicing: [55, 61, 64],
	tones: [9, 1, 4, 7],
};

type ChordBar = [firstHalf: SunnyNapChord, secondHalf: SunnyNapChord];

/** Two half-bar chords per bar */
export const SUNNY_NAP_CHORDS: Array<ChordBar> = [
	[D, D],
	[BM, BM],
	[G, G],
	[ASUS, ASUS],
	[D, D],
	[FSM, FSM],
	[G, GM],
	[D, D],
	[EM, EM],
	[A7, A7],
	[FSM, FSM],
	[BM, BM],
	[EM, EM],
	[GM, GM],
	[D, D],
	[ASUS, ASUS],
	[D, D],
	[BM, BM],
	[G, G],
	[ASUS, ASUS],
	[D, D],
	[FSM, FSM],
	[G, GM],
	[D, ASUS],
];
const TOTAL_BARS = SUNNY_NAP_CHORDS.length;

const soft: NoteOptions = { velocity: 0.68 };
const warm: NoteOptions = { velocity: 0.94 };

const PIANO_TUNE: Record<number, Bar> = {
	0: [
		[0, 78, 5, warm],
		[6, 76, 2, soft],
		[8, 69, 7],
	],
	1: [
		[4, 74, 2, soft],
		[6, 76, 2],
		[8, 78, 6],
	],
	2: [
		[0, 79, 5, warm],
		[6, 78, 2, soft],
		[8, 71, 7],
	],
	3: [
		[4, 74, 2, soft],
		[6, 76, 2],
		[8, 76, 5],
	],
	4: [
		[0, 78, 5, warm],
		[6, 76, 2, soft],
		[8, 69, 4],
		[12, 74, 4, soft],
	],
	5: [
		[0, 73, 6],
		[6, 76, 2, soft],
		[8, 73, 6, soft],
	],
	6: [
		[0, 71, 4],
		[4, 74, 2, soft],
		[6, 71, 2, soft],
		[8, 70, 4],
		[12, 74, 3, soft],
	],
	7: [[0, 69, 7, soft]],
	15: [
		[8, 69, 2, soft],
		[10, 71, 2, soft],
		[12, 74, 2],
		[14, 76, 2],
	],
	16: [
		[0, 78, 5, warm],
		[6, 76, 2, soft],
		[8, 69, 7],
	],
	17: [
		[4, 74, 2, soft],
		[6, 76, 2],
		[8, 78, 6],
	],
	18: [
		[0, 79, 5, warm],
		[6, 78, 2, soft],
		[8, 71, 7],
	],
	19: [
		[4, 74, 2, soft],
		[6, 76, 2],
		[8, 81, 7, warm],
	],
	20: [
		[0, 78, 5, warm],
		[6, 76, 2, soft],
		[8, 69, 4],
		[12, 74, 4, soft],
	],
	21: [
		[0, 73, 6],
		[6, 76, 2, soft],
		[8, 73, 6, soft],
	],
	22: [
		[0, 71, 4],
		[4, 74, 2, soft],
		[6, 71, 2, soft],
		[8, 70, 6],
	],
	23: [[0, 69, 7, soft]],
};

const CAT_TUNE: Record<number, Bar> = {
	7: [
		[8, 66, 2, soft],
		[10, 64, 2, soft],
		[12, 62, 4, { velocity: 0.62, bend: -2 }],
	],
	8: [
		[0, 67, 5],
		[6, 66, 2, soft],
		[8, 64, 6],
	],
	9: [
		[0, 64, 3, soft],
		[4, 67, 2, soft],
		[6, 69, 2],
		[8, 61, 6, soft],
	],
	10: [
		[0, 69, 5],
		[6, 67, 2, soft],
		[8, 66, 6],
	],
	11: [
		[0, 66, 3, soft],
		[4, 69, 2, soft],
		[6, 71, 2],
		[8, 62, 6, soft],
	],
	12: [
		[0, 71, 5, { velocity: 0.76 }],
		[6, 69, 2, soft],
		[8, 67, 6],
	],
	13: [
		[0, 70, 5, { velocity: 0.76 }],
		[6, 69, 2, soft],
		[8, 67, 6],
	],
	14: [
		[0, 66, 7],
		[8, 69, 6, { velocity: 0.62, bend: -2 }],
	],
	23: [
		[8, 64, 2, soft],
		[10, 67, 5, { velocity: 0.62, bend: -3 }],
	],
};

/** Small harp sparkles where both melodies rest */
const HARP: Record<number, Bar> = {
	3: [
		[13, 81, 1],
		[14, 83, 1],
		[15, 84, 1],
	],
	7: [
		[2, 74, 1],
		[3, 78, 1],
		[4, 81, 4],
	],
	11: [
		[14, 74, 1],
		[15, 78, 1],
	],
	15: [
		[0, 67, 1],
		[1, 74, 1],
		[2, 76, 1],
		[3, 79, 4],
	],
	23: [
		[2, 74, 1],
		[3, 78, 1],
		[4, 81, 4],
	],
};

let noteCounter = 0;
const createNote = (
	step: number,
	pitch: number,
	duration: number,
	velocity: number,
	extras: Partial<NoteEvent> = {}
): NoteEvent => {
	noteCounter += 1;
	return {
		id: `sn-${noteCounter}`,
		step,
		pitch,
		duration,
		velocity,
		pitchBend: 0,
		...extras,
	};
};

/** Small repeatable unevenness, so the playing breathes (-1 to 1) */
const wander = (bar: number, step: number): number =>
	Math.sin(bar * 7.3 + step * 3.1);

const buildPart = (
	notesFor: (bar: number, chords: ChordBar) => Array<NoteEvent>
): Pick<Channel, "barSequence" | "patterns"> => {
	const patterns: Record<string, Pattern> = {};
	const barSequence = SUNNY_NAP_CHORDS.map((chords, bar) => {
		const notes = notesFor(bar, chords);
		if (notes.length === 0) {
			return 0;
		}
		patterns[String(bar + 1)] = { index: bar + 1, notes };
		return bar + 1;
	});
	return { barSequence, patterns };
};

const buildMelody = (
	bars: Record<number, Bar>,
	defaultVelocity: number,
	looseness: number
): Pick<Channel, "barSequence" | "patterns"> =>
	buildPart((bar) =>
		(bars[bar] ?? []).map(([step, pitch, duration, options = {}]) =>
			createNote(
				step,
				pitch,
				duration,
				(options.velocity ?? defaultVelocity) + 0.03 * wander(bar, step),
				{
					pitchBend: options.bend ?? 0,
					// Slightly behind the beat, never ahead of it
					timingOffset: looseness * (1 + wander(bar, step)),
				}
			)
		)
	);

const pianoTune = buildMelody(PIANO_TUNE, 0.83, 0.05);
const catMelody = buildMelody(CAT_TUNE, 0.68, 0.06);
const harp = buildMelody(HARP, 0.42, 0.03);

const rockingPiano = buildPart((bar, [first, second]) => {
	const rock = (chord: SunnyNapChord, start: number): Array<NoteEvent> => {
		const [low, middle, high] = chord.broken;
		const pitches =
			start === 0
				? [chord.bass, low, middle, high]
				: first === second
					? [middle, high, middle, low]
					: [chord.bass, low, middle, high];
		// The last note of odd bars is left out, so the pattern can breathe
		const count = start === 8 && bar % 2 === 1 ? 2 : 4;
		return pitches.slice(0, count).map((pitch, index) => {
			const step = start + index * 2;
			return createNote(
				step,
				pitch,
				count === 2 && index === 1 ? 5 : Math.min(3, 16 - step),
				(index === 0 ? 0.52 : 0.42) + 0.04 * wander(bar, step),
				{ timingOffset: 0.04 * (1 + wander(bar, step)) }
			);
		});
	};
	return [...rock(first, 0), ...rock(second, 8)];
});

const pad = buildPart((_bar, [first, second]) =>
	first === second
		? first.voicing.map((pitch) => createNote(0, pitch, 16, 0.5))
		: [
				...first.voicing.map((pitch) => createNote(0, pitch, 8, 0.5)),
				...second.voicing.map((pitch) => createNote(8, pitch, 8, 0.5)),
			]
);

const softBass = buildPart((bar, [first, second]) =>
	bar < 8
		? []
		: first === second
			? [createNote(0, first.bass, 14, 0.42)]
			: [createNote(0, first.bass, 7, 0.42), createNote(8, second.bass, 7, 0.4)]
);

const HAT = 2;
const LOW_TAP = 4;
const percussion = buildPart((bar) =>
	bar < 8 || bar === 15
		? []
		: [
				createNote(0, LOW_TAP, 1, 0.22),
				createNote(4, HAT, 1, 0.28),
				createNote(12, HAT, 1, 0.3 + 0.04 * wander(bar, 12)),
				...(bar % 2 === 1 ? [createNote(14, HAT, 1, 0.16)] : []),
			]
);

export const sunnyNapSong: SongProject = {
	id: "demo-sunny-nap",
	title: "Sunny Nap",
	author: "UltraBeep Demo",
	engine: "modern",
	bpm: 72,
	beatsPerBar: 4,
	stepsPerBeat: 4,
	totalBars: TOTAL_BARS,
	loopStartBar: 0,
	loopEndBar: TOTAL_BARS - 1,
	swing: 0,
	rootKey: "D",
	scale: "major",
	masterVolume: 1,
	sections: ["Sunbeam", "Dreaming", "Stretch"].map((name, index) => ({
		id: `sn-section-${name.toLowerCase()}`,
		name,
		startBar: index * 8,
		endBar: index * 8 + 7,
	})),
	updatedAt: 1766400000000,
	channels: [
		createModernSongChannel(pianoTune, {
			id: "sn-piano",
			name: "Piano Tune",
			color: "#fde68a",
			presetId: "modern-grand-piano",
			volume: 1.2,
			modern: { reverbSend: 0.34, cutoff: 12_000 },
		}),
		createModernSongChannel(rockingPiano, {
			id: "sn-piano-rocking",
			name: "Rocking Piano",
			color: "#fcd34d",
			presetId: "modern-grand-piano",
			volume: 0.8,
			pan: -0.12,
			modern: { reverbSend: 0.28 },
		}),
		createModernSongChannel(catMelody, {
			id: "sn-cat",
			name: "Sleepy Cat",
			color: "#fdba74",
			presetId: "modern-meow-lead",
			volume: 0.38,
			envelope: { attack: 0.07, release: 0.32 },
			modern: { cutoff: 470, filterEnv: 1.35, resonance: 10, reverbSend: 0.36 },
		}),
		createModernSongChannel(pad, {
			id: "sn-pad",
			name: "Warm Pad",
			color: "#c4b5fd",
			presetId: "modern-dream-pad",
			volume: 0.2,
			modern: { sidechain: 0 },
		}),
		createModernSongChannel(harp, {
			id: "sn-harp",
			name: "Harp Sparkle",
			color: "#a5f3fc",
			presetId: "modern-harp",
			volume: 0.5,
			pan: 0.25,
			modern: { reverbSend: 0.4 },
		}),
		createModernSongChannel(softBass, {
			id: "sn-bass",
			name: "Soft Bass",
			color: "#93c5fd",
			presetId: "modern-sub-bass",
			volume: 0.22,
			modern: { sidechain: 0, drive: 0 },
		}),
		createModernSongChannel(percussion, {
			id: "sn-percussion",
			name: "Light Percussion",
			color: "#cbd5e1",
			presetId: "modern-punch-kit",
			type: "drum",
			volume: 0.3,
			modern: { drive: 0, reverbSend: 0.2 },
		}),
	],
};
