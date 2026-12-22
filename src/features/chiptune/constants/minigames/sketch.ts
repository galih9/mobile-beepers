import type {
	Channel,
	MusicalKey,
	NoteEvent,
	Pattern,
	ScaleType,
	SongProject,
} from "../../types/music";
import {
	createModernSongChannel,
	type ModernSongChannelOptions,
} from "../modernSongChannel";

/**
 * A small notation for writing short game loops by hand.
 *
 * Melody bars are strings of `step pitch / length marks`, e.g. "0A4/3 4C5/2.":
 *   .  short (staccato)      ~  slides in from the note before
 *   -  softer                >  louder
 *   v  droops at the end     ^  lifts at the end, like a question
 *
 * Chord charts are strings with one bar per "|" and evenly split chords inside
 * a bar, e.g. "Cmaj7 | Dm7 G7".
 */

const PITCH_CLASSES: Record<string, number> = {
	C: 0,
	D: 2,
	E: 4,
	F: 5,
	G: 7,
	A: 9,
	B: 11,
};

const CHORD_INTERVALS: Record<string, Array<number>> = {
	"": [0, 4, 7],
	m: [0, 3, 7],
	"6": [0, 4, 7, 9],
	m6: [0, 3, 7, 9],
	"7": [0, 4, 7, 10],
	m7: [0, 3, 7, 10],
	maj7: [0, 4, 7, 11],
	dim7: [0, 3, 6, 9],
	"7sus": [0, 5, 7, 10],
};

export interface SketchChord {
	symbol: string;
	root: number;
	/** Pitch classes, root first */
	tones: Array<number>;
}

const letterToPitchClass = (name: string): number => {
	const base = PITCH_CLASSES[name.charAt(0)] ?? 0;
	const accidental = name.charAt(1);
	const shift = accidental === "#" ? 1 : accidental === "b" ? -1 : 0;
	return (base + shift + 12) % 12;
};

