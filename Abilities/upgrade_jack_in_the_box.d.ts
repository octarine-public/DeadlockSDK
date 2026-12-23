// AUTO-GENERATED - do not edit.
/**
 * Jack-in-the-Box: a trapped gift tossed on the ground that arms after {@link ArmTime} and lies in
 * wait for up to `GetActiveDuration` seconds. An enemy hero within {@link Radius} winds it up, and
 * {@link WindUpDelay} seconds later it springs: those within the radius then take `Damage`, are
 * knocked into the air and are revealed with less spirit resistance.
 */
declare class upgrade_jack_in_the_box extends AreaItem {
	/**
	 * How near an enemy hero sets the gift off and is hit by it, with the spirit bonus the data
	 * scales it by.
	 */
	public get Radius(): number
	/** Seconds from the toss until the gift is armed. */
	public get ArmTime(): number
	/** Seconds from an enemy hero coming near an armed gift until it springs. */
	public get WindUpDelay(): number
	/** A gift tossed within the cast range reaches what stands within its radius beyond it. */
	public get Reach(): number
}
