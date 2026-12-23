// AUTO-GENERATED - do not edit.
/**
 * A pickup that gives a buff to whoever takes it, named after its data entry: a powerup such as
 * `gun_powerup_pickup`, or the tome a golden statue leaves. The game keeps the entity for a later
 * pickup, so its `Name` can change while it exists.
 */
declare class PickupModifier extends Entity {
	/** The pickup's data from `misc.vdata`, by subclass id; `MiscStore.empty` until it arrives. */
	public MiscStore: MiscStore
	/** Whether the pickup lies there to be taken; false once it was taken or its time ran out. */
	public readonly IsActive: boolean
	/**
	 * The game path of the powerup's HUD icon for `gun_`, `casting_`, `survival_` and
	 * `movement_powerup_pickup`; any other name gives a path to no file.
	 */
	public get TexturePath(): string
}
