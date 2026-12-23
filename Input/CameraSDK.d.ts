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
 * The game's camera: {@link SetAngles} turns it, and {@link SetFoV}, {@link SetAspectRatio} and
 * {@link SetClipPlanes} set the projection it draws the world with.
 */
interface CDeadlockCameraManager extends CCameraManager {
	/** Degrees {@link SetFoV} holds the camera at, 0 while it holds none. */
	get FoVOverride(): number
	/** The width-to-height ratio set by {@link SetAspectRatio}, 0 while the game keeps its own. */
	get AspectRatio(): number
	/** The near plane set by {@link SetClipPlanes}, in units, 0 while none is. */
	get NearPlane(): number
	/** The far plane set by {@link SetClipPlanes}, in units, 0 while none is. */
	get FarPlane(): number
	/**
	 * Holds the hero camera's field of view at `fov` degrees, up to 179 and over the Fov slider of
	 * the menu; 0 gives it back, and a zoom still narrows it. Both scales of the picture change by
	 * the tangent of half the angle, {@link SetAspectRatio} sets the horizontal one apart. All
	 * scripts share one value. `false`, with nothing changed, outside 0..179 or on a host that
	 * cannot hold it.
	 * @example
	 * CameraSDK.SetFoV(110)
	 */
	SetFoV(fov: number): boolean
	/**
	 * Draws the world at `ratio`, width to height, from the next frame on; 0 gives the game its
	 * own back. The horizontal scale alone changes: a ratio below the window's widens everything
	 * on screen, one above it narrows it, and the height stays. All scripts share one value, the
	 * last one set. `false`, with nothing changed, for a negative ratio, one that is not finite or
	 * on a host that cannot hold it.
	 * @example
	 * CameraSDK.SetAspectRatio(4 / 3)
	 */
	SetAspectRatio(ratio: number): boolean
	/**
	 * Draws only what lies between `near` and `far` units from the camera; 0 for either gives the
	 * game that plane back. All scripts share one pair. `false`, with nothing changed, for a
	 * negative distance, one that is not finite, or a near plane not closer than the far one.
	 * @example
	 * CameraSDK.SetClipPlanes(0, 4000)
	 */
	SetClipPlanes(near: number, far: number): boolean
	/**
	 * Turns the camera to `angles`: pitch clamped to -89..89, yaw brought into 0..360, roll 0.
	 * `angles` itself is left as it is; a pitch or yaw that is not finite turns nothing.
	 */
	SetAngles(angles: QAngle): void
}
/** The game's camera: the one {@link CDeadlockCameraManager}. */
declare const CameraSDK: CDeadlockCameraManager
