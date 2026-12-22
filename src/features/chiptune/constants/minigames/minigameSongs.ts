import type { SongProject } from "../../types/music";
import {
	arpeggio,
	bassLine,
	buildSketch,
	cat,
	comp,
	lightPercussion,
	melody,
	softDrums,
	subBass,
} from "./sketch";

/**
 * One short loop for each Fruityzer mini-game. Every one is led by the cat, but
 * each has its own genre. Each tune is built on a short idea that comes back.
 */

// ─── Fruit Drop: relaxed bossa nova for thinking about the next drop ─────────

const dropHook = [
	"0G4/3 3E4/3- 6G4/2 8B4/6~",
	"4A4/2- 6G4/2 8E4/6",
	"0A4/3 3F4/3- 6A4/2 8C5/6~",
	"4B4/2- 6A4/2 8F4/6v",
	"0B4/3 3G4/3- 6B4/2 8D5/6~",
	"4C#5/3 7A4/1- 8G4/6",
];
const bossaBass = bassLine([
	[0, "root", 5],
	[6, "fifth", 2],
	[8, "fifth", 5],
	[14, "approach", 2],
]);
const fruitDrop = buildSketch({
	key: "fruit-drop",
	title: "Paw Drop Bossa",
	bpm: 124,
	rootKey: "C",
	scale: "major",
	chords:
		"Cmaj7 | Cmaj7 | Dm7 | G7 | Em7 | A7 | Dm7 | G7 | Cmaj7 | Cmaj7 | Fmaj7 | Fm6 | Em7 | A7 | Dm7 G7 | C6",
	parts: [
		cat([
			...dropHook,
			"0F4/3 3A4/3 6C5/2 8A4/5",
			"0G4/2. 3G4/2. 6G4/6v",
			"0G4/3 3E4/3- 6G4/2 8B4/6~",
			"4A4/2- 6G4/2 8E4/6",
			"0A4/3 3F4/3- 6A4/2 8C5/6~",
			"4C5/2- 6Ab4/2 8F4/6",
			"0B4/3 3G4/3- 6B4/2 8D5/6~",
			"4C#5/3 7A4/1- 8G4/6",
			"0F4/3 3A4/3 6D5/2 8B4/4 12G4/3-",
			"0E4/2. 3E4/2. 6C4/6v",
		]),
		{
			key: "keys",
			name: "Electric Piano",
			presetId: "modern-electric-piano",
			volume: 0.28,
			write: comp({
				steps: [0, 6, 12],
				oddSteps: [4, 10],
				from: 64,
				duration: 3,
			}),
		},
		{
			key: "piano-bass",
			name: "Piano Bass",
			presetId: "modern-grand-piano",
			volume: 0.7,
			write: bossaBass,
		},
		subBass(bossaBass),
		lightPercussion(
			softDrums({
				hat: { steps: [0, 2, 4, 6, 8, 10, 12, 14], level: 0.3 },
				highTap: { steps: [0, 6, 12], level: 0.2 },
			})
		),
	],
});

// ─── Frenzy: fast, bright dance-pop ──────────────────────────────────────────

