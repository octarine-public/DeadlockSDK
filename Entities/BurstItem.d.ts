// AUTO-GENERATED - do not edit.
/**
 * An item that answers a hit of its owner's abilities with a burst of spirit damage of its own -
 * Mystic Burst, Tankbuster: `Damage` plus `CurrentHealthDamage` percent of the health the hit
 * leaves the target, as much of it as the item has charged since its last one ({@link Charge}). A
 * hit has to deal `MinimumDamage`, or to leave its owner at that much. What changes its owner's
 * spirit damage changes the burst too.
 */
declare abstract class BurstItem extends Item {
	/**
	 * How much of its burst the item has ready, 0 to 1: it starts over with each burst and fills
	 * up through `AbilityChargeUpTime` seconds, which its cooldown counts down.
	 */
	public get Charge(): number
	/**
	 * The burst as it lands on `target` without a barrier, as far as the item has charged
	 * ({@link Charge}), through the target's spirit resistance unless the item ignores it. 0 where
	 * neither `dealt` nor `sent` reaches `MinimumDamage`, and on a target spirit damage does
	 * nothing to.
	 */
	public GetProcDamage(dealt: number, target: PlayerPawn, sent?: number): number
}
