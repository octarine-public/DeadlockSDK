// AUTO-GENERATED - do not edit.
/**
 * Secret Santa: an enemy hero has to buy the owner a gift, the item the owner chose. Until it is
 * bought, the owner's weapon damage against that hero is `SecretSantaWeaponDamage` percent higher
 * ({@link GetWeaponDamageBonus}).
 */
declare class upgrade_secret_santa extends Item {
	/** `SecretSantaWeaponDamage` against a `target` that still owes the gift, 0 against any other. */
	public GetWeaponDamageBonus(target: PlayerPawn): number
}
