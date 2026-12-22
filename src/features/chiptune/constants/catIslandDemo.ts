import type { Channel, NoteEvent, Pattern, SongProject } from "../types/music";
import { cloneModernPresetConfiguration } from "./modernProject";

/**
 * "Cat Island" — a short, bouncy C-major loop for a playful island.
 *
 * Two 8-bar sections:
 *  Hook  C – Am – F – G | C – Am – Dm7 – C. The cat has the tune from the very
 *        first beat and a kitten answers in the gaps.
 *  Play  F – G – Em – Am | F – G – C – G7. The piano asks, the cat answers, then
 *        the cat takes over and a piano run leads back to the start.
 *
 * What keeps it fun: short hopping notes, a light swing, a skipping piano (low
 * note, chord, low note, chord) and no long gaps. What keeps the cat clear:
 * piano chords stay below it, and the percussion is only soft hats, quiet claps
 * and a gentle low tap (no kick or snare).
 */

type NoteTuple = [step: number, pitch: number, duration: number, bend?: number];
type Bar = Array<NoteTuple>;

export interface CatIslandChord {
	name: string;
	/** Left-hand root and its upper answer */
	bass: [number, number];
	/** Right-hand chord, kept below the cat melody */
	voicing: [number, number, number];
	/** Pitch classes allowed on strong beats */
	tones: Array<number>;
}

const C: CatIslandChord = {
	name: "C",
	bass: [48, 43],
	voicing: [60, 64, 67],
	tones: [0, 4, 7],
};
const AM: CatIslandChord = {
	name: "Am7",
	bass: [45, 40],
	voicing: [60, 64, 67],
	tones: [9, 0, 4, 7],
};
const F: CatIslandChord = {
	name: "Fmaj7",
	bass: [41, 48],
	voicing: [57, 60, 65],
	tones: [5, 9, 0, 4],
};
const G: CatIslandChord = {
	name: "G7",
	bass: [43, 50],
	voicing: [59, 62, 65],
	tones: [7, 11, 2, 5],
};
const DM: CatIslandChord = {
	name: "Dm7",
	bass: [38, 45],
	voicing: [57, 60, 65],
	tones: [2, 5, 9, 0],
};
const EM: CatIslandChord = {
	name: "Em7",
	bass: [40, 47],
	voicing: [59, 62, 64],
	tones: [4, 7, 11, 2],
};

/** One chord per bar */
export const CAT_ISLAND_CHORDS: Array<CatIslandChord> = [
	C,
	AM,
	F,
	G,
	C,
	AM,
	DM,
	C,
	F,
	G,
	EM,
	AM,
	F,
	G,
	C,
	G,
];

const TOTAL_BARS = CAT_ISLAND_CHORDS.length;

const CAT_TUNE: Array<Bar> = [
	// Hook
	[
		[0, 72, 1],
		[2, 76, 1],
		[3, 79, 2],
		[6, 76, 1],
		[8, 79, 2],
		[10, 81, 1],
		[12, 79, 2],
		[14, 76, 1],
	],
	[
		[0, 81, 2],
		[3, 79, 1],
		[4, 76, 2],
		[7, 74, 1],
		[8, 72, 3],
	],
	[
		[0, 72, 1],
		[2, 74, 1],
		[3, 77, 2],
		[6, 74, 1],
		[8, 77, 2],
		[10, 79, 1],
		[12, 81, 2],
		[14, 77, 1],
	],
	[
		[0, 79, 2],
		[3, 77, 1],
		[4, 74, 4, -2],
	],
	[
		[0, 72, 1],
		[2, 76, 1],
		[3, 79, 2],
		[6, 76, 1],
		[8, 79, 2],
		[10, 81, 1],
		[12, 84, 3],
	],
	[
		[0, 81, 2],
		[3, 84, 1],
		[4, 81, 2],
		[7, 79, 1],
		[8, 76, 3],
	],
	[
		[0, 77, 1],
		[2, 77, 1],
		[3, 76, 1],
		[4, 74, 2],
		[6, 72, 1],
		[8, 74, 2],
		[10, 76, 1],
		[12, 77, 2],
		[14, 74, 1],
	],
	[
		[0, 76, 2],
		[3, 74, 1],
		[4, 72, 4],
	],
	// Play
	[
		[8, 81, 1],
		[10, 81, 1],
		[11, 79, 1],
		[12, 77, 3],
	],
	[
		[8, 83, 1],
		[10, 83, 1],
		[11, 81, 1],
		[12, 79, 3],
	],
	[
		[8, 79, 1],
		[10, 79, 1],
		[11, 77, 1],
		[12, 76, 3],
	],
	[
		[8, 76, 1],
		[10, 79, 1],
		[12, 81, 4],
	],
	[
		[0, 81, 1],
		[2, 81, 1],
		[3, 79, 1],
		[4, 77, 2],
		[6, 76, 1],
		[8, 77, 2],
		[10, 79, 1],
		[12, 81, 3],
	],
	[
		[0, 83, 1],
		[2, 83, 1],
		[3, 81, 1],
		[4, 79, 2],
		[6, 77, 1],
		[8, 74, 2],
		[10, 77, 1],
		[12, 79, 3],
	],
	[
		[0, 84, 2],
		[3, 79, 1],
		[4, 76, 2],
		[6, 79, 1],
		[8, 84, 4, -2],
	],
	[
		[12, 74, 1],
		[14, 74, 1],
	],
];

