// AUTO-GENERATED - do not edit.
/**
 * The downside of an item the Christmas Broker gave: a cut to one of its owner's stats, rolled as
 * the item was picked, so no data tells how large it is. {@link ValueOf} reads the amount the
 * server sends for it (`Player.StatViewerValues`).
 */
declare class modifier_corrupted_penalty extends Modifier {
	/** What the item's downside changes `value` by, signed; 0 for a value it leaves alone. */
	public ValueOf(value: EModifierValue): number
}