const zoomHook = [
	"0A4/2. 3A4/1- 4C5/2 6A4/2 8F4/2- 10A4/5~",
	"0B4/2. 3B4/1- 4D5/2 6B4/2 8G4/2- 10B4/5~",
	"0C5/2. 3C5/1- 4E5/2> 6D5/2 8C5/2 10A4/5",
];
const frenzyBass = bassLine([
	[0, "root", 2],
	[2, "octave", 1],
	[4, "root", 2],
	[6, "octave", 1],
	[8, "root", 2],
	[10, "octave", 1],
	[12, "root", 2],
	[14, "approach", 1],
]);
const frenzy = buildSketch({
	key: "frenzy",
	title: "Zoomies!",
	bpm: 168,
	rootKey: "A",
	scale: "minor",
	chords:
		"F | G | Am | Am | F | G | C | E7 | F | G | Am | C | Dm7 | F | E7sus | E7",
	parts: [
		cat(
			[
				...zoomHook,
				"8E4/2- 10G4/2- 12A4/3v",
				...zoomHook.slice(0, 2),
				"0E5/4> 4D5/2 6C5/2 8G4/6",
				"0G#4/2. 4B4/2. 8E5/6v",
				...zoomHook,
				"0G4/2- 2C5/2 4E5/8v",
				"0D5/3 3C5/1- 4A4/2 6F4/2- 8A4/6",
				"0C5/3 3A4/1- 4F4/2 6A4/2- 8C5/6~",
				"0B4/2. 3B4/2. 6B4/2. 8E4/6",
				"0G#4/2- 2B4/2 4D5/2 6E5/6^",
			],
			{ envelope: { attack: 0.012, release: 0.08 } }
		),
		{
			key: "pluck",
			name: "Sparkle Pluck",
			presetId: "modern-future-pluck",
			volume: 0.55,
			pan: 0.12,
			modern: { sidechain: 0 },
			write: arpeggio({
				steps: [0, 2, 4, 6, 8, 10, 12, 14],
				shape: [0, 1, 2, 3, 2, 1, 2, 1],
				from: 65,
				duration: 1,
			}),
		},
		{
			key: "piano",
			name: "Bouncy Piano",
			presetId: "modern-grand-piano",
			volume: 0.57,
			write: comp({ steps: [2, 6, 10, 14], from: 60, duration: 1 }),
		},
		{
			key: "piano-bass",
			name: "Piano Bass",
			presetId: "modern-grand-piano",
			volume: 0.55,
			write: frenzyBass,
		},
		subBass(
			bassLine([
				[0, "root", 3],
				[4, "root", 3],
				[8, "root", 3],
				[12, "root", 3],
			])
		),
		lightPercussion(
			softDrums({
				lowTap: { steps: [0, 4, 8, 12], level: 0.32 },
				hat: { steps: [2, 6, 10, 14], level: 0.4 },
				clap: { steps: [4, 12], level: 0.24 },
			})
		),
	],
});

// ─── Slash: ninja cat with a plucked harp and running drums ──────────────────

const ninjaHook = [
	"0D4/2. 3D4/1- 4F4/2 6E4/2- 8D4/3 12A4/4~",
	"0A4/3 4Bb4/1- 5A4/1- 6F4/2 8A4/6v",
];
const slash = buildSketch({
	key: "slash",
	title: "Ninja Whiskers",
	bpm: 150,
	rootKey: "D",
	scale: "harmonicMinor",
	chords:
		"Dm | Dm | Bb | A7 | Dm | Dm | Gm | A7 | Bb | C | Dm | Dm | Bb | C | A7sus | A7",
	parts: [
		cat(
			[
				...ninjaHook,
				"0D5/2. 3D5/1- 4Bb4/2 6A4/2- 8F4/3 12D4/3",
				"0E4/3 4F4/1- 5E4/1- 6C#4/2 8E4/6",
				...ninjaHook,
				"0D5/3 3Bb4/1- 4G4/2 6Bb4/2- 8D5/6~",
				"0C#5/4 4A4/2 6E4/2- 8A4/6v",
				"0F4/6 6D4/2- 8Bb4/7~",
				"0G4/6 6E4/2- 8C5/7~",
				"0D5/4> 4C5/2- 6A4/2 8F4/2 10A4/5",
				"",
				"0F4/6 6D4/2- 8Bb4/7~",
				"0G4/6 6E4/2- 8C5/7~",
				"0D5/3 3D5/1- 4E5/2 6D5/2- 8A4/6",
				"0C#5/2. 4A4/2. 8E4/4 12A4/3v",
			],
			{ envelope: { attack: 0.012, release: 0.09 } }
		),
		{
			key: "harp",
			name: "Plucked Harp",
			presetId: "modern-harp",
			volume: 0.4,
			pan: 0.12,
			write: arpeggio({
				steps: [0, 2, 3, 6, 8, 10, 11, 14],
				shape: [0, 1, 2, 1, 3, 2, 1, 2],
				from: 62,
				rest: [11],
			}),
		},
		{
			key: "harp-solo",
			name: "Harp Solo",
			presetId: "modern-harp",
			volume: 0.57,
			write: melody([
				...Array<string>(11).fill(""),
				"0D5/2 2F5/1 3E5/1 4D5/2 6A4/2 8Bb4/1 9A4/1 10F4/2 12E4/1 13F4/1 14A4/2",
			]),
		},
		{
			key: "strings",
			name: "Staccato Strings",
			presetId: "modern-staccato-strings",
			volume: 1.2,
			modern: { sidechain: 0 },
			write: comp({ steps: [0, 6, 12], from: 53, duration: 2, velocity: 0.9 }),
		},
		subBass(
			bassLine([
				[0, "root", 3],
				[6, "root", 2],
				[12, "root", 2],
			])
		),
		lightPercussion(
			softDrums({
				lowTap: { steps: [0, 3, 6, 11], level: 0.34 },
				highTap: { steps: [8, 14], level: 0.24 },
				hat: { steps: [2, 6, 10, 14], level: 0.32 },
			})
		),
	],
});

