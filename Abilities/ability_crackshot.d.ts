// AUTO-GENERATED - do not edit.
/**
 * Crackshot: once it is off cooldown, Holliday's next headshot deals `Damage` more and slows what
 * it hits. Range takes nothing off that damage, and objectives take none of it.
 */
declare class ability_crackshot extends Ability {
	/** Bullet damage, though the data scales `Damage` by spirit power. */
	public GetDamageType(): EDamageType
	/**
	 * What Crackshot adds to a headshot of Holliday's on `target`, as it lands through the target's
	 * bullet resistance. 0 for a hit anywhere else, before she has learned it and while it
	 * recharges.
	 */
	public GetBulletProcDamage(target: PlayerPawn, _travel: number, weakPoint: boolean): number
}
