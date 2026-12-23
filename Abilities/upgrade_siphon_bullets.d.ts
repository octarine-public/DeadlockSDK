// AUTO-GENERATED - do not edit.
/**
 * Siphon Bullets: once every `ProcCooldown` seconds, a bullet its owner hits an enemy hero with
 * takes `HealthStealPctHero` percent of that hero's maximum health, less what range takes off the
 * bullet (`citadel_ability_primary_weapon.GetFalloff`). The owner has it until the debuff ends.
 */
declare class upgrade_siphon_bullets extends Item {
	/** Pure damage, the health it takes. */
	public GetDamageType(): EDamageType
}
