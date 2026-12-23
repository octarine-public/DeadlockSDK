// AUTO-GENERATED - do not edit.
/**
 * Spellbreaker: while it is ready, the next spirit hit of at least {@link DamageThreshold} damage
 * an enemy lands on its owner loses `SpiritDamageReductionProc` percent of it
 * ({@link GetIncomingScale}), and the item goes on cooldown.
 */
declare class upgrade_spellbreaker extends Item {
	/**
	 * How much damage a hit has to come with for the item to cut it, counted before its owner's
	 * resistance.
	 */
	public get DamageThreshold(): number
	/** The share left of a spirit hit of {@link DamageThreshold} or more; 1 while on cooldown. */
	public GetIncomingScale(reached: number, type: EDamageType): number
}
