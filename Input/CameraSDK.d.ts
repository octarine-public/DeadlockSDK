// AUTO-GENERATED - do not edit.
/**
 * The game's camera, asked of the engine anew on every read of a property. Use the game's
 * `CameraSDK` instance.
 */
declare class CCameraManager {
	/**
	 * The manager the SDK's own projection reads the camera through. A game may put its own
	 * manager here in place of the base one.
	 */
	public static Current: CCameraManager
	/** The camera's field of view in degrees, as the game reports it. */
	public get FoV(): number
	/**
	 * The camera distance the game reports. What it measures is the game's own; the SDK only
	 * hands it to the engine's projection along with the position and the angles.
	 */
	public get Distance(): number
	/**
	 * The camera's view angles in degrees: pitch in `x`, yaw in `y`, roll in `z`. A new object on
	 * every read.
	 */
	public get Angles(): QAngle
	/** Where the camera is in the world. A new vector on every read. */
	public get Position(): Vector3
}

/**
 * The game's camera, with {@link SetAngles} to turn it and {@link SetAspectRatio} to stretch its
 * picture.
 */
interface CDeadlockCameraManager extends CCameraManager {
	/** The width-to-height ratio set by {@link SetAspectRatio}, 0 while the game keeps its own. */
	get AspectRatio(): number
	/**
	 * Draws the world at `ratio`, width to height, from the next frame on; 0 gives the game its
	 * own back. The horizontal scale alone changes: a ratio below the window's widens everything
	 * on screen, one above it narrows it, and the height stays. All scripts share one value, the
	 * last one set. `false`, with nothing changed, for a negative ratio or one that is not finite.
	 * @example
	 * CameraSDK.SetAspectRatio(4 / 3)
	 */
	SetAspectRatio(ratio: number): boolean
	/**
	 * Turns the camera to `angles`: pitch clamped to -89..89, yaw brought into 0..360, roll 0.
	 * `angles` itself is left as it is; a pitch or yaw that is not finite turns nothing.
	 */
	SetAngles(angles: QAngle): void
}
/** The game's camera: the one {@link CDeadlockCameraManager}. */
declare const CameraSDK: CDeadlockCameraManager
