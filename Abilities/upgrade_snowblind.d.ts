// AUTO-GENERATED - do not edit.
/**
 * Snowblind, one of the Christmas Broker's items: a headshot of its owner's on an enemy hero deals
 * `ProcBonusMagicDamage` spirit damage more, slows the hero and whites out its screen, once every
 * `ImmunityDuration` seconds each.
 */
declare class upgrade_snowblind extends citadel_item_empty {
	/**
	 * What the item adds to a headshot of its owner's, as it lands on `target` through its spirit
	 * resistance, no less from afar. 0 for a hit anywhere else and on a hero it hit too short a
	 * while ago.
	 */
	public GetBulletProcDamage(target: PlayerPawn, _travel: number, weakPoint: boolean): number
}
