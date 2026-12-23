// AUTO-GENERATED - do not edit.
/**
 * The Soul Urn in the hands of the hero that carries it. The further the carrier's team is behind
 * in souls ({@link TrailingShare}), the more it resists bullets, spirit damage and debuffs, up to
 * 35 percent of each, and the faster it sprints, by up to 5 meters a second.
 */
declare class modifier_citadel_holding_golden_idol extends Modifier {
	/**
	 * How far the urn's help for a trailing team reaches now, 0 to 1: nothing while the souls of
	 * the carrier's team (`Player.GoldNetWorth` of its players together) are no fewer than the
	 * enemy's, all of it from 15 percent fewer on, and in proportion in between.
	 */
	public get TrailingShare(): number
}
