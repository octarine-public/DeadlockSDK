// AUTO-GENERATED - do not edit.
/**
 * Lump of Coal: a lump thrown in an arc along the aim. The first enemy hero it hits takes `Damage`
 * and a share of the damage per second of the owner's gun, has less bullet resistance for a while,
 * and one random ability and one random item of that hero get `CooldownIncrease` seconds of
 * cooldown more. `GetDamage` counts `Damage` alone.
 */
declare class upgrade_lump_of_coal extends Item {
	/**
	 * How far the lump carries over flat ground at its best angle, in world units; 0 where the
	 * data lets it fly straight.
	 */
	public get Reach(): number
	/** The lump deals bullet damage. */
	public GetDamageType(): EDamageType
	/**
	 * Seconds the hero it hits has less bullet resistance, with the spirit duration bonus the data
	 * scales it by, less `target`'s debuff resistance where one is named.
	 */
	public GetDebuffDuration(target?: Nullable<PlayerPawn>): number
}
