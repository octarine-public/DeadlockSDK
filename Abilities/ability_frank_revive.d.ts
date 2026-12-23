// AUTO-GENERATED - do not edit.
/**
 * Shocking Reanimation: Victor rises again from lethal damage in a burst of spirit damage. From the
 * first tier his bullets deal `BonusDamagePerBullet` spirit damage more while it recharges.
 */
declare class ability_frank_revive extends Ability {
	/**
	 * What a recharging Shocking Reanimation adds to a shot of Victor's, as it lands on `target`:
	 * `BonusDamagePerBullet` for each bullet, falling off over `travel` as the bullet does and no
	 * more on the head, through the target's spirit resistance. 0 while it is ready.
	 */
	public GetBulletProcDamage(target: PlayerPawn, travel: number, _weakPoint: boolean, hits?: number, weapon?: citadel_ability_primary_weapon): number
}