// ─── Skewer Sizzle: lazy funk at the grill ───────────────────────────────────

const sizzleHook = [
	"0E4/2. 3G4/1- 4A4/2. 7Bb4/1- 8B4/4~",
	"0A4/3 3G4/1- 4E4/5v",
];
const funkBass = bassLine([
	[0, "root", 2],
	[3, "root", 1],
	[6, "octave", 1],
	[8, "fifth", 2],
	[11, "root", 1],
	[14, "approach", 2],
]);
const skewer = buildSketch({
	key: "skewer",
	title: "Sizzle Strut",
	bpm: 108,
	swing: 0.4,
	rootKey: "E",
	scale: "blues",
	chords:
		"Em7 | A7 | Em7 | A7 | Em7 | A7 | Cmaj7 | B7 | Am7 | D7 | Gmaj7 | Cmaj7 | Am7 | B7 | Em7 | B7",
	parts: [
		cat([
			...sizzleHook,
			"0E4/2. 3G4/1- 4A4/2. 7Bb4/1- 8B4/2 10D5/5~",
			"0C#5/3 3A4/1- 4G4/2 6E4/6v",
			...sizzleHook,
			"0E4/2 2G4/2 4B4/3 8C5/3 12B4/3-",
			"0A4/2. 3A4/1- 4F#4/2 8D#4/6^",
			"0C5/3 3A4/1- 4G4/2 6E4/2- 8A4/6",
			"0C5/3 3A4/1- 4F#4/2 6A4/2- 8D4/6",
			"0B4/3 3G4/1- 4F#4/2 6G4/2- 8D5/6~",
			"0B4/3 3G4/1- 4E4/2 6G4/2 8C5/6",
			"0C5/2. 4A4/2. 8E4/2 10A4/5",
			"0B4/2. 4F#4/2. 8A4/2 10D#4/5",
			"0E4/2. 3G4/1- 4A4/2. 7Bb4/1- 8B4/6v",
			"",
		]),
		{
			key: "keys",
			name: "Funky Keys",
			presetId: "modern-electric-piano",
			volume: 0.14,
			modern: { drive: 0.15 },
			write: comp({
				steps: [2, 7, 10],
				oddSteps: [2, 6, 7, 13],
				from: 62,
				duration: 1,
				velocity: 0.68,
				rest: [15],
			}),
		},
		{
			key: "piano-fill",
			name: "Piano Fill",
			presetId: "modern-grand-piano",
			volume: 1.14,
			write: melody([
				...Array<string>(15).fill(""),
				"0B4/2 3D5/1 4D#5/2 6F#5/2 8A5/2 11F#5/1 12D#5/2 14B4/2",
			]),
		},
		{
			key: "piano-bass",
			name: "Piano Bass",
			presetId: "modern-grand-piano",
			volume: 0.74,
			write: funkBass,
		},
		subBass(funkBass),
		lightPercussion(
			softDrums({
				lowTap: { steps: [0, 10], level: 0.32 },
				clap: { steps: [4, 12], level: 0.24 },
				hat: { steps: [0, 2, 3, 4, 6, 8, 10, 11, 12, 14], level: 0.28 },
			})
		),
	],
});

// ─── Juice Jumble: dreamy, watery puzzle music ───────────────────────────────

