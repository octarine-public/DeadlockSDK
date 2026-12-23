// AUTO-GENERATED - do not edit.
/**
 * An item that adds `HeadShotBonusDamage` to its owner's next headshot on an enemy hero once it is
 * off cooldown: Headshot Booster, Headhunter.
 */
declare abstract class HeadshotItem extends Item {
	/** Bullet damage, as the headshot it adds to. */
	public GetDamageType(): EDamageType
	/**
	 * What the item adds to a headshot of its owner's on `target`, as it lands through the
	 * target's bullet resistance: it falls off over `travel` as the bullet does. 0 for a hit
	 * anywhere else and while the item recharges.
	 * @param weapon the gun that fires; the owner's primary weapon when left out
	 */
	public GetBulletProcDamage(target: PlayerPawn, travel: number, weakPoint: boolean, _hits?: number, weapon?: citadel_ability_primary_weapon): number
}
