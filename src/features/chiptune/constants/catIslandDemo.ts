import type { Channel, NoteEvent, Pattern, SongProject } from "../types/music";
import { cloneModernPresetConfiguration } from "./modernProject";

/**
 * "Cat Island" — 32-bar, 84 BPM F-major loop for a cozy island (~1:31).
 *
 * Harmony, one chord per bar, four times round:
 *   F – Dm7 – Bbmaj7 – C | Am7 – Dm7 – Gm7 – C7
 *
 * Sections (8 bars each)
 *  Morning  Piano alone states its tune, with two small mews in the gaps.
 *  Meow     The cat sings its own melody over plain piano chords.
 *  Nap      Piano tune again with a few bells, no cat melody and no percussion.
 *  Home     The cat melody returns, slightly varied, over broken piano chords.
 *
 * The cat is the loudest thing when it sings, so everything under it stays
 * small: piano chords sit below it, the bass is a quiet root note, and the
 * percussion is only soft hats and a gentle low tap (no kick or snare).
 */

type NoteTuple = [step: number, pitch: number, duration: number, bend?: number];
type Bar = Array<NoteTuple>;

const TOTAL_BARS = 32;

export interface CatIslandChord {
	name: string;
	/** Left-hand root and its upper answer */
	bass: [number, number];
	/** Right-hand chord, kept below the cat melody */
	voicing: [number, number, number];
	/** Pitch classes allowed on strong beats */
	tones: Array<number>;
}

export const CAT_ISLAND_CHORDS: Array<CatIslandChord> = [
	{ name: "Fmaj7", bass: [41, 48], voicing: [57, 60, 64], tones: [5, 9, 0, 4] },
	{ name: "Dm7", bass: [38, 45], voicing: [57, 60, 65], tones: [2, 5, 9, 0] },
	{
		name: "Bbmaj7",
		bass: [46, 53],
		voicing: [57, 62, 65],
		tones: [10, 2, 5, 9],
	},
	{ name: "C", bass: [48, 43], voicing: [55, 60, 64], tones: [0, 4, 7] },
	{ name: "Am7", bass: [45, 52], voicing: [55, 60, 64], tones: [9, 0, 4, 7] },
	{ name: "Dm7", bass: [38, 45], voicing: [57, 60, 65], tones: [2, 5, 9, 0] },
	{ name: "Gm7", bass: [43, 50], voicing: [58, 62, 65], tones: [7, 10, 2, 5] },
	{ name: "C7", bass: [48, 43], voicing: [58, 60, 64], tones: [0, 4, 7, 10] },
];

const PIANO_TUNE: Array<Bar> = [
	[
		[0, 69, 4],
		[4, 72, 2],
		[6, 74, 2],
		[8, 72, 6],
	],
	[
		[0, 69, 4],
		[4, 65, 4],
		[8, 69, 6],
	],
	[
		[0, 70, 4],
		[4, 74, 2],
		[6, 72, 2],
		[8, 70, 6],
	],
	[
		[0, 67, 4],
		[4, 72, 6],
	],
	[
		[0, 72, 4],
		[4, 76, 2],
		[6, 77, 2],
		[8, 76, 6],
	],
	[
		[0, 74, 4],
		[4, 72, 4],
		[8, 69, 6],
	],
	[
		[0, 70, 4],
		[4, 74, 2],
		[6, 72, 2],
		[8, 70, 4],
		[12, 67, 3],
	],
	[
		[0, 72, 4],
		[4, 70, 2],
		[6, 69, 2],
		[8, 67, 5],
	],
];

const CAT_TUNE: Array<Bar> = [
	[
		[2, 72, 2],
		[4, 77, 2],
		[6, 76, 2],
		[8, 72, 5],
	],
	[
		[4, 69, 2],
		[6, 72, 2],
		[8, 74, 6, -2],
	],
	[
		[2, 74, 2],
		[4, 77, 2],
		[6, 79, 2],
		[8, 77, 5],
	],
	[
		[8, 76, 2],
		[10, 74, 2],
		[12, 72, 3],
	],
	[
		[2, 72, 2],
		[4, 76, 2],
		[6, 77, 2],
		[8, 79, 5],
	],
	[
		[4, 77, 2],
		[6, 76, 2],
		[8, 74, 6, -2],
	],
	[
		[2, 70, 2],
		[4, 74, 2],
		[6, 77, 2],
		[8, 79, 4],
		[13, 77, 2],
	],
	[[0, 76, 6, -2]],
];

