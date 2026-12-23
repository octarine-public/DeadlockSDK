// AUTO-GENERATED - do not edit.
/**
 * Bullet Dance: after its cast delay Haze dances, and her gun fires by itself at the enemies
 * within a cone around the view her commands carry - a command turned away from them leaves
 * every one of them unshot.
 */
declare class ability_bullet_flurry extends Ability {
	/** Whether the dance runs: from the end of the cast delay until its duration is up. */
	public get IsActive(): boolean
	/** Bullet damage: the dance deals nothing but her gun's shots. */
	public GetDamageType(): EDamageType
}
