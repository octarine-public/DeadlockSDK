// AUTO-GENERATED - do not edit.
/**
 * Ugly Sweater: the enemy heroes within {@link Radius} as it is used stand held, look at its owner
 * and have to shoot for `GetActiveDuration` seconds, each less its own debuff resistance; one who
 * comes near later is free. The owner walks slowly meanwhile, with more bullet and spirit
 * resistance.
 */
declare class upgrade_ugly_sweater extends AreaItem {
	/** How far around its owner enemy heroes are held, with the spirit bonus the data scales it by. */
	public get Radius(): number
	/** The sweater holds as far as its radius around the owner. */
	public get Reach(): number
}
