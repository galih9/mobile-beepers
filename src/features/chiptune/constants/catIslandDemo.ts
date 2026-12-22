import type {
	Channel,
	NoteArticulation,
	NoteEvent,
	Pattern,
	SongProject,
} from "../types/music";
import { cloneModernPresetConfiguration } from "./modernProject";

/**
 * "Cat Island" — a 32-bar, 128 BPM F-major strut for a playful island (1:00).
 *
 * Form A A' B A', eight bars each, over old cartoon-style changes:
 *   A  F – D7 – Gm7 – C7 | F – D7 – Gm7 C7 – F
 *   B  Bb – Bbm6 – F – D7 | Gm7 – G7 – C7sus – C7
 *
 * The tune is built from one idea: three steps up into a long meow, then a
 * half-step slip down. It is stated, repeated one step higher, then stretched
 * to the top note. The piano only answers when the cat takes a breath. B turns
 * to long, sighing notes, stops for a piano break, and the hook comes home.
 *
 * The cat sings low (C4-D5), so the piano chords sit above it and the bass
 * below. Percussion is soft hats, quiet claps and a gentle low tap only.
 */

interface CatNoteOptions {
	/** Semitones the note droops by at its end */
	bend?: number;
	articulation?: NoteArticulation;
	velocity?: number;
	/** Nudge in steps; positive is laid back */
	timing?: number;
}
type NoteTuple = [
	step: number,
	pitch: number,
	duration: number,
	options?: CatNoteOptions,
];
type Bar = Array<NoteTuple>;

export interface CatIslandChord {
	name: string;
	/** Bass root and the note that answers it */
	bass: [number, number];
	/** Right-hand chord, voiced above the cat */
	voicing: [number, number, number];
	/** Pitch classes that sound at home on strong beats */
	tones: Array<number>;
}

const F: CatIslandChord = {
	name: "F",
	bass: [41, 48],
	voicing: [72, 77, 81],
	tones: [5, 9, 0],
};
const D7: CatIslandChord = {
	name: "D7",
	bass: [38, 45],
	voicing: [72, 78, 81],
	tones: [2, 6, 9, 0],
};
const GM: CatIslandChord = {
	name: "Gm9",
	bass: [43, 50],
	voicing: [74, 77, 82],
	tones: [7, 10, 2, 5, 9],
};
const C7: CatIslandChord = {
	name: "C7",
	bass: [48, 43],
	voicing: [72, 76, 82],
	tones: [0, 4, 7, 10],
};
const BB: CatIslandChord = {
	name: "Bb",
	bass: [46, 41],
	voicing: [74, 77, 82],
	tones: [10, 2, 5],
};
const BBM: CatIslandChord = {
	name: "Bbm6",
	bass: [46, 41],
	voicing: [73, 77, 79],
	tones: [10, 1, 5, 7],
};
const G9: CatIslandChord = {
	name: "G9",
	bass: [43, 50],
	voicing: [74, 77, 83],
	tones: [7, 11, 2, 5, 9],
};
const CSUS: CatIslandChord = {
	name: "C7sus",
	bass: [48, 43],
	voicing: [72, 77, 82],
	tones: [0, 5, 7, 10],
};

type ChordBar = [firstHalf: CatIslandChord, secondHalf: CatIslandChord];
const A_CHORDS: Array<ChordBar> = [
	[F, F],
	[D7, D7],
	[GM, GM],
	[C7, C7],
	[F, F],
	[D7, D7],
	[GM, C7],
	[F, F],
];
const B_CHORDS: Array<ChordBar> = [
	[BB, BB],
	[BBM, BBM],
	[F, F],
	[D7, D7],
	[GM, GM],
	[G9, G9],
	[CSUS, CSUS],
	[C7, C7],
];

/** Two half-bar chords per bar */
export const CAT_ISLAND_CHORDS: Array<ChordBar> = [
	...A_CHORDS,
	...A_CHORDS,
	...B_CHORDS,
	...A_CHORDS.slice(0, 7),
	[F, C7],
];
const TOTAL_BARS = CAT_ISLAND_CHORDS.length;
/** The bar where the band stops for the piano break */
const BREAK_BAR = 23;

// ─── The cat ─────────────────────────────────────────────────────────────────

const slide: CatNoteOptions = {
	articulation: "legato",
	velocity: 0.88,
	timing: 0.05,
};
const soft: CatNoteOptions = { velocity: 0.58 };

