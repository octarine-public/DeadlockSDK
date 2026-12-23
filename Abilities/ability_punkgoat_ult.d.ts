// AUTO-GENERATED - do not edit.
/**
 * Bashdown: Billy winds up a slam while the key is held and brings it down ahead of him when it
 * is let go. The slam hits twice at once: the bat's melee blow ({@link BlowProperty}) and the
 * spirit damage of its shockwave (`Damage`).
 */
declare class ability_punkgoat_ult extends Ability {
	/** Whether the server is still holding Bashdown's ability input. */
	public readonly IsHoldingButton: boolean
	/**
	 * Whether letting go of the key now brings the slam down at full charge: the key holds the
	 * channel and it has run its full `AbilityChannelTime`.
	 */
	public get IsFullyCharged(): boolean
	/**
	 * Seconds Billy rises for once the cast starts, before he comes down on the slam
	 * (`m_flGoUpDuration`): when whoever is in the air before him is pulled to the ground.
	 */
	public get GoUpDuration(): number
	/**
	 * How far ahead of Billy the slam reaches: it lands `PlaceDistanceInFrontOfCaster` before him
	 * and hits within its cast range of that point.
	 */
	public get Reach(): number
	/**
	 * Which of the ability's properties holds the bat's blow: `HeavyMeleeDamage` once the third
	 * tier makes it a heavy one, `MeleeDamage` before.
	 */
	public get BlowProperty(): string
	/** The blow and the shockwave together, or the one property `options.propName` names. */
	public GetAbilityDamage(options?: IDamageOptions): number
	/**
	 * What the slam takes off `target`'s health: the blow through its melee resistance and the
	 * shockwave through its spirit resistance, or the one hit `options.propName` names.
	 */
	public GetDamage(target: Nullable<PlayerPawn>, options?: IDamageOptions): number
	/** Not during the wind-up or the held channel: a press then is no new slam. */
	public CanBeCasted(target?: Nullable<Entity>): boolean
}
