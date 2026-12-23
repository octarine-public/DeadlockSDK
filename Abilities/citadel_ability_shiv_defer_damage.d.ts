// AUTO-GENERATED - do not edit.
/**
 * Bloodletting: Shiv takes `DamagePctDeferred` percent of every hit only later, bit by bit, and
 * `DamagePctDeferredMaxRage` more of it at full rage. A hit counts here without what it defers.
 */
declare class citadel_ability_shiv_defer_damage extends Ability {
	/** The damage Bloodletting has deferred that Shiv has yet to take. */
	public readonly TotalPendingDamage: number
	/** Pure damage, whatever kind the hit it was deferred from was of. */
	public GetDamageType(): EDamageType
}
