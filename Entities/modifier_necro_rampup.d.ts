// AUTO-GENERATED - do not edit.
/**
 * Essence Theft on the unit Graves' weapon keeps hitting: it takes weapon damage percent
 * (`MaxStolenAttackDamage`, which grows with her spirit power) and spirit resistance
 * (`MaxStolenSpiritResist`) from the unit, in the share of them the theft has built (`Float3`).
 * The share is full after `ShootDurationForMax` seconds of shooting and does not fall until the
 * debuff ends.
 */
declare class modifier_necro_rampup extends Modifier {
	public Update(): void
	public Remove(): boolean
}
