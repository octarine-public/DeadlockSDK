// AUTO-GENERATED - do not edit.
/**
 * Love Bites: Mina's bullets deal `MagicDamagePerBullet` spirit damage more and build a bite up on
 * whom they hit, which deals `BonusDamage` once it is full.
 */
declare class ability_vampirebat_lovebites extends Ability {
	/**
	 * Love Bites' spirit damage on a shot of Mina's, as it lands on `target`:
	 * `MagicDamagePerBullet` for each bullet, falling off over `travel` as the bullet does and
	 * `BuildUpHeadshotBonus` times as much on the head, through the target's spirit resistance. 0
	 * before she has learned it.
	 */
	public GetBulletProcDamage(target: PlayerPawn, travel: number, weakPoint: boolean, hits?: number, weapon?: citadel_ability_primary_weapon): number
}
