// AUTO-GENERATED - do not edit.
/**
 * One of the three snowmen a hero builds with the item Not A Snowman, hiding inside one of them.
 * Only melee breaks it.
 */
declare class BreakableSnowman extends BreakableProp {
	/** The team of the hero who built it; `Team.None` until the server sends it. */
	public readonly BuilderTeam: Team
	/** How many heavy melee hits break it; 0 until the server sends it. */
	public readonly HeavyMeleeHitsToBreak: number
}
