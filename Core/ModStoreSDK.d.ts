// AUTO-GENERATED - do not edit.
/**
 * The mods kept on this machine, which outlive a game session: those scripts install from a site
 * and those the player puts into a folder. {@link FileSystemSDK} and {@link HeroModelsSDK} bring
 * their files into the game. A call that fails rejects with an
 * error whose message is one word: `"network"`, `"gone"` (the site has the file no more),
 * `"mismatch"` (another file came), `"archive"` (damaged or locked), `"empty"` (nothing for the
 * game in it), `"limit"`, `"disk"`, `"cancelled"`, `"source"`, `"request"` or `"unavailable"`.
 */
interface CModStore {
	/** What {@link StoredMod.source} is for a mod the player has put into the folder. */
	readonly LocalSource: "local"
	/** Whether the host has a store; without one every call rejects as `"unavailable"`. */
	get IsAvailable(): boolean
	/** The mods on disk. */
	List(): Promise<StoredMod[]>
	/**
	 * Downloads the archive `id` of `source` and keeps its files, or answers at once with the mod
	 * already kept. `checksum`, in hex, and `size` are what the site says of the archive. The
	 * `ModStoreProgress` event counts its bytes; the download goes on if the game closes.
	 */
	Install(source: string, id: string, checksum: string, size: number): Promise<StoredMod>
	/** Stops a download of {@link Install} or {@link Preview}, whose own call then rejects as `"cancelled"`. */
	Cancel(source: string, id: string): Promise<void>
	/** Deletes a mod's files, and what the player had put into the folder if it is their own. */
	Remove(source: string, id: string): Promise<void>
	/**
	 * Brings the player's own mods in line with their folder and answers with every mod on disk.
	 * Each `.vpk` there, each `.zip`, `.7z` or `.rar` and each directory with `.vpk` files is one
	 * mod: a new or changed one is unpacked, one that is gone is dropped, and a file that is still
	 * being copied waits for the next scan. What cannot be used is in `refused`. Nothing else looks
	 * at the folder, so call this when the player is about to see the mods.
	 * @example
	 * const { mods, refused } = await ModStoreSDK.ScanFolder()
	 * const own = mods.filter(mod => mod.source === ModStoreSDK.LocalSource)
	 * refused.forEach(({ name, reason }) => console.warn(`${name}: ${reason}`))
	 */
	ScanFolder(): Promise<ModFolderScan>
	/** Shows the player the folder their own mods go into, in a window of Explorer. */
	OpenFolder(): Promise<void>
	/**
	 * Brings the sound a site lets people listen to before they install a mod, `id` being the name
	 * of its MP3 there, and answers with the path of a sound file of the game: redirect a sound to
	 * it (see {@link FileSystemSDK}) and play that. It lasts until the client starts again. The
	 * `ModStoreProgress` event counts its bytes.
	 * @example
	 * const file = await ModStoreSDK.Preview("gamebanana", "preview_789a3.mp3")
	 * FileSystemSDK.AddRedirectList("my-script", { "sounds/ui/ui_shop_open_01.vsnd_c": file })
	 */
	Preview(source: string, id: string): Promise<string>
	/**
	 * Whether the game has crashed since the last call, in this run or an earlier one; asking
	 * forgets it. A crash is noted only while there are mods on disk.
	 */
	TakeCrash(): Promise<boolean>
	/** The path {@link FileSystemSDK} redirects a read to for `file` of the pack at index `part`. */
	PathOf(mod: StoredMod, part: number, file: string): string
}
/** The mods kept on this machine. */
declare const ModStoreSDK: CModStore
