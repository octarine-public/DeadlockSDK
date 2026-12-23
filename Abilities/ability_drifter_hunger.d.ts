// AUTO-GENERATED - do not edit.
/**
 * Drifter's Bloodscent: every hit of his on an isolated enemy hero ({@link IsIsolated}) deals
 * `AmpDamagePercent` percent more ({@link GetDamageBonus}). What isolated heroes give him as they
 * die near him, `modifier_drifter_hunger_kill_bonus` counts.
 */
declare class ability_drifter_hunger extends Ability {
	/**
	 * Whether `target` is an enemy hero with no living hero of its team within `IsolationRange` of
	 * it, by the positions this client has; one who cannot be harmed or targeted keeps no company.
	 * Within twice that range of Drifter an enemy caught in Eternal Night is isolated whoever is
	 * near it.
	 */
	public IsIsolated(target: PlayerPawn): boolean
	/** `AmpDamagePercent` on an isolated `target`, once the ability is learned. */
	public GetDamageBonus(target: PlayerPawn, _type: EDamageType): number
}
