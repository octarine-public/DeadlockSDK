// AUTO-GENERATED - do not edit.
/**
 * Krampusnacht: the enemies within {@link Radius} of its owner run from it in fear and have less
 * bullet and spirit resistance for a while, in which the owner takes a share of the healing they
 * receive.
 */
declare class upgrade_krampusnacht extends AreaItem {
	/** How far around its owner enemies are feared, with the spirit bonus the data scales it by. */
	public get Radius(): number
	/** The fear reaches as far as its radius around the owner. */
	public get Reach(): number
	/**
	 * Seconds an enemy runs in fear, with the spirit duration bonus the data scales it by, less
	 * `target`'s debuff resistance where one is named.
	 */
	public GetFearDuration(target?: Nullable<PlayerPawn>): number
	/**
	 * Seconds an enemy has less bullet and spirit resistance, with the spirit duration bonus the
	 * data scales it by, less `target`'s debuff resistance where one is named.
	 */
	public GetResistReductionDuration(target?: Nullable<PlayerPawn>): number
}
