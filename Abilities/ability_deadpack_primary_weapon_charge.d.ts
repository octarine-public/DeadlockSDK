// AUTO-GENERATED - do not edit.
/**
 * The charged gun of `hero_deadpack`: it charges while the trigger is down and fires when the
 * trigger is let go, or by itself 52 ticks into the hold, at its full charge. `GetBulletDamage`
 * counts a shot let go before that, {@link GetChargedBulletDamageAt} a full charge.
 */
declare class ability_deadpack_primary_weapon_charge extends citadel_ability_primary_weapon {
	/** Two: the shortest hold whose release fired. */
	public get ReleaseHoldCommands(): number
	/**
	 * A tick: the release that fires comes two commands after the press, and two commands in a
	 * row can carry one client tick.
	 */
	public get TapShotDelay(): number
	/**
	 * What a shot held to its full charge deals a target `distance` world units away before
	 * falloff, weak point and the target's answer: `AbilityStore.ChargedBulletDamage`, 3.2 times
	 * a shot let go early, with a gain of its own for every boon, under the same bonuses as
	 * `GetBulletDamageAt`.
	 */
	public GetChargedBulletDamageAt(distance: number, target?: PlayerPawn, bonus?: number): number
}
