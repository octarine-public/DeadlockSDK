// AUTO-GENERATED - do not edit.
/**
 * An entry of the game's `misc.vdata`: the data of a pickup, breakable prop, XP orb or other map
 * object, found by the subclass id the entity networks. Each such entity holds it as `MiscStore`.
 */
declare class MiscStore {
	/**
	 * The entry's data id, hashed from {@link Name}: the `m_nSubclassID` an entity built from
	 * it networks. -1 on {@link empty}.
	 */
	public readonly SubclassID: number
	/** The entry's name in `misc.vdata`, which an entity built from it takes as its `Name`. */
	public readonly Name: string
	/**
	 * Every entry by {@link SubclassID}, filled on the first `ServerInfo` and
	 * refilled when a server names another addon.
	 */
	public static globalStorage: Map<number, MiscStore>
	/**
	 * The store of no entry: an empty name, zeros and the error model. An entity holds it until
	 * its subclass id arrives, and for an id the data lacks.
	 */
	public static empty: MiscStore
	/**
	 * The panorama path of the HUD icon of the entry's modifier (`m_strHudIcon` of
	 * {@link Modifer}); empty where it has none.
	 */
	public readonly HudIcon: string
	/**
	 * Seconds the entry's `m_flLifeTime` gives, 0 where it declares none: for an XP orb, how long
	 * it stays claimable once it turns attackable (`ItemXP.LifeTime`).
	 */
	public readonly LifeTime: number
	/**
	 * Seconds an untaken pickup lies there before it is gone: the base of its
	 * `m_flPickupExpirationDuration`, to which a few pickups add by the match's minutes. 0 where
	 * the entry declares none.
	 */
	public readonly ExpirationDuration: number
	/**
	 * The entry's `m_flInvulDuration`; 0 where it declares none. For an XP orb the server rolls
	 * the invulnerability instead and networks its end as `ItemXP.AttackableTime`.
	 */
	public readonly InvulDuration: number
	/**
	 * The entry's `m_flCollisionRadius`; 0 where it declares none. For an XP orb, the radius of
	 * the sphere a bullet has to touch (`ItemXP.CollisionRadius`).
	 */
	public readonly CollisionRadius: number
	/**
	 * The modifier block the entry declares (`m_sModifer`) as raw key-values, empty where it has
	 * none. `ModifierStore` holds it as well, under its `_my_subclass_name`.
	 */
	public readonly Modifer: Map<string, RecursiveMapValue>
	/** The entry's model path (`m_hModel`); `models/dev/error.vmdl` where it names none. */
	public readonly ModelName: string
	/**
	 * Seconds into the match a pickup spawner first spawns at (`m_flInitialSpawnTime`, or
	 * `m_flSpawnDelay` of a `PickupSpawner`): below 0 where it spawns nothing on its own, 0 where
	 * the data declares none.
	 */
	public readonly InitialSpawnTime: number
	/** What stands in for {@link InitialSpawnTime} on a practice map; 0 where the data has none. */
	public readonly InitialSpawnTimeTest: number
	/** Seconds between a pickup spawner's spawns (`m_flRespawnTime`); 0 where it has none. */
	public readonly SpawnInterval: number
	/** What stands in for {@link SpawnInterval} on a practice map; 0 where the data has none. */
	public readonly SpawnIntervalTest: number
	/** The name of the entry a `PickupSpawner` spawns (`m_sPickup`); empty where it has none. */
	public readonly PickupName: string
	/**
	 * Whether melee, bullets, abilities or a slide damage the breakable prop; false for one that
	 * nothing breaks, and for an entry that is no prop.
	 */
	public readonly IsDamageable: boolean
	/** The entry whose {@link SubclassID} is `subClassID`, or {@link empty} for none. */
	public static GetStoreBySubclassID(subClassID: number): MiscStore
}
