// AUTO-GENERATED - do not edit.
/** Riposte's counterattack: picks the enemy Apollo dashes to after a deflection. */
declare class ability_fencer_riposte_target_select extends Ability {
	/** How far the dash carries, Riposte's own range (`ability_fencer_riposte.Reach`). */
	public get Reach(): number
	/**
	 * Only while it holds Riposte's key, which it takes during the guard, once a deflection has
	 * made the counterattack ready (`ability_fencer_riposte.IsCounterReady`), and only on an
	 * enemy the guard deflected (`ability_fencer_riposte.HasDeflected`).
	 */
	public CanBeCasted(target?: Nullable<Entity>): boolean
	/** An enemy within the dash that the guard deflected. */
	public CanHit(target: Entity): boolean
}
