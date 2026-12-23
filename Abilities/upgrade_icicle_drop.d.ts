// AUTO-GENERATED - do not edit.
/**
 * Icicle Drop: an icicle that falls {@link ImpactDelay} seconds after the cast, dealing `Damage` to
 * the enemies within {@link Radius} of where it lands and slowing them. Those within
 * {@link CenterRadius} are immobilized too, and enemy heroes slip on the ice it leaves behind.
 */
declare class upgrade_icicle_drop extends AreaItem {
	/** How far around where it lands enemies are hit, with the spirit bonus the data scales it by. */
	public get Radius(): number
	/**
	 * How far around where it lands enemies are immobilized, with the spirit bonus the data scales
	 * it by.
	 */
	public get CenterRadius(): number
	/** Seconds from the cast until the icicle lands. */
	public get ImpactDelay(): number
	/** An icicle dropped within the cast range reaches what stands within its radius beyond it. */
	public get Reach(): number
	/**
	 * Seconds an enemy in the centre is immobilized, with the spirit duration bonus the data scales
	 * it by, less `target`'s debuff resistance where one is named.
	 */
	public GetImmobilizeDuration(target?: Nullable<PlayerPawn>): number
}
