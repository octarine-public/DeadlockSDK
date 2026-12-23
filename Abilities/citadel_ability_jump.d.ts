// AUTO-GENERATED - do not edit.
/**
 * The jump every hero has: off the ground, in the air and off a wall. Rat King's is
 * `citadel_ability_jump_ratking`, of the same class.
 * @example
 * const jump = local.GetAbilityByClass(citadel_ability_jump)
 * if (jump?.ConsecutiveWallJumps === 0) {
 * 	// the next jump off a wall is the full one, free of stamina
 * }
 */
declare class citadel_ability_jump extends Ability {
	/** The server's count of the hero's jumps off a wall since it last stood on the ground. */
	public readonly ConsecutiveWallJumps: number
	/**
	 * Whether a jump still comes out of the hero's ground dash as a dash-jump: set as a dash
	 * starts, cleared by the dash-jump and by a jump pressed before its window opens.
	 */
	public readonly CanDashJump: boolean
	/** The server's count of the hero's jumps in the air since it last stood on the ground. */
	public readonly ConsecutiveAirJumps: number
	/**
	 * Whether a jump pressed in this flight failed: in the air, with no stamina, with stamina kept
	 * from the hero or with its air jumps used up. The jump off the ground after it is slowed
	 * ({@link GroundJumpAirDrag}). Cleared as the hero lands, by a jump off the ground, by a mantle
	 * and by a zip line; a jump in the air or off a wall leaves it.
	 */
	public readonly HasFailedAirJump: boolean
	/**
	 * Until when a jump off the ground still answers for a failed air jump, on the
	 * `GameState.RawGameTime` clock: half a second past the landing.
	 */
	public readonly FailedAirJumpPenaltyEndTime: number
	/** How many jumps off the ground in a row followed a failed air jump, 3 at most. */
	public readonly FailedAirJumpPenaltyStacks: number
	/** Whether the jump the hero is in is slowed for a failed air jump before it. */
	public readonly HasGroundJumpAirDrag: boolean
	/**
	 * The share of its speed the air takes off the hero in a second in a jump that follows a
	 * failed air jump: 0.67 for the first in a row, 1.33 for the second, 2 from the third on,
	 * where the air takes 0.2 without it. 0 in any other jump.
	 */
	public get GroundJumpAirDrag(): number
}
