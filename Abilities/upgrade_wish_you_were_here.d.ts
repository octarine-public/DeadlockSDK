// AUTO-GENERATED - do not edit.
/**
 * Wish You Were Here: its owner's spirit damage on a hero farther away than {@link MinDistance}
 * is `DistantDamagePercent` percent higher ({@link GetDamageBonus}), whether the item is ready or
 * not. Its cooldown holds back only the frost one of those hits puts on the hero.
 */
declare class upgrade_wish_you_were_here extends Item {
	/** How far from its owner a hero has to stand, position to position, in world units. */
	public get MinDistance(): number
	/** `DistantDamagePercent` for spirit damage on a `target` past {@link MinDistance}. */
	public GetDamageBonus(target: PlayerPawn, type: EDamageType): number
}
