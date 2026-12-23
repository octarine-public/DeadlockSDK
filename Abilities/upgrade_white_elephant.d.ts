// AUTO-GENERATED - do not edit.
/**
 * White Elephant: its owner takes the most expensive active item of an enemy hero, ready to use,
 * and holds it in place of this one for {@link SwapDuration}, or until the owner dies. Christmas
 * items cannot be taken.
 */
declare class upgrade_white_elephant extends Item {
	/**
	 * Seconds until both items are handed back, with the spirit duration bonus the data scales it
	 * by. No debuff resistance shortens it.
	 */
	public get SwapDuration(): number
}
