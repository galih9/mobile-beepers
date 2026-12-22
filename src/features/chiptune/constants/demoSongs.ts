import type { SongProject } from "../types/music";
import { breakcoreBattleV1Song } from "./breakcoreBattleDemo";
import { amenOverdrive180Song } from "./breakcoreDemo";
import { breakcorePetalsSong } from "./breakcorePetalsDemo";
import { breakcoreShatteredHaloSong } from "./breakcoreShatteredHaloDemo";
import { catIslandSong } from "./catIslandDemo";
import { mainMenuAmbienceSong } from "./mainMenuAmbienceDemo";
import { MINIGAME_SONGS } from "./minigames/minigameSongs";
import { modernAfterglowSong } from "./modernBreakcoreDemo";
import { sunnyNapSong } from "./sunnyNapDemo";
import {
	CHANNEL_COLOR_PALETTE,
	createBlankSongProject,
	generateProceduralPatternNotes,
} from "./patternGenerator";

export type DemoSongCategory =
	| "battle"
	| "breakcore"
	| "electronic"
	| "adventure"
	| "dungeon"
	| "ambient";

export interface DemoSongMetadata {
	category: DemoSongCategory;
	badge: string;
	description: string;
	accentColor: string;
	featured?: boolean;
}

export const DEMO_SONG_CATEGORIES: Array<{
	id: "all" | DemoSongCategory;
	label: string;
}> = [
	{ id: "all", label: "All Tracks" },
	{ id: "breakcore", label: "Breakcore & Rave" },
	{ id: "ambient", label: "Ambient & Menu" },
];

