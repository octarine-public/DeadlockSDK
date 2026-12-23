// AUTO-GENERATED - do not edit.
/**
 * A pickup spawner on the map (`CCitadel_PickupItemSpawner`), timed by its entry in the misc
 * data; its `Name` is that entry.
 */
declare class PickupItemSpawner extends Entity {
	/**
	 * The spawner's entry in the misc data (`scripts/misc.vdata`), found by its subclass id;
	 * `MiscStore.empty` until that arrives, and for a subclass the data lacks.
	 */
	public MiscStore: MiscStore
	/** Whether a pickup from this spawner lies there to be taken. */
	public readonly IsPowerupActive: boolean
	/** Seconds between spawns, from the misc data's `m_flRespawnTime`; 300 where it has none. */
	public get SpawnInterval(): number
	/**
	 * Second of match time (`GameRules.GameTime`) the first spawn comes at, from the misc data's
	 * `m_flInitialSpawnTime`; 0 where it has none, below 0 where it spawns nothing on its own.
	 */
	public get InitialSpawnTime(): number
	/**
	 * Raw game time (`GameState.RawGameTime`) the next pickup comes at, in place of one that still
	 * lies there; 0 while none has been scheduled. The first waits for {@link InitialSpawnTime} on
	 * the match clock, so its time is settled only once that clock runs.
	 */
	public get NextDropTime(): number
	/** Seconds until {@link NextDropTime}; 0 once it has passed and while nothing is scheduled. */
	public get RemainingTime(): number
}
