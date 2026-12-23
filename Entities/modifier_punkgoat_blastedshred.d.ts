// AUTO-GENERATED - do not edit.
/**
 * Wrecked, the debuff Billy's melee hits put on a unit for `BulletDamageAmpDuration`: while his
 * Blasted is active each of his bullets on the unit deals Blasted's `BulletDamageAmp` percent more
 * (10, 17 from the second tier), what it does to a barrier included. Nothing once Blasted has
 * ended, and nothing on anyone else's bullets. The modifier's C++ class adds it; wrapped under its
 * qualified `ability_punkgoat_blasted/blastedshred`.
 */
declare class modifier_punkgoat_blastedshred extends Modifier {
	public GetAmplification(attacker: Entity, type: EDamageType): number
}
