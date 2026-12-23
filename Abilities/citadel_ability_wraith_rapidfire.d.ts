// AUTO-GENERATED - do not edit.
/**
 * Full Auto: Wraith fires faster for a while, and each of her bullets deals
 * `MagicDamagePerBullet` spirit damage more.
 */
declare class citadel_ability_wraith_rapidfire extends Ability {
	/** Whether Full Auto runs now, Wraith's bullets carrying its spirit damage. */
	public get IsFiring(): boolean
	/**
	 * Full Auto's spirit damage on a shot of Wraith's while it runs, as it lands on `target`:
	 * `MagicDamagePerBullet` for each bullet, falling off over `travel` as the bullet does and no
	 * more on the head, through the target's spirit resistance. 0 while it does not run.
	 */
	public GetBulletProcDamage(target: PlayerPawn, travel: number, _weakPoint: boolean, hits?: number, weapon?: citadel_ability_primary_weapon): number
}
