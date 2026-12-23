// AUTO-GENERATED - do not edit.
/**
 * Ava: Calico turns into a cat for a while; the form hands Ava's key to
 * `ability_nano_catform_trigger`, whose press ends it. From the ability's third upgrade her damage
 * grows the longer she is in the form ({@link DamageAmp}).
 */
declare class ability_nano_catform extends Ability {
	/** Whether Calico is in cat form. */
	public get IsActive(): boolean
	/**
	 * How many percent more every hit of Calico's deals for the time she has been in cat form: up
	 * to `OutgoingDamagePercent`, reached after `DamageAmpBuildDuration` seconds. 0 outside the
	 * form and before the third upgrade; what she keeps of it afterwards comes from
	 * `modifier_nano_damageamp`.
	 */
	public get DamageAmp(): number
	/** Not in cat form: the key then belongs to the trigger that ends it. */
	public CanBeCasted(target?: Nullable<Entity>): boolean
}
