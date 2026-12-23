// AUTO-GENERATED - do not edit.
/**
 * Scrap Grenade: a grenade of scrap that detonates several times, damaging and slowing. It can be
 * meleed to knock it away. `GetDamage` counts one detonation; the larger one the third tier adds
 * is `BigExplosionDamage`.
 */
declare class ability_ratking_scrap_grenade extends Ability {
	/** The Scrap Grenade starts on the command's camera ray. */
	public get LaunchesFromCamera(): boolean
	/** How far a bouncing grenade looks for players to bounce toward, in world units. */
	public get BounceTargetDistance(): number
}