/** Piano questions in "Play", and the run that leads back to the start */
const PIANO_TUNE: Record<number, Bar> = {
	8: [
		[0, 69, 1],
		[2, 72, 1],
		[3, 77, 2],
		[6, 76, 1],
	],
	9: [
		[0, 71, 1],
		[2, 74, 1],
		[3, 79, 2],
		[6, 77, 1],
	],
	10: [
		[0, 67, 1],
		[2, 71, 1],
		[3, 76, 2],
		[6, 74, 1],
	],
	11: [
		[0, 69, 1],
		[2, 72, 1],
		[3, 76, 2],
		[6, 74, 1],
	],
	15: [
		[0, 67, 1],
		[2, 71, 1],
		[4, 74, 1],
		[6, 77, 1],
		[8, 79, 2],
	],
};

/** Kitten answers in the cat's gaps (sounds an octave higher) */
const KITTEN: Record<number, Bar> = {
	1: [
		[12, 64, 1],
		[14, 67, 1],
	],
	3: [
		[10, 67, 1],
		[12, 65, 1],
		[14, 67, 1],
	],
	5: [
		[12, 67, 1],
		[14, 64, 1],
	],
	7: [
		[10, 67, 1],
		[12, 64, 1],
		[14, 67, 1],
	],
	14: [[14, 72, 1]],
};

let noteCounter = 0;
const createNote = (
	step: number,
	pitch: number,
	duration: number,
	velocity: number,
	pitchBend = 0
): NoteEvent => {
	noteCounter += 1;
	return {
		id: `ci-${noteCounter}`,
		step,
		pitch,
		duration,
		velocity,
		pitchBend,
	};
};

/** Builds a part bar by bar */
const buildPart = (
	notesFor: (bar: number, chord: CatIslandChord) => Array<NoteEvent>
): Pick<Channel, "barSequence" | "patterns"> => {
	const patterns: Record<string, Pattern> = {};
	const barSequence = CAT_ISLAND_CHORDS.map((chord, bar) => {
		const notes = notesFor(bar, chord);
		if (notes.length === 0) {
			return 0;
		}
		patterns[String(bar + 1)] = { index: bar + 1, notes };
		return bar + 1;
	});
	return { barSequence, patterns };
};

const catMelody = buildPart((bar) =>
	(CAT_TUNE[bar] ?? []).map(([step, pitch, duration, bend]) =>
		createNote(step, pitch, duration, step % 4 === 0 ? 0.82 : 0.7, bend)
	)
);

const kitten = buildPart((bar) =>
	(KITTEN[bar] ?? []).map(([step, pitch, duration]) =>
		createNote(step, pitch, duration, 0.62)
	)
);

const pianoTune = buildPart((bar) =>
	(PIANO_TUNE[bar] ?? []).map(([step, pitch, duration]) =>
		createNote(step, pitch, duration, step % 4 === 0 ? 0.92 : 0.84)
	)
);

