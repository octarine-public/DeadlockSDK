// AUTO-GENERATED - do not edit.
/**
 * Bebop's Exploding Uppercut. Its `CastRange` is the data's `MeleeAttackLength`, which no spirit
 * range stretches, and `CanHit` takes only a target within it and within `MeleeHalfAngle` degrees
 * of Bebop's aim. `GetDamage` counts the blow, melee damage; what the thrown enemy deals the
 * others where it lands is `LandingDamage`, spirit damage.
 */
declare class citadel_ability_uppercut extends Ability {
	public CanHit(target: Entity): boolean
}
