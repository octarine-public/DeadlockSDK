// AUTO-GENERATED - do not edit.
/**
 * An item that adds a hit of spirit damage of its own to the first bullet its owner lands once it
 * is off cooldown: Mystic Shot, Icicle Rounds, Haunting Shot. The hit is no larger on the head and
 * no smaller from afar.
 */
declare abstract class NextBulletItem extends citadel_item_empty {
	/**
	 * The hit the next bullet carries into `target` while the item is off cooldown, as it lands
	 * through the target's spirit resistance, before its barrier; 0 while the item recharges. What
	 * the target's items take off it and the bursts it sets off are in
	 * `citadel_ability_primary_weapon.GetBulletDamage`.
	 */
	public GetBulletProcDamage(target: PlayerPawn, _travel: number, _weakPoint: boolean): number
}
