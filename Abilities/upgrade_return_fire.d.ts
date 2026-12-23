// AUTO-GENERATED - do not edit.
/**
 * Return Fire: while it is on, whoever damages its owner with bullets or spirit is shot back at
 * for a share of that damage.
 */
declare class upgrade_return_fire extends Item {
	/**
	 * The kind of the hit it answers: bullet for `BulletDamageReflectedPct`, the share of a bullet
	 * hit it sends back, spirit for `SpiritDamageReflectedPct`, the share of a spirit hit.
	 */
	public GetDamageType(propName?: string): EDamageType
}
