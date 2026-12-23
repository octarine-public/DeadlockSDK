// AUTO-GENERATED - do not edit.
/**
 * Intensifying Magazine: the longer its owner's gun has been firing ({@link FiringTime}), the more
 * weapon damage percent it gives, up to `BaseAttackDamagePercentAtMaxDuration` after
 * `ShootDurationForMax` seconds. It gives none while the gun is not the ability its owner has
 * selected.
 */
declare class upgrade_intensifying_clip extends Item {
	/**
	 * The seconds of fire the magazine has built up, up to `ShootDurationForMax`: a second of fire
	 * adds one, a second without takes one off. The SDK counts it from the updates that reach this
	 * client, so it stays 0 for an enemy whose gun the server does not send.
	 */
	public FiringTime: number
}
