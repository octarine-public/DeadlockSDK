// AUTO-GENERATED - do not edit.
/**
 * The kind of damage a hit deals, which decides what of the target answers it, by the value
 * `UnitDamage.CitadelType` reports for it.
 */
declare enum EDamageType {
	/**
	 * Guns' bullets, the abilities their data scales by weapon damage and what adds to a bullet,
	 * passes it on or sends it back, as Crackshot, Ricochet and Return Fire do; bullet resistance
	 * takes it.
	 */
	Bullet = 1,
	/** Spirit resistance takes it. */
	Spirit = 2,
	/**
	 * Light and heavy melee, the abilities their data scales by melee damage, Puddle Punch among
	 * them, and what adds to a blow, as Melee Charge does; bullet and melee resistance take it
	 * together.
	 */
	Melee = 3,
	/**
	 * No resistance takes it: Venator's blessed stakes, his grenade's burn and his execute, the
	 * health Siphon Bullets takes, what Focus Lens repeats, and what a hero pays himself, as for
	 * Blood Tribute.
	 */
	Pure = 7
}