const HOOK: Array<Bar> = [
	[
		[2, 60, 2, soft],
		[4, 65, 2],
		[6, 67, 2],
		[8, 69, 5, slide],
		[14, 67, 2, soft],
	],
	[
		[0, 66, 5, { velocity: 0.84, timing: 0.06 }],
		[6, 69, 2, { velocity: 0.62, articulation: "staccato" }],
	],
	[
		[2, 62, 2, soft],
		[4, 67, 2],
		[6, 69, 2],
		[8, 70, 5, slide],
		[14, 69, 2, soft],
	],
	[
		[0, 67, 5, { velocity: 0.84, timing: 0.06 }],
		[6, 72, 2, { velocity: 0.66, articulation: "staccato" }],
	],
	[
		[2, 60, 2, soft],
		[4, 65, 2],
		[6, 67, 2],
		[8, 69, 3, slide],
		[11, 72, 5, { articulation: "legato", velocity: 0.94 }],
	],
	[
		[2, 72, 2, soft],
		[4, 69, 2],
		[6, 66, 2, soft],
		[8, 69, 4, { ...slide, velocity: 0.78 }],
	],
];
const CLOSE_FALLING: Array<Bar> = [
	[
		[0, 70, 2, { velocity: 0.8 }],
		[2, 69, 1, soft],
		[3, 67, 3],
		[8, 64, 2],
		[10, 67, 1, soft],
		[11, 70, 3, { velocity: 0.8 }],
		[14, 67, 2, soft],
	],
	[[0, 65, 6, { bend: -3, velocity: 0.82, timing: 0.08 }]],
];
const CLOSE_CHEEKY: Array<Bar> = [
	[
		[0, 70, 2, { velocity: 0.8 }],
		[2, 69, 1, soft],
		[3, 67, 3],
		[8, 64, 2],
		[10, 67, 2, soft],
		[12, 70, 2],
		[14, 64, 2, soft],
	],
	[
		[0, 65, 2, { articulation: "staccato", velocity: 0.72 }],
		[3, 65, 2, { articulation: "staccato", velocity: 0.76 }],
		[6, 65, 5, { bend: -3, velocity: 0.9 }],
	],
];
const BRIDGE: Array<Bar> = [
	[
		[0, 74, 6, { velocity: 0.84 }],
		[6, 72, 2, soft],
		[8, 70, 6, { velocity: 0.7 }],
	],
	[
		[0, 73, 6, { velocity: 0.84, timing: 0.06 }],
		[6, 72, 2, soft],
		[8, 70, 6, { velocity: 0.7 }],
	],
	[
		[0, 72, 6, { velocity: 0.8 }],
		[6, 70, 2, soft],
		[8, 69, 4],
		[12, 65, 3, soft],
	],
	[
		[0, 66, 4],
		[4, 69, 2, soft],
		[6, 72, 8, { ...slide, bend: -2 }],
	],
	[
		[0, 70, 3, { velocity: 0.8 }],
		[3, 70, 1, soft],
		[4, 69, 2],
		[6, 67, 4],
		[12, 62, 3, soft],
	],
	[
		[0, 71, 3, { velocity: 0.84 }],
		[3, 71, 1, soft],
		[4, 69, 2],
		[6, 67, 4],
		[12, 65, 3, soft],
	],
	[
		[0, 67, 3, { velocity: 0.88 }],
		[3, 67, 1, soft],
		[4, 65, 2],
		[6, 67, 7, { ...slide, bend: 2 }],
	],
	[],
];

const CAT_TUNE: Array<Bar> = [
	...HOOK,
	...CLOSE_FALLING,
	...HOOK,
	...CLOSE_CHEEKY,
	...BRIDGE,
	...HOOK,
	...CLOSE_CHEEKY,
];

// ─── Piano answers ───────────────────────────────────────────────────────────

const ANSWER_D: Bar = [
	[10, 81, 1],
	[11, 78, 1],
	[12, 74, 2],
];
const ANSWER_C: Bar = [
	[10, 82, 1],
	[11, 79, 1],
	[12, 76, 2],
];
const PIANO_TUNE: Record<number, Bar> = {
	1: ANSWER_D,
	3: ANSWER_C,
	7: [
		[8, 77, 1],
		[10, 81, 1],
		[11, 84, 3],
	],
	9: ANSWER_D,
	11: [
		[8, 84, 1],
		[10, 82, 1],
		[11, 79, 1],
		[12, 76, 2],
	],
	[BREAK_BAR]: [
		[0, 72, 1],
		[2, 74, 1],
		[3, 76, 1],
		[4, 79, 3],
		[8, 82, 1],
		[10, 81, 1],
		[11, 79, 1],
		[12, 76, 2],
	],
	25: ANSWER_D,
	27: ANSWER_C,
	31: [
		[12, 82, 1],
		[14, 79, 1],
	],
};

// ─── Parts ───────────────────────────────────────────────────────────────────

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
		id: `ci-${noteCounter}`,
		step,
		pitch,
		duration,
		velocity,
		pitchBend: 0,
		...extras,
	};
};

/** Small repeatable unevenness, so no two hits are quite the same (-1 to 1) */
const wander = (bar: number, step: number): number =>
	Math.sin(bar * 12.9 + step * 4.7);

/** Builds a part bar by bar */
const buildPart = (
	notesFor: (bar: number, chords: ChordBar) => Array<NoteEvent>
): Pick<Channel, "barSequence" | "patterns"> => {
	const patterns: Record<string, Pattern> = {};
	const barSequence = CAT_ISLAND_CHORDS.map((chords, bar) => {
		const notes = notesFor(bar, chords);
		if (notes.length === 0) {
			return 0;
		}
		patterns[String(bar + 1)] = { index: bar + 1, notes };
		return bar + 1;
	});
	return { barSequence, patterns };
};

