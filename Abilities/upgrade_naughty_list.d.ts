// AUTO-GENERATED - do not edit.
/**
 * Naughty List: an enemy hero who kills the owner, or an ally near the owner, is on the list for a
 * while, and the owner's weapon damage against that hero is `NaughtyWeaponDamage` percent higher
 * ({@link GetWeaponDamageBonus}).
 */
declare class upgrade_naughty_list extends Item {
	/** `NaughtyWeaponDamage` against a `target` on the owner's list, 0 against any other. */
	public GetWeaponDamageBonus(target: PlayerPawn): number
}