/** Bars of the cat tune that change when it returns in "Home" */
const CAT_TUNE_VARIATIONS: Record<number, Bar> = {
	0: [
		[2, 72, 2],
		[4, 77, 2],
		[6, 76, 2],
		[8, 72, 4],
		[13, 74, 2],
	],
	2: [
		[2, 74, 2],
		[4, 77, 2],
		[6, 79, 2],
		[8, 81, 5],
	],
	4: [
		[0, 79, 3],
		[4, 76, 2],
		[8, 72, 5],
	],
	7: [
		[0, 76, 2],
		[2, 74, 2],
		[4, 72, 6],
	],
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

/** Builds a part bar by bar; `section` counts 0-3, `bar` counts 0-7 inside it */
const buildPart = (
	notesFor: (
		section: number,
		bar: number,
		chord: CatIslandChord
	) => Array<NoteEvent>
): Pick<Channel, "barSequence" | "patterns"> => {
	const patterns: Record<string, Pattern> = {};
	const barSequence = Array.from({ length: TOTAL_BARS }, (_, index) => {
		const bar = index % CAT_ISLAND_CHORDS.length;
		const chord = CAT_ISLAND_CHORDS[bar] as CatIslandChord;
		const notes = notesFor(Math.floor(index / 8), bar, chord);
		if (notes.length === 0) {
			return 0;
		}
		patterns[String(index + 1)] = { index: index + 1, notes };
		return index + 1;
	});
	return { barSequence, patterns };
};

const isCatSection = (section: number): boolean =>
	section === 1 || section === 3;

const pianoTune = buildPart((section, bar) =>
	isCatSection(section)
		? []
		: (PIANO_TUNE[bar] ?? []).map(([step, pitch, duration]) =>
				createNote(step, pitch, duration, step === 0 ? 0.9 : 0.82)
			)
);

const pianoChords = buildPart((section, _bar, { bass, voicing }) => {
	const leftHand = [
		createNote(0, bass[0], 7, 0.64),
		createNote(8, bass[1], 6, 0.54),
	];
	const [low, middle, high] = voicing;
	if (section === 1) {
		return [
			...leftHand,
			...voicing.map((pitch) => createNote(4, pitch, 3, 0.55)),
			...voicing.map((pitch) => createNote(12, pitch, 3, 0.5)),
		];
	}
	if (section === 3) {
		return [
			...leftHand,
			...[middle, high, middle, low, middle, high].map((pitch, index) =>
				createNote(2 + index * 2, pitch, 2, 0.54)
			),
		];
	}
	return [...leftHand, createNote(4, low, 3, 0.48)];
});

const catMelody = buildPart((section, bar) => {
	if (!isCatSection(section)) {
		return [];
	}
	const varied = section === 3 ? CAT_TUNE_VARIATIONS[bar] : undefined;
	return (varied ?? CAT_TUNE[bar] ?? []).map(([step, pitch, duration, bend]) =>
		createNote(step, pitch, duration, duration >= 4 ? 0.8 : 0.7, bend)
	);
});

/** Kitten answers at the end of a piano phrase (sounds an octave higher) */
const kitten = buildPart((section, bar) => {
	if (isCatSection(section) || (section === 2 && bar === 3)) {
		return [];
	}
	if (bar === 3) {
		return [createNote(11, 64, 1, 0.55), createNote(13, 67, 2, 0.65)];
	}
	return bar === 7 ? [createNote(13, 67, 2, 0.6)] : [];
});

const bells = buildPart((section, bar, { voicing }) =>
	section === 2
		? [
				createNote(bar % 2 === 0 ? 6 : 4, voicing[2] + 12, 4, 0.4),
				createNote(12, voicing[1] + 12, 4, 0.34),
			]
		: []
);

const softBass = buildPart((section, _bar, { bass }) =>
	isCatSection(section) ? [createNote(0, bass[0], 7, 0.5)] : []
);

const HAT = 2;
const LOW_TAP = 4;
const percussion = buildPart((section, bar) => {
	// "Morning" gets a few hats at the end only, "Nap" gets none
	if (section === 2 || (section === 0 && bar < 4)) {
		return [];
	}
	const hats = [4, 12].map((step) => createNote(step, HAT, 1, 0.34));
	return section === 0
		? hats
		: [
				...hats,
				createNote(8, HAT, 1, 0.2),
				createNote(14, HAT, 1, 0.18),
				createNote(0, LOW_TAP, 1, 0.26),
			];
});

interface ChannelOptions {
	id: string;
	name: string;
	color: string;
	presetId: string;
	volume: number;
	pan?: number;
	type?: Channel["type"];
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
	bpm: 84,
	beatsPerBar: 4,
	stepsPerBeat: 4,
	totalBars: TOTAL_BARS,
	loopStartBar: 0,
	loopEndBar: TOTAL_BARS - 1,
	swing: 0,
	rootKey: "F",
	scale: "major",
	masterVolume: 1,
	sections: ["Morning", "Meow", "Nap", "Home"].map((name, index) => ({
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
			volume: 1,
			pan: -0.1,
		}),
		createChannel(bells, {
			id: "ci-bells",
			name: "Bells",
			color: "#a5f3fc",
			presetId: "modern-glass-bells",
			volume: 0.3,
			pan: 0.2,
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