const isBridge = (bar: number): boolean => bar >= 16 && bar < BREAK_BAR;

const catMelody = buildPart((bar) =>
	(CAT_TUNE[bar] ?? []).map(([step, pitch, duration, options = {}]) =>
		createNote(step, pitch, duration, options.velocity ?? 0.74, {
			pitchBend: options.bend ?? 0,
			...(options.articulation ? { articulation: options.articulation } : {}),
			...(options.timing ? { timingOffset: options.timing } : {}),
		})
	)
);

const pianoTune = buildPart((bar) =>
	(PIANO_TUNE[bar] ?? []).map(([step, pitch, duration], index) =>
		createNote(step, pitch, duration, 0.74 + 0.05 * (index % 3), {
			timingOffset: 0.05 * wander(bar, step),
		})
	)
);

/** Skipping chords in A, a lazier long-short push in B */
const pianoChords = buildPart((bar, [first, second]) => {
	if (bar === BREAK_BAR) {
		return first.voicing.map((pitch) => createNote(0, pitch - 12, 1, 0.6));
	}
	const hits: Array<[step: number, duration: number, velocity: number]> =
		isBridge(bar)
			? [
					[0, 5, 0.6],
					[6, 2, 0.5],
				]
			: [
					[4, 1, 0.68],
					[12, 1, 0.61],
					...(bar % 4 === 2 ? [[15, 1, 0.5] as [number, number, number]] : []),
				];
	return hits.flatMap(([step, duration, velocity]) =>
		(step < 8 ? first : second).voicing.map((pitch, index) =>
			createNote(
				step,
				pitch,
				duration,
				velocity + 0.05 * wander(bar, step) + 0.03 * index,
				// Fingers land a hair apart
				{ timingOffset: 0.03 * index + 0.03 * wander(bar, step) }
			)
		)
	);
});

/** Left hand and bass share a line that steps into the next chord */
const bassLine = (bar: number, [first, second]: ChordBar): Bar => {
	if (bar === BREAK_BAR) {
		return [[0, first.bass[0], 1]];
	}
	const next = CAT_ISLAND_CHORDS[(bar + 1) % TOTAL_BARS]?.[0].bass[0] ?? 41;
	const answer = first === second ? first.bass[1] : second.bass[0];
	const approach = next + (answer > next ? 1 : -1);
	return [
		[0, first.bass[0], 3],
		[8, answer, 3],
		...(bar % 2 === 1 ? [[14, approach, 1] as NoteTuple] : []),
	];
};

const leftHand = buildPart((bar, chords) =>
	bassLine(bar, chords).map(([step, pitch, duration]) =>
		createNote(step, pitch, duration, 0.62 + 0.05 * wander(bar, step))
	)
);

const softBass = buildPart((bar, chords) =>
	bassLine(bar, chords).map(([step, pitch, duration]) =>
		createNote(step, pitch, duration, step === 0 ? 0.5 : 0.42)
	)
);

const HAT = 2;
const LOW_TAP = 4;
const CLAP = 6;
const percussion = buildPart((bar) => {
	if (bar === BREAK_BAR) {
		return [createNote(0, LOW_TAP, 1, 0.3)];
	}
	const hats = isBridge(bar) ? [4, 12] : [2, 6, 7, 10, 14];
	return [
		createNote(0, LOW_TAP, 1, 0.3),
		createNote(bar % 4 === 3 ? 10 : 8, LOW_TAP, 1, 0.22),
		...(isBridge(bar)
			? []
			: [createNote(4, CLAP, 1, 0.19), createNote(12, CLAP, 1, 0.22)]),
		...hats.map((step) =>
			createNote(
				step,
				HAT,
				1,
				(step === 7 ? 0.2 : 0.36) + 0.05 * wander(bar, step)
			)
		),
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
	bpm: 128,
	beatsPerBar: 4,
	stepsPerBeat: 4,
	totalBars: TOTAL_BARS,
	loopStartBar: 0,
	loopEndBar: TOTAL_BARS - 1,
	swing: 0.45,
	rootKey: "F",
	scale: "major",
	masterVolume: 1,
	sections: ["Hook", "Strut", "Sigh", "Home"].map((name, index) => ({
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
			volume: 0.46,
			envelope: { attack: 0.02, release: 0.12 },
			modern: { cutoff: 520, filterEnv: 1.7 },
		}),
		createChannel(pianoTune, {
			id: "ci-piano",
			name: "Piano Tune",
			color: "#fde68a",
			presetId: "modern-grand-piano",
			volume: 1.2,
		}),
		createChannel(pianoChords, {
			id: "ci-piano-chords",
			name: "Piano Chords",
			color: "#fcd34d",
			presetId: "modern-grand-piano",
			volume: 1.1,
			pan: -0.1,
		}),
		createChannel(leftHand, {
			id: "ci-piano-left",
			name: "Piano Left Hand",
			color: "#fbbf24",
			presetId: "modern-grand-piano",
			volume: 1,
			pan: -0.15,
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
