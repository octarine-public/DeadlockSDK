// AUTO-GENERATED - do not edit.
/**
 * Essence Theft: Graves' weapon steals weapon damage and spirit resistance from what it keeps
 * hitting, more the longer it does, up to the most it takes from one unit. What she holds adds to
 * her own (`modifier_necro_fear_stolen_stats`).
 */
declare class ability_necro_fear extends Ability {
	/**
	 * How many full thefts Graves holds, a unit robbed of only a part counting that part; what is
	 * past `MaxStolenTargets` gives her nothing. For another player's Graves (`IsNetworked`) it is
	 * added up from the thefts this client sees.
	 */
	public get TotalBuildup(): number
}
