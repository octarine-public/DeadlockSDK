// AUTO-GENERATED - do not edit.
/**
 * A place on the map a pickup comes back to (`CCitadel_PickupSpawner`), such as the winged healing
 * apples; `MiscStore.PickupName` is the pickup, and its `Name` its own entry in the misc data. The
 * server sends only those near the player.
 */
declare class PickupSpawner extends Entity {
	/**
	 * The spawner's entry in the misc data (`scripts/misc.vdata`), found by its subclass id;
	 * `MiscStore.empty` until that arrives, and for a subclass the data lacks.
	 */
	public MiscStore: MiscStore
	/**
	 * Second of match time (`GameRules.GameTime`) the first pickup comes at, which a practice map
	 * has a value of its own for; below 0 where none comes on its own.
	 */
	public get InitialSpawnTime(): number
	/**
	 * Seconds after a pickup is taken the next one comes in, 180 where the data has none; below 0
	 * where none does. A practice map has a value of its own, 10 where the data has none.
	 */
	public get SpawnInterval(): number
	/** Seconds until the first pickup comes; 0 from then on, and while no match runs. */
	public get RemainingTime(): number
}