const puddleHook = [
	"0A4/6 8G4/2- 10E4/5",
	"0B4/6 8A4/2- 10G4/5",
	"0G4/3 4B4/2 6D5/6~",
	"0C5/4 4A4/8v",
];
const jumble = buildSketch({
	key: "jumble",
	title: "Puddle Paws",
	bpm: 100,
	rootKey: "C",
	scale: "major",
	chords:
		"Fmaj7 | G | Em7 | Am7 | Fmaj7 | G | Cmaj7 | Cmaj7 | Fmaj7 | G | Em7 | Am7 | Dm7 | G7sus | Cmaj7 | C6",
	parts: [
		cat(
			[
				...puddleHook,
				...puddleHook.slice(0, 2),
				"0G4/3 4E4/2- 6D4/2- 8E4/6",
				"",
				...puddleHook,
				"0F4/4 4A4/4 8D5/6~",
				"0C5/4 4B4/2- 6A4/2- 8G4/6",
				"0E4/8v",
				"",
			],
			{
				envelope: { attack: 0.045, release: 0.24 },
				modern: { filterEnv: 1.5, reverbSend: 0.32, chorus: 0.3 },
			}
		),
		{
			key: "drops",
			name: "Water Drops",
			presetId: "modern-glass-bells",
			volume: 0.29,
			pan: 0.2,
			write: arpeggio({
				steps: [0, 3, 6, 8, 11, 14],
				shape: [0, 2, 1, 3, 2, 1],
				from: 67,
			}),
		},
		{
			key: "drops-answer",
			name: "Bell Answer",
			presetId: "modern-glass-bells",
			volume: 0.61,
			write: melody([
				...Array<string>(7).fill(""),
				"0G5/2 3E5/1 4G5/2 7B5/1 8C6/6",
				...Array<string>(7).fill(""),
				"0C6/2 3A5/1 4G5/2 7E5/1 8G5/6",
			]),
		},
		{
			key: "piano",
			name: "Soft Piano",
			presetId: "modern-dream-piano",
			volume: 0.98,
			modern: { sidechain: 0 },
			write: comp({
				steps: [0],
				oddSteps: [0, 10],
				from: 57,
				duration: 6,
				velocity: 0.55,
			}),
		},
		subBass(
			bassLine([
				[0, "root", 7],
				[10, "fifth", 5],
			])
		),
		lightPercussion(
			softDrums({
				highTap: { steps: [4, 7, 12], level: 0.22 },
				hat: { steps: [2, 6, 10, 14], level: 0.26 },
			})
		),
	],
});

// ─── Fruit Basket: orchard hoedown ───────────────────────────────────────────

const orchardHook = [
	"0G4/2 2A4/1- 3B4/1- 4D5/3> 8B4/2 10A4/2- 12G4/3",
	"0D4/2 2G4/1- 3A4/1- 4B4/3 8G4/2 10E4/2- 12D4/3",
];
const basket = buildSketch({
	key: "basket",
	title: "Orchard Hop",
	bpm: 132,
	swing: 0.2,
	rootKey: "G",
	scale: "major",
	chords:
		"G | G | C | D7 | G | Em | C D7 | G | C | G | A7 | D7 | C | G | D7 | G",
	parts: [
		cat([
			...orchardHook,
			"0C4/2 2E4/1- 3G4/1- 4C5/3> 8A4/2 10G4/2- 12E4/3",
			"0F#4/3 4A4/2 6C5/2 8D5/5v",
			"0G4/2 2A4/1- 3B4/1- 4D5/3> 8B4/2 10A4/2- 12G4/3",
			"0B4/3 4G4/2 6A4/1- 7B4/1- 8E4/5",
			"0C5/2 2B4/1- 3A4/1- 4G4/3 8F#4/2 10A4/2- 12C5/3",
			"0B4/2 4G4/2. 6G4/2. 8G4/4v",
			"0E5/5~ 6D5/2- 8C5/4 12G4/3",
			"0D5/5~ 6C5/2- 8B4/4 12G4/3",
			"0C#5/3 4B4/2- 6A4/2- 8G4/2 10A4/5",
			"0F#4/2. 4A4/2. 8D4/5^",
			"0C5/2 2B4/1- 3A4/1- 4G4/3 8E4/2 10G4/2- 12C5/3",
			"0B4/2 2A4/1- 3G4/1- 4D4/3 8G4/2 10A4/2- 12B4/3",
			"0A4/2 2B4/1- 3C5/1- 4D5/3 8C5/2 10A4/2- 12F#4/3",
			"0G4/2. 4G4/2. 6G4/5v",
		]),
		{
			key: "piano",
			name: "Barn Piano",
			presetId: "modern-grand-piano",
			volume: 0.94,
			write: comp({ steps: [4, 12], from: 64, duration: 1 }),
		},
		{
			key: "fiddle",
			name: "Fiddles",
			presetId: "modern-staccato-strings",
			volume: 1.2,
			pan: 0.15,
			modern: { sidechain: 0 },
			write: arpeggio({
				steps: [2, 3, 6, 10, 11, 14],
				shape: [1, 2, 0, 1, 2, 0],
				from: 67,
				duration: 2,
				velocity: 0.85,
			}),
		},
		{
			key: "piano-bass",
			name: "Piano Bass",
			presetId: "modern-grand-piano",
			volume: 0.94,
			write: bassLine([
				[0, "root", 3],
				[8, "fifth", 3],
			]),
		},
		subBass(
			bassLine([
				[0, "root", 3],
				[8, "fifth", 3],
			])
		),
		lightPercussion(
			softDrums({
				lowTap: { steps: [0, 8], level: 0.32 },
				clap: { steps: [4, 12], level: 0.24 },
				hat: { steps: [2, 3, 6, 10, 11, 14], level: 0.3 },
			})
		),
	],
});

