// AUTO-GENERATED - do not edit.
/**
 * Ghost of Christmas Yet To Come: dooms an enemy hero and marks `MarkedQuadrantCount` of the map's
 * four quarters for it. Standing in a marked one {@link DoomDelay} seconds later, it dies; until
 * then it has less bullet resistance and cannot heal while it stands in one.
 */
declare class upgrade_ghost_of_christmas_yet_to_come extends Item {
	/** Seconds from the hit until the doom falls. No debuff resistance shortens it. */
	public get DoomDelay(): number
}
