// AUTO-GENERATED - do not edit.
/**
 * Christmas Snare: a tangle of lights thrown straight along the aim until it meets an enemy hero
 * or the world. The hero it hits takes `Damage` and cannot get far from where it was hit for
 * `GetActiveDuration` seconds; where another enemy hero stands behind it, both take the damage and
 * are tied to each other instead. A tangled hero falls faster and cannot use movement abilities and
 * items.
 */
declare class upgrade_christmas_snare extends Item {
	/**
	 * How far a tangled hero gets from where it was hit, or one of two tied together from the
	 * other, in world units. Two tied while further apart than this can only come closer until
	 * they are this near.
	 */
	public get TetherRadius(): number
	/**
	 * How far behind the hero it hits, the way the snare flew, another enemy hero is still tied to
	 * that one, in world units.
	 */
	public get TangleRadius(): number
}
