// AUTO-GENERATED - do not edit.
/** Time Wall: Paradox raises a wall that freezes the enemies passing through it in time. */
declare class citadel_ability_chrono_time_wall extends Ability {
	/** How wide the wall stands, with the spirit bonus the data scales it by. */
	public get Width(): number
	/**
	 * 0: the wall goes up its cast range ahead of Paradox however far off its target stands, so no
	 * distance limits the cast.
	 */
	public get Reach(): number
	/** Whether the wall of the last cast still stands, for its duration after the cast completed. */
	public get IsStanding(): boolean
}