export const parseChord = (symbol: string): SketchChord => {
	const match = /^([A-G][#b]?)(.*)$/.exec(symbol);
	const intervals = CHORD_INTERVALS[match?.[2] ?? "?"];
	if (!match?.[1] || !intervals) {
		throw new Error(`Unknown chord "${symbol}"`);
	}
	const root = letterToPitchClass(match[1]);
	return {
		symbol,
		root,
		tones: intervals.map((interval) => (root + interval) % 12),
	};
};

export const parseChart = (chart: string): Array<Array<SketchChord>> =>
	chart.split("|").map((bar) => bar.trim().split(/\s+/).map(parseChord));

/** Lowest pitch of a pitch class at or above `from` */
const pitchFrom = (pitchClass: number, from: number): number =>
	from + ((((pitchClass - from) % 12) + 12) % 12);

export interface SketchHit {
	step: number;
	pitch: number;
	duration: number;
	velocity: number;
	extras?: Partial<NoteEvent>;
}

export interface BarContext {
	bar: number;
	stepsPerBar: number;
	totalBars: number;
	chordAt: (step: number) => SketchChord;
	/** First chord of the following bar (the loop's first bar after the last) */
	nextChord: SketchChord;
}

type BarWriter = (context: BarContext) => Array<SketchHit>;

const NOTE_PATTERN = /^(\d+)([A-G][#b]?)(\d)\/(\d+)([.~\-v^>]*)$/;

/** Hand-written melody, one string per bar ("" is a rest) */
export const melody =
	(bars: Array<string>, velocity = 0.74): BarWriter =>
	({ bar }) =>
		(bars[bar] ?? "")
			.split(/\s+/)
			.filter(Boolean)
			.map((text) => {
				const match = NOTE_PATTERN.exec(text);
				if (!match) {
					throw new Error(`Cannot read note "${text}"`);
				}
				const [, step, name = "C", octave, duration, marks = ""] = match;
				const has = (mark: string): boolean => marks.includes(mark);
				const extras: Partial<NoteEvent> = {};
				if (has(".")) {
					extras.articulation = "staccato";
				} else if (has("~")) {
					extras.articulation = "legato";
				}
				if (has("v")) {
					extras.pitchBend = -2;
				} else if (has("^")) {
					extras.pitchBend = 2;
				}
				return {
					step: Number(step),
					pitch: letterToPitchClass(name) + (Number(octave) + 1) * 12,
					duration: Number(duration),
					velocity: velocity + (has(">") ? 0.12 : has("-") ? -0.14 : 0),
					extras,
				};
			});

/** Small repeatable unevenness, so parts don't sound stamped out (-1 to 1) */
const wander = (bar: number, step: number): number =>
	Math.sin(bar * 9.1 + step * 3.7);

interface CompOptions {
	/** Steps to play on; a second list is used for every other bar */
	steps: Array<number>;
	oddSteps?: Array<number>;
	/** Lowest pitch of the voicing */
	from: number;
	duration?: number;
	velocity?: number;
	/** Bars this part sits out */
	rest?: Array<number>;
}

const chordVoicing = (chord: SketchChord, from: number): Array<number> => {
	// The bass has the root, so four-note chords leave it out here
	const tones = chord.tones.length > 3 ? chord.tones.slice(1) : chord.tones;
	return tones.map((tone) => pitchFrom(tone, from)).sort((a, b) => a - b);
};

/** Rhythm chords */
export const comp =
	({
		steps,
		oddSteps = steps,
		from,
		duration = 2,
		velocity = 0.62,
		rest = [],
	}: CompOptions): BarWriter =>
	({ bar, stepsPerBar, chordAt }) =>
		rest.includes(bar)
			? []
			: (bar % 2 === 0 ? steps : oddSteps).flatMap((step) =>
					chordVoicing(chordAt(step), from).map((pitch, index) => ({
						step,
						pitch,
						duration: Math.min(duration, stepsPerBar - step),
						velocity: velocity + 0.05 * wander(bar, step) + 0.02 * index,
						extras: {
							timingOffset: 0.025 * index + 0.025 * wander(bar, step),
						},
					}))
				);

/** Broken chords: `shape` picks voicing notes (3 and up wrap an octave higher) */
export const arpeggio =
	({
		steps,
		oddSteps = steps,
		shape,
		from,
		duration = 2,
		velocity = 0.55,
		rest = [],
	}: CompOptions & { shape: Array<number> }): BarWriter =>
	({ bar, stepsPerBar, chordAt }) =>
		rest.includes(bar)
			? []
			: (bar % 2 === 0 ? steps : oddSteps).map((step, index) => {
					const voicing = chordVoicing(chordAt(step), from);
					const position = shape[index % shape.length] ?? 0;
					return {
						step,
						pitch:
							(voicing[position % voicing.length] ?? from) +
							12 * Math.floor(position / voicing.length),
						duration: Math.min(duration, stepsPerBar - step),
						velocity: velocity + 0.06 * wander(bar, step),
						extras: { timingOffset: 0.03 * wander(bar, step) },
					};
				});

export type BassMove = "root" | "third" | "fifth" | "octave" | "approach";
type BassHit = [step: number, move: BassMove, duration: number];

/** Bass line from chord moves; "approach" steps into the next chord's root */
export const bassLine =
	(hits: Array<BassHit>, from = 38, velocity = 0.6): BarWriter =>
	({ bar, stepsPerBar, chordAt, nextChord }) =>
		hits.map(([step, move, duration]) => {
			const chord = chordAt(step);
			const root = pitchFrom(chord.root, from);
			const target = pitchFrom(
				// A chord change later in the bar is the target, else the next bar
				[...Array(stepsPerBar - step).keys()]
					.map((offset) => chordAt(step + offset))
					.find((candidate) => candidate !== chord)?.root ?? nextChord.root,
				from
			);
			const third = root + (((chord.tones[1] ?? 4) - chord.root + 12) % 12);
			const fifth = root + (((chord.tones[2] ?? 7) - chord.root + 12) % 12);
			const pitch = {
				root,
				third,
				fifth,
				octave: root + 12,
				approach: target + (target >= root ? -1 : 1),
			}[move];
			return {
				step,
				pitch,
				duration,
				velocity: velocity + (step === 0 ? 0.06 : 0) + 0.03 * wander(bar, step),
			};
		});

/** Soft percussion voices only: the hard kick and snare fight the meow */
const SOFT_DRUMS = { hat: 2, openHat: 3, lowTap: 4, highTap: 5, clap: 6 };
type SoftDrum = keyof typeof SOFT_DRUMS;

export const softDrums =
	(
		pattern: Partial<Record<SoftDrum, { steps: Array<number>; level: number }>>,
		rest: Array<number> = []
	): BarWriter =>
	({ bar }) =>
		rest.includes(bar)
			? []
			: Object.entries(pattern).flatMap(([name, { steps, level }]) =>
					steps.map((step) => ({
						step,
						pitch: SOFT_DRUMS[name as SoftDrum],
						duration: 1,
						velocity: Math.max(
							0.1,
							level * (step % 4 === 0 ? 1 : 0.85) + 0.03 * wander(bar, step)
						),
					}))
				);

export interface SketchPart extends Omit<
	ModernSongChannelOptions,
	"color" | "id"
> {
	/** Unique within the song; the cat's melody is always "cat" */
	key: string;
	color?: string;
	write: BarWriter;
}

export interface SongSketch {
	/** Short id, also used in channel and note ids */
	key: string;
	title: string;
	bpm: number;
	beatsPerBar?: number;
	swing?: number;
	rootKey: MusicalKey;
	scale: ScaleType;
	chords: string;
	parts: Array<SketchPart>;
}

const PART_COLORS = [
	"#fdba74",
	"#fde68a",
	"#a5f3fc",
	"#c4b5fd",
	"#93c5fd",
	"#cbd5e1",
	"#f9a8d4",
];

export const buildSketch = (sketch: SongSketch): SongProject => {
	const beatsPerBar = sketch.beatsPerBar ?? 4;
	const stepsPerBar = beatsPerBar * 4;
	const chart = parseChart(sketch.chords);
	const fallback = parseChord("C");

	const channels = sketch.parts.map((part, partIndex): Channel => {
		const { key, write, color, ...options } = part;
		const patterns: Record<string, Pattern> = {};
		const barSequence = chart.map((chords, bar) => {
			const hits = write({
				bar,
				stepsPerBar,
				totalBars: chart.length,
				chordAt: (step) =>
					chords[Math.floor((step / stepsPerBar) * chords.length)] ?? fallback,
				nextChord: chart[(bar + 1) % chart.length]?.[0] ?? fallback,
			});
			if (hits.length === 0) {
				return 0;
			}
			patterns[String(bar + 1)] = {
				index: bar + 1,
				notes: hits.map(({ extras, ...hit }, index) => ({
					id: `${sketch.key}-${key}-${bar + 1}-${index + 1}`,
					...hit,
					pitchBend: 0,
					...extras,
				})),
			};
			return bar + 1;
		});
		return createModernSongChannel(
			{ barSequence, patterns },
			{
				...options,
				id: `${sketch.key}-${key}`,
				color: color ?? PART_COLORS[partIndex % PART_COLORS.length] ?? "#fff",
			}
		);
	});

	return {
		id: `demo-game-${sketch.key}`,
		title: sketch.title,
		author: "UltraBeep Demo",
		engine: "modern",
		bpm: sketch.bpm,
		beatsPerBar,
		stepsPerBeat: 4,
		totalBars: chart.length,
		loopStartBar: 0,
		loopEndBar: chart.length - 1,
		swing: sketch.swing ?? 0,
		rootKey: sketch.rootKey,
		scale: sketch.scale,
		masterVolume: 1,
		updatedAt: 1766400000000,
		channels,
	};
};

/** The singing cat, with per-song character */
export const cat = (
	bars: Array<string>,
	options: Partial<SketchPart> = {}
): SketchPart => ({
	key: "cat",
	name: "Cat",
	presetId: "modern-meow-lead",
	volume: 0.46,
	...options,
	envelope: { attack: 0.02, release: 0.12, ...options.envelope },
	modern: { cutoff: 540, filterEnv: 1.7, ...options.modern },
	write: melody(bars),
});

/** Quiet round low end that follows a bass part */
export const subBass = (write: BarWriter): SketchPart => ({
	key: "sub",
	name: "Soft Bass",
	presetId: "modern-sub-bass",
	volume: 0.12,
	modern: { sidechain: 0, drive: 0 },
	write,
});

export const lightPercussion = (write: BarWriter): SketchPart => ({
	key: "percussion",
	name: "Light Percussion",
	presetId: "modern-punch-kit",
	type: "drum",
	volume: 0.3,
	modern: { drive: 0, reverbSend: 0.1 },
	write,
});
