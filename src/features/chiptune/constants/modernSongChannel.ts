import type { Channel } from "../types/music";
import { cloneModernPresetConfiguration } from "./modernProject";

export interface ModernSongChannelOptions {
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

/** A song channel that plays a modern preset with a few per-song tweaks */
export const createModernSongChannel = (
	part: Pick<Channel, "barSequence" | "patterns">,
	options: ModernSongChannelOptions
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
