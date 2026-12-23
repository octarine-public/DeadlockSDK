// AUTO-GENERATED - do not edit.
/**
 * Venator's crossbow while Ira Domini runs: every bolt is a stake of the ultimate's weapon damage,
 * a little more of it on a vampire, and a blessed one adds its pure damage and executes a target it
 * leaves on low health.
 */
declare class citadel_weapon_priest_crossbow extends citadel_ability_primary_weapon {
	/** The stakes left to shoot: Ira Domini's `StakeCount` as it starts, none outside it. */
	public get StakesLeft(): number
	/**
	 * Whether the next stake is blessed: every one with Ira Domini's third upgrade, the last one
	 * without it.
	 */
	public get IsNextStakeBlessed(): boolean
	/**
	 * The health at or under which a blessed stake's hit executes `target`: Ira Domini's
	 * `ExecuteThreshold` percent of its maximum health, less where the target wears what cuts an
	 * execute (`ModifierManager.GetExecuteLeftScale`). The game then adds that much and one more as
	 * pure damage.
	 */
	public GetExecuteHealth(target: PlayerPawn): number
	/**
	 * What one stake carries into `target` before it answers - its `UnitDamage` rows' `PreDamage`
	 * together: Ira Domini's `Damage`, 120 and 1.5 x the owner's weapon damage percent against
	 * `target` (Opening Rounds' 25 above half its health counts: 187.5 at 20 %), and when `blessed`
	 * its `BonusDamage`, on the head times the weak-point multiplier, the crossbow's bare 1.3 for
	 * the `BonusDamage`; its `BonusAmpToVampire` on a vampire; all of it under what changes the
	 * owner's damage and the target's (`Ability.GetPreDamage`). A stake does not fall off.
	 * @param blessed whether the stake is blessed, the next one's ({@link IsNextStakeBlessed}) by
	 * default
	 */
	public GetBulletPreDamage(target: PlayerPawn, weakPoint?: boolean, _travel?: number, _hits?: number, blessed?: boolean): number
	/**
	 * What one stake takes off `target`'s health, past its resistance and barrier: its `Damage`,
	 * more on a vampire, when `blessed` its `BonusDamage` as pure damage, then what the owner's
	 * items add; Metal Skin stops the bullet damage alone. A blessed one that leaves the target at
	 * or under {@link GetExecuteHealth} before the items' hits kills it, behind a barrier and in
	 * Santa's Suit too, unless it cannot die (`Entity.IsUnkillable`). 0 on a target it does not
	 * hurt or bounces off (`Entity.IsDamageImmune`, `PlayerPawn.ReflectsBullets`).
	 * @param blessed whether the stake is blessed, the next one's ({@link IsNextStakeBlessed}) by
	 * default
	 * @example
	 * const lethal = crossbow.GetBulletDamage(enemy, true) >= enemy.HP
	 */
	public GetBulletDamage(target: PlayerPawn, weakPoint?: boolean, travel?: number, hits?: number, blessed?: boolean): number
}