/** Skipping piano: low note, chord, low note, chord */
const pianoChords = buildPart((bar, { bass, voicing }) => {
	const notes = [
		createNote(0, bass[0], 2, 0.7),
		createNote(8, bass[1], 2, 0.62),
	];
	// The last bar leaves the space to the piano run
	const chordSteps = bar === TOTAL_BARS - 1 ? [4] : [4, 12];
	for (const step of chordSteps) {
		notes.push(...voicing.map((pitch) => createNote(step, pitch, 2, 0.58)));
	}
	if (bar % 2 === 0) {
		notes.push(createNote(14, voicing[1], 1, 0.46));
	}
	return notes;
});

const softBass = buildPart((_bar, { bass }) => [
	createNote(0, bass[0], 3, 0.5),
	createNote(8, bass[1], 3, 0.42),
]);

const HAT = 2;
const LOW_TAP = 4;
const CLAP = 6;
const percussion = buildPart(() => [
	createNote(0, LOW_TAP, 1, 0.3),
	createNote(8, LOW_TAP, 1, 0.24),
	createNote(4, CLAP, 1, 0.2),
	createNote(12, CLAP, 1, 0.22),
	...[2, 6, 10, 14].map((step) => createNote(step, HAT, 1, 0.38)),
	createNote(7, HAT, 1, 0.2),
	createNote(15, HAT, 1, 0.22),
]);

interface ChannelOptions {
	id: string;
	name: string;
	color: string;
	presetId: string;
	volume: number;
	pan?: number;
	type?: Channel["type"];
	envelope?: Partial<Pick<Channel["instrument"], "attack" | "release">>;
	modern?: Partial<NonNullable<Channel["instrument"]["modern"]>>;
}

const createChannel = (
	part: Pick<Channel, "barSequence" | "patterns">,
	options: ChannelOptions
): Channel => {
	const instrument = cloneModernPresetConfiguration(options.presetId);
	if (!instrument?.modern) {
		throw new Error(`Missing modern preset ${options.presetId}`);
	}
	return {
		id: options.id,
		name: options.name,
		type: options.type ?? "pitch",
		color: options.color,
		muted: false,
		solo: false,
		instrument: {
			...instrument,
			...options.envelope,
			volume: options.volume,
			pan: options.pan ?? 0,
			modern: { ...instrument.modern, ...options.modern },
		},
		...part,
	};
};

export const catIslandSong: SongProject = {
	id: "demo-cat-island",
	title: "Cat Island",
	author: "UltraBeep Demo",
	engine: "modern",
	bpm: 135,
	beatsPerBar: 4,
	stepsPerBeat: 4,
	totalBars: TOTAL_BARS,
	loopStartBar: 0,
	loopEndBar: TOTAL_BARS - 1,
	swing: 0.3,
	rootKey: "C",
	scale: "major",
	masterVolume: 1,
	sections: ["Hook", "Play"].map((name, index) => ({
		id: `ci-section-${name.toLowerCase()}`,
		name,
		startBar: index * 8,
		endBar: index * 8 + 7,
	})),
	updatedAt: 1766400000000,
	channels: [
		createChannel(catMelody, {
			id: "ci-cat",
			name: "Cat",
			color: "#fdba74",
			presetId: "modern-meow-lead",
			volume: 0.5,
			envelope: { attack: 0.014, release: 0.09 },
		}),
		createChannel(kitten, {
			id: "ci-kitten",
			name: "Kitten",
			color: "#f9a8d4",
			presetId: "modern-little-mew",
			volume: 0.4,
			pan: 0.25,
		}),
		createChannel(pianoTune, {
			id: "ci-piano",
			name: "Piano Tune",
			color: "#fde68a",
			presetId: "modern-grand-piano",
			volume: 1.1,
		}),
		createChannel(pianoChords, {
			id: "ci-piano-chords",
			name: "Piano Chords",
			color: "#fcd34d",
			presetId: "modern-grand-piano",
			volume: 0.8,
			pan: -0.1,
		}),
		createChannel(softBass, {
			id: "ci-bass",
			name: "Soft Bass",
			color: "#93c5fd",
			presetId: "modern-sub-bass",
			volume: 0.22,
			modern: { sidechain: 0, drive: 0 },
		}),
		createChannel(percussion, {
			id: "ci-percussion",
			name: "Light Percussion",
			color: "#cbd5e1",
			presetId: "modern-punch-kit",
			type: "drum",
			volume: 0.3,
			modern: { drive: 0, reverbSend: 0.12 },
		}),
	],
};