// ─── Cake Stack: music-box waltz, swaying like the sliding layers ────────────

const waltzBass = bassLine([[0, "root", 4]]);
const cake = buildSketch({
	key: "cake",
	title: "Frosting Waltz",
	bpm: 156,
	beatsPerBar: 3,
	rootKey: "D#",
	scale: "major",
	chords:
		"Eb | Eb | Fm7 | Bb7 | Fm7 | Bb7 | Eb | Eb | Cm | Cm | Fm7 | Fm7 | Bb7 | Bb7 | Eb | Bb7 | Eb | Eb7 | Ab | Abm6 | Eb | Bb7 | Eb | Bb7",
	parts: [
		cat(
			[
				"0G4/7 8Bb4/3",
				"0Eb5/8~",
				"0C5/7 8Ab4/3-",
				"0F4/8",
				"0Ab4/7 8C5/3",
				"0D5/8~",
				"0Bb4/4 4G4/4- 8F4/3-",
				"0Eb4/8v",
				"0C5/7 8D5/3-",
				"0Eb5/4 4D5/4- 8C5/3",
				"0C5/7 8Ab4/3-",
				"0F4/8",
				"0D4/4 4F4/4 8Ab4/3",
				"0D5/8~",
				"0Bb4/4. 4Bb4/4. 8Bb4/3",
				"0Ab4/4- 4F4/4-",
				"0G4/7 8Bb4/3",
				"0Db5/8~",
				"0C5/7 8Ab4/3-",
				"0B4/8",
				"0Bb4/4 4G4/4- 8Eb4/3-",
				"0F4/4 4Ab4/4 8D5/3",
				"0Eb5/8v",
				"",
			],
			{ envelope: { attack: 0.03, release: 0.16 } }
		),
		{
			key: "piano",
			name: "Waltz Piano",
			presetId: "modern-grand-piano",
			volume: 0.67,
			write: comp({ steps: [4, 8], from: 65, duration: 2 }),
		},
		{
			key: "music-box",
			name: "Music Box",
			presetId: "modern-glass-bells",
			volume: 0.33,
			pan: 0.2,
			write: arpeggio({
				steps: [],
				oddSteps: [2, 4, 6, 8, 10],
				shape: [0, 1, 2, 3, 2],
				from: 67,
			}),
		},
		{
			key: "harp",
			name: "Harp Turn",
			presetId: "modern-harp",
			volume: 0.46,
			write: melody([
				...Array<string>(23).fill(""),
				"0Bb4/2 2D5/2 4F5/2 6Ab5/2 8Bb5/2 10Ab5/2",
			]),
		},
		{
			key: "piano-bass",
			name: "Piano Bass",
			presetId: "modern-grand-piano",
			volume: 0.96,
			write: waltzBass,
		},
		subBass(waltzBass),
		lightPercussion(
			softDrums({
				lowTap: { steps: [0], level: 0.24 },
				hat: { steps: [4, 8], level: 0.3 },
			})
		),
	],
});

