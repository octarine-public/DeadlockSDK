// AUTO-GENERATED - do not edit.
/**
 * Riposte: Apollo takes a guard that deflects the hits of abilities, items and melee and sends
 * bullets back at whoever fired them; pure damage, damage over time, burning ground and procs go
 * through it, and it slows him by 50 percent while it stands. Once a hero's blow is deflected, its
 * key picks one of the heroes deflected (`ability_fencer_riposte_target_select`) and he dashes to
 * them.
 */
declare class ability_fencer_riposte extends Ability {
	/**
	 * The phase he is in, by the game's own numbers: 1 the guard ({@link IsGuarding}), 3 the wait
	 * for a victim ({@link IsCounterReady}), 4 the dash ({@link IsDashing}), 0 none.
	 */
	public readonly RiposteState: number
	/** Game time the phase he is in began. */
	public readonly StateStartTime: number
	/**
	 * Game time of the guard's first deflection; 0 before one, and again once the guard gives way
	 * to the wait for a victim.
	 */
	public readonly SuccessfulRiposteTime: number
	/** Handle of the enemy he dashes at; `EntityManager.INVALID_HANDLE` while none is picked. */
	public readonly TargetHandle: number
	/**
	 * Handles of the enemies whose blows the guard deflected, the only ones the counterattack can
	 * pick ({@link HasDeflected}). Whoever only shot at him is not among them.
	 */
	public readonly DeflectedTargets: readonly number[]
	/**
	 * Whether the guard stands: for as long as he channels it, `AbilityChannelTime` at most, and
	 * for `ParryWindow` more after the first deflection, which ends the channel and its modifier
	 * (`riposte_cast_modifier`).
	 */
	public get IsGuarding(): boolean
	/**
	 * Whether the game takes the counterattack's pick now: from the guard's first deflection
	 * ({@link SuccessfulRiposteTime}), and for `DashGraceWindow` once the guard has given way. He
	 * dashes at a victim picked while the guard still stands the moment it ends.
	 */
	public get IsCounterReady(): boolean
	/** Whether Apollo dashes to the victim of his counterattack. */
	public get IsDashing(): boolean
	/** Whether the guard deflected `target`, so that the counterattack can pick it. */
	public HasDeflected(target: Entity): boolean
	/** Only from its own slot: after a deflection the key picks the counterattack's victim. */
	public CanBeCasted(target?: Nullable<Entity>): boolean
	/** Within the counterattack's dash, which its cast range is; one of 0 reaches nothing. */
	public CanHit(target: Entity): boolean
}
