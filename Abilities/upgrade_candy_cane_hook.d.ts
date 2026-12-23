// AUTO-GENERATED - do not edit.
/**
 * Candy Cane Hook: a hooked cane thrown along the aim that latches onto the world or an enemy hero
 * and pulls its owner there, dealing {@link MeleeDamage} to every enemy on the way. A hero it
 * latches onto is immobilized until the pull ends; a jump lets go of the cane and keeps the speed.
 */
declare class upgrade_candy_cane_hook extends Item {
	/**
	 * What each enemy the pull passes takes, before resistance: a multiple of the owner's heavy
	 * melee damage. `GetDamage` does not count it.
	 */
	public get MeleeDamage(): number
}