// ─── Café Rush: swing jazz (written half-time, so 16ths swing like 8ths) ─────

const baristaHook = [
	"0D4/1 1F4/1- 2G4/1 3Bb4/2 6G4/1- 8B4/3~ 11G4/1- 12F4/2",
	"0Eb4/1 1G4/1- 2Bb4/1 3C5/2 6Bb4/1- 8A4/3~ 11F4/1- 12Eb4/3",
];
const walkingBass = bassLine([
	[0, "root", 2],
	[2, "third", 2],
	[4, "fifth", 2],
	[6, "approach", 2],
	[8, "root", 2],
	[10, "third", 2],
	[12, "fifth", 2],
	[14, "approach", 2],
]);
const cafe = buildSketch({
	key: "cafe",
	title: "Barista Cat",
	bpm: 90,
	swing: 0.6,
	rootKey: "A#",
	scale: "major",
	chords:
		"Bb6 G7 | Cm7 F7 | Dm7 G7 | Cm7 F7 | Ebmaj7 Edim7 | Bb6 G7 | C7 C7 | Cm7 F7 | Bb6 G7 | Cm7 F7 | Cm7 F7 | Bb6 F7",
	parts: [
		cat(
			[
				...baristaHook,
				"0F4/1 1A4/1- 2C5/1 3D5/3~ 8B4/2 10G4/2. 12F4/3",
				"0Eb4/2. 2G4/2. 4Bb4/3 8A4/1 9C5/2 12F4/3v",
				"0G4/3 3Bb4/1- 4D5/3 8Db5/3 11Bb4/1- 12G4/3",
				"0F4/3 3Bb4/1- 4D5/3 8B4/3 11G4/1- 12F4/3",
				"0E4/1 1G4/1- 2Bb4/1 3C5/4~ 8E4/1 9G4/1- 10Bb4/1 11C5/4^",
				"0C5/2. 3Bb4/1- 4G4/2 8A4/2. 11C5/1- 12Eb5/3",
				...baristaHook,
				"0Eb4/1 1G4/1- 2C5/1 3Bb4/3 8A4/1 9C5/1- 10Eb5/1 11C5/3",
				"0Bb4/2. 3F4/1- 4Bb4/3v",
			],
			{ envelope: { attack: 0.014, release: 0.09 } }
		),
		{
			key: "piano",
			name: "Jazz Piano",
			presetId: "modern-grand-piano",
			volume: 0.82,
			write: comp({
				steps: [0, 3, 10],
				oddSteps: [2, 7, 11],
				from: 62,
				duration: 1,
				rest: [11],
			}),
		},
		{
			key: "piano-fill",
			name: "Piano Fill",
			presetId: "modern-grand-piano",
			volume: 1.06,
			write: melody([
				...Array<string>(11).fill(""),
				"8F5/1 9Eb5/1 10C5/1 11A4/2 13C5/1 14Eb5/2",
			]),
		},
		{
			key: "piano-bass",
			name: "Walking Bass",
			presetId: "modern-grand-piano",
			volume: 0.62,
			write: walkingBass,
		},
		subBass(walkingBass),
		lightPercussion(
			softDrums({
				hat: { steps: [0, 2, 3, 4, 6, 7, 8, 10, 11, 12, 14, 15], level: 0.28 },
				clap: { steps: [2, 6, 10, 14], level: 0.15 },
				lowTap: { steps: [0, 8], level: 0.22 },
			})
		),
	],
});

/** In the order the games appear in Fruityzer */
export const MINIGAME_SONGS: Array<{ game: string; song: SongProject }> = [
	{ game: "Fruit Drop", song: fruitDrop },
	{ game: "Frenzy", song: frenzy },
	{ game: "Slash", song: slash },
	{ game: "Skewer Sizzle", song: skewer },
	{ game: "Juice Jumble", song: jumble },
	{ game: "Fruit Basket", song: basket },
	{ game: "Cake Stack", song: cake },
	{ game: "Café Rush", song: cafe },
];
