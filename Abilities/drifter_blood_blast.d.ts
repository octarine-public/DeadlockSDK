// AUTO-GENERATED - do not edit.
/**
 * Rend: Drifter tears at every enemy before him for `BonusDamage` spirit damage, and strikes the
 * ones within {@link BonusDamageRange} with a melee blow on top ({@link BlowProperty}).
 */
declare class drifter_blood_blast extends Ability {
	/**
	 * How close a target has to stand for the melee blow, `RangeForBonusDamage`, with the spirit
	 * range bonus the data scales it by.
	 */
	public get BonusDamageRange(): number
	/**
	 * Which of the ability's properties holds the melee blow: `DamageHeavyMelee` once the third
	 * tier makes it a heavy one, `Damage` before.
	 */
	public get BlowProperty(): string
	/**
	 * The spirit damage and the blow together, without the blow for an `options.distance` or an
	 * `options.target` past {@link BonusDamageRange}; or the one property `options.propName` names.
	 */
	public GetAbilityDamage(options?: IDamageOptions): number
	/**
	 * What Rend takes off `target`'s health: the spirit damage and, within
	 * {@link BonusDamageRange} of Drifter, the blow after it, each through its own resistance; or
	 * the one hit `options.propName` names.
	 */
	public GetDamage(target: Nullable<PlayerPawn>, options?: IDamageOptions): number
}