export const DEMO_SONG_METADATA: Record<string, DemoSongMetadata> = {
	"demo-modern-afterglow-174": {
		category: "breakcore",
		badge: "Modern · Battle Loop",
		description:
			"174 BPM D-minor breakcore in the modern engine (sewerslvt / hkmori mood): sampled grand-piano hook, pumping dream pad, glass bells, sampled string counter-line, sub → reese bass and programmed jungle / crushed amen breaks. Sections: Glow 1-16, Surge 17-32. No stutters or pitch bends.",
		accentColor: "#a78bfa",
		featured: true,
	},
	"demo-cat-island": {
		category: "ambient",
		badge: "New · Island Loop",
		description:
			"Playful 128 BPM F-major strut: a low-voiced cat sings a hook that keeps coming back, the piano answers when it breathes, and the percussion stays very light. Sections: Hook 1-8, Strut 9-16, Sigh 17-24, Home 25-32.",
		accentColor: "#fdba74",
	},
	"demo-sunny-nap": {
		category: "ambient",
		badge: "New · Island Loop",
		description:
			"Slow, chill 72 BPM D-major loop: a sighing piano tune over rocking chords, a warm pad, and a sleepy cat that hums the middle part. Sections: Sunbeam 1-8, Dreaming 9-16, Stretch 17-24.",
		accentColor: "#c4b5fd",
	},
	"demo-game-fruit-drop": {
		category: "ambient",
		badge: "Mini-game · Fruit Drop",
		description:
			"Relaxed 124 BPM bossa nova with electric piano for planning the next drop.",
		accentColor: "#86efac",
	},
	"demo-game-frenzy": {
		category: "ambient",
		badge: "Mini-game · Frenzy",
		description:
			"Fast, bright 168 BPM dance-pop with sparkling plucks and a bouncing piano.",
		accentColor: "#f472b6",
	},
	"demo-game-slash": {
		category: "ambient",
		badge: "Mini-game · Slash",
		description:
			"150 BPM ninja-cat adventure: plucked harp, staccato strings and running taps.",
		accentColor: "#fca5a5",
	},
	"demo-game-skewer": {
		category: "ambient",
		badge: "Mini-game · Skewer Sizzle",
		description:
			"Swaggering 108 BPM grill funk with off-beat keys and a bluesy cat.",
		accentColor: "#fdba74",
	},
	"demo-game-jumble": {
		category: "ambient",
		badge: "Mini-game · Juice Jumble",
		description:
			"Dreamy 100 BPM puzzle music with water-drop bells and soft piano.",
		accentColor: "#67e8f9",
	},
	"demo-game-basket": {
		category: "ambient",
		badge: "Mini-game · Fruit Basket",
		description:
			"Cheerful 132 BPM orchard hoedown with barn piano, fiddles and claps.",
		accentColor: "#fde047",
	},
	"demo-game-cake": {
		category: "ambient",
		badge: "Mini-game · Cake Stack",
		description: "Swaying 156 BPM waltz with a music box and harp.",
		accentColor: "#f9a8d4",
	},
	"demo-game-cafe": {
		category: "ambient",
		badge: "Mini-game · Café Rush",
		description: "Busy swing jazz with a walking bass and a cat that scats.",
		accentColor: "#d6b48c",
	},
	"demo-breakcore-battle-v1": {
		category: "breakcore",
		badge: "New · Battle Loop",
		description:
			"Charming 174 BPM A-major breakcore battle loop in three swappable sections (Command 1-16, Clash 17-32, Rush 33-48) over one D-E-C#m-F#m groove: clean singable pulse hook, offbeat stabs, bouncy bass and amen breaks.",
		accentColor: "#f472b6",
		featured: true,
	},
	"demo-breakcore-shattered-halo-175": {
		category: "breakcore",
		badge: "New · Heavy Battle Loop",
		description:
			"Drum-first 175 BPM F#-minor breakcore (sewerslvt / hkmori): crushed heavy breaks with glue compression, a distorted 808 that plays the kicks on the chord roots, chopped slices and 32nd snare rolls, dream-saw melody, bold piano chords, vocal chops and reese. Sections: Halo 1-16, Shatter 17-32, Rapture 33-48.",
		accentColor: "#ef4444",
	},
	"demo-breakcore-petals-172": {
		category: "breakcore",
		badge: "New · Battle Loop",
		description:
			"Emotional 172 BPM G-minor breakcore battle loop (sewerslvt / hkmori vibe) — bold felt-piano hook, long soothing string melody, dream pad and choir over amen breaks and reese bass. No stutters or pitch bends. Three swappable sections: Petals 1-16, Static 17-32, Bloom 33-48.",
		accentColor: "#f9a8d4",
	},
	"demo-main-menu-ambience": {
		category: "ambient",
		badge: "New · Main Menu",
		description:
			"Calm, nostalgic 66 BPM G-major title-screen ambience (Hans Zimmer × open-world dawn): felt piano theme, ensemble strings, airy choir and music box in a hall reverb. Four loopable sections — Dawn 1-8, Memory 9-16, Horizon 17-24 (low-string ostinato + timpani), Homeward 25-32.",
		accentColor: "#fde68a",
	},
	"demo-amen-overdrive-180": {
		category: "breakcore",
		badge: "New · Breakcore",
		description:
			"Frantic 180 BPM E-minor breakcore: chopped amen breaks with stutter rolls and pitched snare risers, distorted reese bass, gabber kicks, glitch arps and an emotional rave-lead hook over a glass pad.",
		accentColor: "#f472b6",
	},
};

const DEFAULT_DEMO_METADATA: DemoSongMetadata = {
	category: "breakcore",
	badge: "Demo Track",
	description: "Built-in offline chiptune demonstration track.",
	accentColor: "#00c7ff",
};

export const getDemoSongMetadata = (demoId: string): DemoSongMetadata => {
	return DEMO_SONG_METADATA[demoId] ?? DEFAULT_DEMO_METADATA;
};

/** Built-in demos. The first one is loaded on a fresh start. */
export const DEMO_SONGS: Array<SongProject> = [
	breakcoreBattleV1Song,
	amenOverdrive180Song,
	breakcorePetalsSong,
	breakcoreShatteredHaloSong,
	mainMenuAmbienceSong,
];

/** Demos for the modern music maker (Settings → Mode → Modern). */
export const MODERN_DEMO_SONGS: Array<SongProject> = [
	modernAfterglowSong,
	catIslandSong,
	sunnyNapSong,
	...MINIGAME_SONGS.map(({ song }) => song),
];

/** Every built-in demo, both engines (used to look demos up by id). */
export const ALL_DEMO_SONGS: Array<SongProject> = [
	...MODERN_DEMO_SONGS,
	...DEMO_SONGS,
];

export {
	CHANNEL_COLOR_PALETTE,
	createBlankSongProject,
	generateProceduralPatternNotes,
};
