// AUTO-GENERATED - do not edit.
/**
 * Popgun: a blast of pellets out of its owner along its aim. Each enemy in its spread
 * ({@link Catches}) is knocked back and takes the blast's damage once, however many pellets hit
 * it; one at the very edge can stand between them. Fired at the feet or in the air, it throws the
 * owner the other way.
 */
declare class upgrade_popgun extends ConeItem {
	/** How far the pellets carry, with the spirit bonus the data scales it by. */
	public get Radius(): number
	/** How many degrees off its owner's aim the pellets spread. */
	public get HalfAngle(): number
	/**
	 * What the blast deals an enemy before it answers: `BlastDamagePercent` percent of one shot of
	 * the owner's gun, every bullet of it, without what the owner's items and abilities add by
	 * range or by the target's state. 0 for an owner without a gun.
	 */
	public GetAbilityDamage(): number
	/** The blast deals bullet damage. */
	public GetDamageType(): EDamageType
	/** What the blast takes off `target`'s health; without a target, {@link GetAbilityDamage}. */
	public GetDamage(target: Nullable<PlayerPawn>): number
}
