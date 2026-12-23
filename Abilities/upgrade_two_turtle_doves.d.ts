// AUTO-GENERATED - do not edit.
/**
 * Two Turtle Doves: its owner's alt-fire, in place of the zoom and of the gun's own, fires a shot
 * for `AltFireShotDamagePercent` percent more damage and sends off two doves. A dove slows the
 * first enemy it reaches and deals it `DoveDamagePercent` percent of a shot's damage, of every
 * shot of a burst for a gun that fires bursts.
 */
declare class upgrade_two_turtle_doves extends Item {
	/**
	 * What a dove takes off `target`'s health, or the shot where `options` names its percent, with
	 * `options.multiplier` a hundredth of the damage that percent is of. A dove sets nothing off, so
	 * Riposte and Return To Sender let it through; the shot they turn away
	 * (`PlayerPawn.ReflectsBullets`).
	 */
	public GetDamage(target: Nullable<PlayerPawn>, options?: IDamageOptions): number
	/** Bullet damage, for the shot and for the doves. */
	public GetDamageType(): EDamageType
}
