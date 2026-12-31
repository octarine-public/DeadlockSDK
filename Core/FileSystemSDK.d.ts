// AUTO-GENERATED - do not edit.
/**
 * Redirects the game's reads of its own files to files on disk while redirects are on: each list
 * maps the game's paths to the files that stand in for them.
 * @example
 * const handle = FileSystemSDK.AddRedirectList("my-mod", {
 * 	"materials/dev/reflectivity_50.vmat_c": file
 * })
 * FileSystemSDK.EnableRedirects(true)
 */
interface CFileSystem {
	/** Whether the host redirects reads; on one that does not, the calls below throw. */
	get IsAvailable(): boolean
	/**
	 * Adds `redirects`, game path to file on disk, as a list called `name`; answers the handle
	 * {@link RemoveRedirectList} takes. A path stays with the first list that names it.
	 */
	AddRedirectList(name: string, redirects: {
		readonly [path: string]: string
	}): number
	/** Removes the list `handle` names. */
	RemoveRedirectList(handle: number): void
	/** Turns the redirects of every list on or off. */
	EnableRedirects(enable: boolean): void
	/**
	 * Whether the game takes a change of `file`'s redirect while a map is on, by the file's ending:
	 * materials, textures, sound events, Panorama's styles, layouts, scripts and images at once,
	 * sounds and particles the next time one starts. The rest it takes at the next load.
	 * @example
	 * FileSystemSDK.AppliesLive("sounds/ui/match_start_01.vsnd_c")
	 */
	AppliesLive(file: string): boolean
}
/** The redirects of the game's file reads. */
declare const FileSystemSDK: CFileSystem
