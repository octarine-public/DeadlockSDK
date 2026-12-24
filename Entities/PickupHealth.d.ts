// AUTO-GENERATED - do not edit.
/**
 * A pickup that heals whoever takes it, named after its data entry: the winged apple in the air is
 * `citadel_pickup_health_float_in_world`, and the packs a Medic Trooper drops are others. The game
 * keeps a taken apple's entity for the next one.
 */
declare class PickupHealth extends Entity {
	/** The pickup's data from `misc.vdata`, by subclass id; `MiscStore.empty` until it arrives. */
	public MiscStore: MiscStore
	/** Whether the pickup is there to be taken; false once a hero took it. */
	public IsActive: boolean
	/**
	 * Raw game time (`GameState.RawGameTime`) the pickup comes back at, or within half a second
	 * after; 0 while it is there, for one that does not come back, and for one that was already
	 * gone when the scripts first saw it.
	 */
	public NextSpawnTime: number
	/** Seconds until {@link NextSpawnTime}; 0 once it has passed and while it is not known. */
	public get RemainingTime(): number
}
