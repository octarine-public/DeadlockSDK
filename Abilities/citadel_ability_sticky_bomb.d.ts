// AUTO-GENERATED - do not edit.
/**
 * Bebop's Sticky Bomb. Every hero the bomb hits or kills makes its own damage grow for good, by
 * {@link BonusDamagePercent} percent in all.
 */
declare class citadel_ability_sticky_bomb extends Ability {
	/** How many hits on heroes the bomb's bonus damage counts. */
	public readonly BonusHits: number
	/** How many hero kills the bomb's bonus damage counts. */
	public readonly BonusKills: number
	/**
	 * The whole percent the bomb's hits deal more: `BonusDamagePctPerPlayerHit` for each of
	 * {@link BonusHits} and `BonusDamagePctPerPlayerKilled` for each of {@link BonusKills}, both
	 * raised by Bebop's spirit power. Hits past `OnHitDiminish` and kills past `OnKillDiminish`
	 * count half, and past twice as many a quarter.
	 */
	public get BonusDamagePercent(): number
}
